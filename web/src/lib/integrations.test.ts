import { expect, it, vi } from "vitest";
import { AdLifecycle, measure, type IntegrationPolicy } from "./integrations";
const allowed = { stage: "production", consent: true, verified: true } as const;
function port() { return { loadScript: vi.fn(async () => {}), reserve: vi.fn(), initialize: vi.fn() }; }
it("loads one script and initializes each physical slot once under concurrent calls", async () => {
  const mock = port(); const ads = new AdLifecycle(allowed, mock); const a = {}; const b = {};
  await Promise.all([ads.mount(a, "1033140566", 250), ads.mount(a, "1033140566", 250), ads.mount(b, "8990988805", 100)]);
  expect(mock.loadScript).toHaveBeenCalledTimes(1);
  expect(mock.loadScript).toHaveBeenCalledWith("ca-pub-8362228066874729");
  expect(mock.initialize).toHaveBeenCalledTimes(2);
  expect(mock.reserve).toHaveBeenCalledTimes(2);
});
it.each<IntegrationPolicy>([{ ...allowed, stage: "local" }, { ...allowed, stage: "preview" }, { ...allowed, consent: false }, { ...allowed, verified: false }])("does not reserve empty placeholders or load ads when disabled: %j", async (policy) => {
  const mock = port(); await new AdLifecycle(policy, mock).mount({}, "1033140566", 250);
  expect(mock.loadScript).not.toHaveBeenCalled(); expect(mock.reserve).not.toHaveBeenCalled();
});
it("handles ad blockers without retry loops", async () => {
  const mock = port(); mock.loadScript.mockRejectedValue(new Error("blocked"));
  const ads = new AdLifecycle(allowed, mock);
  expect(await ads.mount({}, "1033140566", 250)).toBe(false);
  expect(await ads.mount({}, "1033140566", 250)).toBe(false);
  expect(mock.loadScript).toHaveBeenCalledTimes(1); expect(mock.initialize).not.toHaveBeenCalled();
});
it('does not initialize an in-flight ad after consent is revoked',async()=>{
  let finish!:()=>void;
  const mock=port();mock.loadScript.mockImplementation(()=>new Promise<void>(resolve=>{finish=resolve;}));
  const ads=new AdLifecycle(allowed,mock);const pending=ads.mount({},'1033140566',250);
  ads.updatePolicy({...allowed,consent:false});finish();
  expect(await pending).toBe(false);expect(mock.initialize).not.toHaveBeenCalled();
});
it("only accepts real recorded slots and reserved dimensions", async () => {
  await expect(new AdLifecycle(allowed, port()).mount({}, "invented", 250)).rejects.toThrow();
  await expect(new AdLifecycle(allowed, port()).mount({}, "1033140566", 0)).rejects.toThrow();
});
it("records quiz events without pageviews or PII", () => {
  const send = vi.fn();
  expect(measure(allowed, send, "answer_submit", { test_id: "5", quest_id: "900000001", locale: "ko", correct: true })).toBe(true);
  expect(send).toHaveBeenCalledTimes(1);
  expect(measure({ ...allowed, stage: "preview" }, send, "question_start", { locale: "en" })).toBe(false);
  expect(() => measure(allowed, send, "forum_post_created", { locale: "ko", body: "private" } as never)).toThrow(/payload/);
  expect(() => measure(allowed, send, "page_view" as never, { locale: "ko" })).toThrow();
});
it("accepts only Korean home exam selections with a known location and no search text", () => {
  const send = vi.fn();
  const data = { locale: 'ko', test_id: '5', home_surface: 'match' } as const;
  for (const gate of [{ consent: false }, { verified: false }, { stage: 'preview' as const }]) {
    expect(measure({ ...allowed, ...gate }, send, 'home_exam_select', data)).toBe(false);
  }
  for (const extra of [{ search: 'private' }, { home_surface: 'free text' }, { locale: 'en' }, { test_id: '' }, { quest_id: '1' }]) {
    expect(() => measure(allowed, send, 'home_exam_select', { ...data, ...extra } as never)).toThrow();
  }
  expect(() => measure(allowed, send, 'practice_start', data)).toThrow();
  expect(measure(allowed, send, 'home_exam_select', data)).toBe(true);
  expect(send).toHaveBeenCalledTimes(1);
  expect(send).toHaveBeenCalledWith('home_exam_select', data);
});
it("keeps first-choice and first-submit measurements behind the existing analytics gate", () => {
  const send = vi.fn();
  for (const event of ['practice_first_choice', 'practice_first_submit'] as const) {
    const data = { locale: 'ko', test_id: '5', practice_mode: 'standard' } as const;
    expect(measure({ ...allowed, consent: false }, send, event, data)).toBe(false);
    expect(measure({ ...allowed, stage: 'preview' }, send, event, data)).toBe(false);
    expect(measure({ ...allowed, verified: false }, send, event, data)).toBe(false);
    expect(() => measure(allowed, send, event, { ...data, choice: 'private' } as never)).toThrow(/payload/);
    expect(measure(allowed, send, event, data)).toBe(true);
    expect(send).toHaveBeenLastCalledWith(event, data);
  }
  expect(send).toHaveBeenCalledTimes(2);
});
it("accepts bounded practice measurements and rejects private or invalid dimensions", () => {
  const send=vi.fn();
  expect(measure(allowed,send,'practice_complete',{locale:'ko',test_id:'5',question_count:20,answered_count:20,practice_mode:'standard'})).toBe(true);
  for(const payload of [
    {locale:'ko',question_count:2,answered_count:3},
    {locale:'ko',answered_count:-1},
    {locale:'ko',question_count:NaN},
    {locale:'ko',question_count:1.5},
    {locale:'ko',question_count:10001},
    {locale:'ko',practice_mode:'private query'},
    {locale:'ko',question_count:20,search:'private query'},
  ])expect(()=>measure(allowed,send,'practice_result',payload as never)).toThrow();
  expect(measure({...allowed,consent:false},send,'practice_start',{locale:'en',question_count:20})).toBe(false);
  expect(send).toHaveBeenCalledTimes(1);
});
