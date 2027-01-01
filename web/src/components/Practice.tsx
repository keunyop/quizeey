"use client";

import { useEffect,useLayoutEffect,useMemo,useRef, useState, useSyncExternalStore } from "react";
import { messages } from "@/lib/i18n";
import type { Locale } from "@/lib/contracts";
import { emptyProgress, practiceStats, readProgress, regradeProgress, reviewProgress, type Progress } from "@/lib/progress";
import { grade, shuffleChoices, type Question } from "@/lib/quiz";
import { TopicResults } from './TopicResults';
import { Icon } from "./Icon";
import { Forum } from "./Forum";
import { useAnalytics } from './Monetization';
import type { QuizPayload } from '@/lib/integrations';
import { SubmissionDialog } from './SubmissionDialog';
import { versionDisplayName } from '@/lib/version-label';
import { saveSessionSettings, maxPracticeCount, type SessionSettings } from '@/lib/practice-session';

// SSR controls must wait until React can retain the user's first selection.
const subscribeReadiness = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

function createProgressStore(key: string, previousKeys: string[], ids: string[], contentVersion: string, onError: (error: boolean) => void) {
    let fallback: string | null = null;
    let useFallback = false;
    return {
      getSnapshot: () => {
        if (useFallback) return fallback;
        try {
          const current = localStorage.getItem(key);
          if (current !== null) return current;
          // Original-only batches used a version entry per question in the key.
          // A shorter prior batch is compatible only when its IDs are a prefix.
          for (const previousKey of previousKeys) {
            const raw = localStorage.getItem(previousKey);
            if (readProgress(raw, ids, contentVersion)) return raw;
          }
          return null;
        } catch { return fallback; }
      },
      subscribe: (listener: () => void) => {
        const onStorage = (event: StorageEvent) => { if (event.key === key || event.key === null || previousKeys.includes(event.key)) listener(); };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
      },
      write: (value: Progress) => {
        fallback = JSON.stringify(value);
        try { localStorage.setItem(key, fallback); useFallback = false; onError(false); }
        catch { useFallback = true; onError(true); }
        window.dispatchEvent(new StorageEvent("storage", { key, newValue: fallback }));
      },
    };
}
function useProgress(key: string, ids: string[], contentVersion: string, previousKeys: string[]) {
  const [storageError, setStorageError] = useState(false);
  const store = useMemo(() => createProgressStore(key, previousKeys, ids, contentVersion, setStorageError), [key, previousKeys, ids, contentVersion]);
  const raw = useSyncExternalStore(store.subscribe, store.getSnapshot, () => null);
  const progress = useMemo(() => readProgress(raw, ids, contentVersion) ?? emptyProgress(ids, contentVersion), [raw, ids, contentVersion]);
  const [accepted, setAccepted] = useState(false);
  const hasSavedProgress = !!readProgress(raw, ids, contentVersion) && (progress.index > 0 || Object.keys(progress.attempts).length > 0 || progress.bookmarks.length > 0);
  return { progress, save: (value: Progress) => { setAccepted(true); store.write(value); }, storageError, needsResume: !accepted && hasSavedProgress, accept: () => setAccepted(true) };
}

function ResumeDialog({ locale, answered, total, onResume, onRestart }: { locale: Locale; answered: number; total: number; onResume: () => void; onRestart: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  const en = locale === 'en';
  return <dialog ref={dialog} className="submission-dialog resume-dialog" aria-labelledby="resume-title" aria-describedby="resume-description" onCancel={event => { event.preventDefault(); onResume(); }}>
    <h2 id="resume-title">{en ? 'Continue your practice?' : '이어서 풀까요?'}</h2>
    <p id="resume-description">{en ? `${answered} of ${total} answered` : `${total}문제 중 ${answered}문제 완료`}</p>
    <div className="actions"><button className="primary" onClick={onResume}>{en ? 'Continue' : '이어서 풀기'}</button><button onClick={onRestart}>{en ? 'Start fresh' : '새로 시작'}</button></div>
  </dialog>;
}

function QuestionCard({ question, locale, attempt, firstAnswerPending, onChoice, onGrade, onPrevious, onNext, canPrevious, commentsEnabled, nextLabel }: {
  question: Question; locale: Locale; attempt: Progress["attempts"][string] | undefined;
  firstAnswerPending: boolean; onChoice: () => void;
  onGrade: (selected: string[]) => void;
  onPrevious: () => void; onNext: () => void; canPrevious: boolean; commentsEnabled: boolean;
  nextLabel?: string;
}) {
  const m = messages[locale];
  const interactive = useSyncExternalStore(subscribeReadiness, clientReady, serverReady);
  const [draft, setDraft] = useState<string[]>([]);
  const selected = attempt?.selected ?? draft;
  const multiple = question.choices.filter((choice) => choice.correct).length > 1;
  const answerLetters = question.choices.flatMap((choice, index) => choice.correct ? [String.fromCharCode(65 + index)] : []);
  const analytics=useAnalytics();
  const feedback = useRef<HTMLDivElement>(null);
  const choices = useRef<HTMLFieldSetElement>(null);
  const primaryAction = useRef<HTMLButtonElement>(null);
  const versionLabel = versionDisplayName(question.versionName, question.version, locale, question.testId);

  function checkAnswer() {
    onGrade(selected);
    // A sticky Next can appear before the result is visible on a long question.
    // Reveal feedback on submission, not on resume, cross-tab sync or review.
    requestAnimationFrame(() => {
      const region = feedback.current;
      const button = primaryAction.current;
      if (!region?.firstElementChild || !button) return;
      const answer = region.getBoundingClientRect();
      const action = button.getBoundingClientRect();
      if (answer.top < 0 || answer.bottom > action.top - 12 || action.bottom > window.innerHeight) {
        region.scrollIntoView({ block: "center" });
      }
    });
  }

  useEffect(() => {
    if (!interactive) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('textarea,select,[contenteditable="true"],a,summary,button:not(.practice-primary),input:not([type="radio"]):not([type="checkbox"])')) return;
      const index = /^[1-4]$/.test(event.key) ? Number(event.key) - 1 : -1;
      const choice = question.choices[index];
      if (choice && !attempt) {
        event.preventDefault();
        if (!multiple || !draft.includes(choice.id)) onChoice();
        setDraft(current => multiple ? current.includes(choice.id) ? current.filter(id => id !== choice.id) : [...current, choice.id] : [choice.id]);
        choices.current?.querySelectorAll('label')[index]?.scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        primaryAction.current?.click();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [interactive, attempt, multiple, question.choices, draft, onChoice]);
  return <section className="question-card" aria-label={locale === "ko" ? "문제" : "Question"}>
    <p className="question-version">{locale === "ko" ? "회차 · " : /^Set\s/i.test(versionLabel) ? "" : "Set · "}{versionLabel}</p>
    <div id="question-content" lang={question.contentLocale ?? locale} tabIndex={-1} className="learning-content question-prompt" dangerouslySetInnerHTML={{ __html: question.text }} />
    <fieldset ref={choices} disabled={!interactive || !!attempt}>
      <legend><span>{multiple ? m.multiple : m.single}</span>{firstAnswerPending && !attempt &&
        (locale === 'ko' ? ' 후 ‘정답 확인’을 누르세요' : ', then press “Check answer”')}</legend>
      {question.choices.map((choice, index) => <label className={`choice ${attempt ? choice.correct ? "choice-correct" : attempt.selected.includes(choice.id) ? "choice-incorrect" : "" : ""}`} key={choice.id}>
        <input type={multiple ? "checkbox" : "radio"} name={`answer-${question.id}`} value={choice.id}
          checked={selected.includes(choice.id)} onFocus={event => {
            if (event.currentTarget.matches(':focus-visible')) event.currentTarget.closest('label')?.scrollIntoView({ block: 'nearest' });
          }} onChange={(event) => {
            if (event.target.checked) onChoice();
            setDraft(multiple ? event.target.checked ? [...selected, choice.id] : selected.filter((id) => id !== choice.id) : [choice.id]);
          }} />
        <span aria-hidden="true" className="choice-letter">{String.fromCharCode(65 + index)}</span>
        <span lang={question.contentLocale ?? locale} className="learning-content" dangerouslySetInnerHTML={{ __html: choice.text }} />
        {attempt && (choice.correct || attempt.selected.includes(choice.id)) && <span className="choice-result"><Icon name={choice.correct ? "check" : "close"} /><span className="sr-only">{choice.correct ? locale === "ko" ? "정답" : "Correct answer" : locale === "ko" ? "선택한 오답" : "Your incorrect answer"}</span></span>}
      </label>)}
    </fieldset>
    <div ref={feedback} className="answer-region" aria-live="polite">
      {attempt && <>
        <p className={`answer-feedback ${attempt.correct ? "correct" : "error"}`}><Icon name={attempt.correct ? "check" : "close"} />{attempt.correct ? m.correct : m.incorrect}</p>
        <p className="answer-key">{locale === "ko" ? "정답" : "Answer"} <strong>{answerLetters.join(", ")}</strong></p>
      </>}
    </div>
    <div className={attempt && nextLabel ? "practice-controls cooking-continue" : "practice-controls"}>
      <button ref={primaryAction} className="primary practice-primary" disabled={!interactive || (!attempt && !selected.length)} onClick={attempt ? onNext : checkAnswer}>
        {attempt ? nextLabel ?? m.next : m.grade}{attempt && <Icon name="arrow" />}
      </button>
      <div className="practice-secondary">
        <button className="text-button previous-button" disabled={!canPrevious} onClick={onPrevious}><Icon name="back" /><span>{m.previous}</span></button>
        {!attempt && <button className="text-button skip-button" onClick={onNext}>{m.skip}</button>}
      </div>
    </div>
    <SubmissionDialog locale={locale} question={{ examId: question.testId, questionId: question.id }}/>
    {attempt && <div className="explanation-region">
      <details open onToggle={event=>{if(event.currentTarget.open)analytics.track('explanation_open',{test_id:question.testId,quest_id:question.id,locale});}}><summary>{m.explanation}</summary>
        {question.explanation && <div lang={question.contentLocale ?? locale} className="learning-content" dangerouslySetInnerHTML={{ __html: question.explanation }} />}
        {question.reference&&<div className="learning-content reference" dangerouslySetInnerHTML={{__html:question.reference}}/>}
        {commentsEnabled && <Forum key={`${question.id}:${locale}`} examId={question.testId} questionId={question.id} locale={locale} />}
      </details>
    </div>}
  </section>;
}

function QuestionNavigator({ questions, question, locale, testId, progress, onNavigate }: {
  questions: Question[]; question: Question; locale: Locale; testId: string; progress: Progress;
  onNavigate: (index: number) => void;
}) {
  const en = locale === "en";
  const stats = practiceStats(progress, questions.map(question => question.id));
  return <details className="question-map" open>
    <summary><span><Icon name="grid" />{en ? "Questions & review" : "문제 목록·복습"}</span><span className="map-accuracy">{en ? 'Accuracy' : '정답률'} <strong>{stats.answered ? `${Math.round(stats.correct / stats.answered * 100)}%` : '—'}</strong></span></summary>
    <div className="map-content">
      <div className="map-legend"><span><Icon className="map-status-correct" name="check" />{en ? "Correct" : "정답"}</span><span><Icon className="map-status-incorrect" name="close" />{en ? "Incorrect" : "오답"}</span><span><i />{en ? "Unanswered" : "미응답"}</span></div>
      <div className="question-grid">{questions.map((q, index) => {
        const answered = progress.attempts[q.id];
        const saved = progress.bookmarks.includes(q.id);
        const status = answered ? answered.correct ? en ? "Correct" : "정답" : en ? "Incorrect" : "오답" : en ? "Unanswered" : "미응답";
        return <button key={q.id} className={answered ? answered.correct ? "map-correct" : "map-incorrect" : ""}
          aria-current={index === progress.index ? "step" : undefined}
          aria-label={`${en ? "Question" : "문제"} ${index + 1}, ${status}${saved ? en ? ", Bookmarked" : ", 북마크" : ""}`}
          onClick={() => onNavigate(index)}>{index + 1}
            {answered && <Icon className="map-status" name={answered.correct ? "check" : "close"} />}
            {saved && <Icon className="map-bookmark" name="bookmark" />}
          </button>;
      })}</div>
      <div className="question-meta"><a className="question-link" data-google-vignette="false" href={`?testId=${testId}&questId=${question.id}&verNbr=${question.version}`}><Icon name="link" />{en ? "Question link" : "문제 링크"}</a></div>
    </div>
  </details>;
}

type PracticeProps = {
  cooking?: { path: string; name: string };
  topicJump?: { href: string; label: string };
  questions: Question[]; locale: Locale; testId: string; contentVersion: string; directId?: string;pageNumber?:number;commentsEnabled?:boolean;nextPage?:string;
  session?: SessionSettings & { cookieName: string; version: number; total: number };
  previousQuestions?: Question[];
};
const subscribeLegacy = () => () => {};
export function Practice(props: PracticeProps) {
  // Offer the old sequential session before starting the new random format.
  // Read only sanitized server-provided questions; stored HTML is never trusted.
  const restoreLegacy = useSyncExternalStore(subscribeLegacy, () => {
    const questions = props.previousQuestions;
    if (!questions?.length || !props.session) return false;
    const retained = questions.filter(question => !question.authored);
    const versions = (retained.length ? retained : questions).map(question => question.version);
    const ids = questions.map(question => question.id);
    const prefix = `quizeey:progress:v1:${props.locale}:${props.testId}:${props.contentVersion}:`;
    try {
      for (let length = versions.length; length > 0; length--) {
        const saved = readProgress(localStorage.getItem(prefix + versions.slice(0, length).join(',') + ':all'), ids, props.contentVersion);
        if (saved && (saved.index > 0 || Object.keys(saved.attempts).length || saved.bookmarks.length)) return true;
        if (retained.length) break;
      }
    } catch { /* Continue with the new session when storage is unavailable. */ }
    return false;
  }, () => false);
  return <PracticeSession key={restoreLegacy ? 'legacy' : 'current'} {...props}
    questions={restoreLegacy ? props.previousQuestions! : props.questions}
    session={restoreLegacy ? { ...props.session!, seed: 'legacy' } : props.session} />;
}

function PracticeSession({ questions, locale, testId, contentVersion, directId, pageNumber=1, commentsEnabled=false, session, nextPage, cooking, topicJump }: PracticeProps) {
  const m = messages[locale];
  const ids = useMemo(() => questions.map((q) => q.id), [questions]);
  const retained = questions.filter(question => !question.authored);
  const keyPrefix = `quizeey:progress:v1:${locale}:${testId}:${contentVersion}:`;
  const keySuffix = `:${directId ?? "all"}${pageNumber>1?`:page${pageNumber}`:''}`;
  const key = session && session.seed !== 'legacy' && (!session.version || session.count !== 20)
    ? `quizeey:progress:v2:${locale}:${testId}:${contentVersion}:${session.version}:${session.seed}:${session.count}`
    : keyPrefix + (retained.length ? retained : questions).map((q) => q.version).join(",") + keySuffix;
  const previousKeys = useMemo(() => retained.length || directId ? [] : Array.from({ length: Math.max(0, questions.length - 1) }, (_, index) =>
    keyPrefix + questions.slice(0, questions.length - index - 1).map(question => question.version).join(",") + keySuffix),
  [retained.length, directId, questions, keyPrefix, keySuffix]);
  const { progress: storedProgress, save, storageError, needsResume, accept } = useProgress(key, ids, contentVersion, previousKeys);
  const progress = useMemo(() => regradeProgress(storedProgress, questions), [storedProgress, questions]);
  const activeQuestions = progress.reviewIds ? questions.filter((q) => progress.reviewIds!.includes(q.id)) : questions;
  const question = activeQuestions[progress.index];
  const attempt = question ? progress.attempts[question.id] : undefined;
  const activeIds = activeQuestions.map((q) => q.id);
  const stats = practiceStats(progress, activeIds);
  const allStats = practiceStats(progress, ids);
  const en = locale === "en";
  const analytics=useAnalytics();const viewed=useRef<string|null>(null);
  // The milestones share the exact lifetime of a measured practice_start.
  const started=useRef<false | 'started' | 'selected' | 'submitted'>(false);
  const practiceMode=progress.reviewMode??(directId?'direct':'standard');
  useEffect(() => { if (session) saveSessionSettings(session.cookieName, session); }, [session]);
  useEffect(()=>{
    const identity=`${practiceMode}:${question?.id??'result'}`;
    if(needsResume||!analytics.analytics||viewed.current===identity)return;
    const payload:QuizPayload={test_id:testId,locale,practice_mode:practiceMode,question_count:activeQuestions.length,answered_count:stats.answered};
    if(question){
      if(!started.current && analytics.track('practice_start',payload)) started.current='started';
      if(analytics.track('question_start',{...payload,quest_id:question.id}))viewed.current=identity;
    }else{
      // Reopening saved results or skipping questions is not a completed run.
      if(analytics.track('practice_result',payload))viewed.current=identity;
      if(started.current&&activeQuestions.length>0&&stats.unanswered===0)analytics.track('practice_complete',payload);
    }
  },[question,locale,testId,analytics,practiceMode,activeQuestions.length,stats.answered,stats.unanswered,needsResume]);
  const reviewLabel = progress.reviewMode === "bookmarks" ? en ? "Bookmarked questions" : "북마크 복습" : progress.reviewMode === "unanswered" ? en ? "Unanswered questions" : "미응답 풀기" : m.mistakes;

  // Focus the committed destination before paint, not in a later frame that
  // could steal focus back from a learner who has already moved to Skip.
  const [focusRequest, setFocusRequest] = useState<{id: "question-content" | "practice-result"} | null>(null);
  useLayoutEffect(() => {
    if (!focusRequest) return;
    const element = document.getElementById(focusRequest.id);
    if (!element) return;
    element.focus({ preventScroll: true });
    const top = element.getBoundingClientRect().top;
    if (window.matchMedia("(max-width: 760px)").matches || top < 0 || top >= window.innerHeight - 48) {
      element.scrollIntoView({ block: "start" });
    }
  }, [focusRequest]);
  function focusQuestion(hasQuestion = true) {
    setFocusRequest({id: hasQuestion ? "question-content" : "practice-result"});
  }
  function review(mode: NonNullable<Progress["reviewMode"]>) {
    const next = reviewProgress(progress, mode);
    if (next === progress) return;
    started.current=false;viewed.current=null;
    save(next); focusQuestion();
  }
  function exitReview() {
    const index = question ? ids.indexOf(question.id) : 0;
    started.current=false;viewed.current=null;
    save({ ...progress, reviewIds: null, reviewMode: undefined, index: Math.max(0, index) }); focusQuestion();
  }

  function navigate(index: number) {
    const target = activeQuestions[index];
    const choiceOrders = { ...progress.choiceOrders };
    if (target && !choiceOrders[target.id]) choiceOrders[target.id] = shuffleChoices(target).choices.map((c) => c.id);
    save({ ...progress, index, choiceOrders });
    focusQuestion(!!target);
  }

  function restart() {
    started.current=false;viewed.current=null;
    save({ ...emptyProgress(ids, contentVersion), bookmarks: progress.bookmarks });
    if (session && !session.version) {
      saveSessionSettings(session.cookieName, { ...session, seed: crypto.randomUUID(), expandedPool: true });
      window.location.reload();
    } else focusQuestion();
  }
  const resumeDialog = needsResume && <ResumeDialog locale={locale} answered={allStats.answered} total={ids.length} onResume={() => { accept(); focusQuestion(!!question); }} onRestart={restart} />;

  if (!question) return <section className="panel result-panel" id="practice-result" tabIndex={-1}>
    {resumeDialog}
    <div className={stats.unanswered ? "result-icon result-pending" : "result-icon"}><Icon name={stats.unanswered ? "book" : "check"} /></div>
    {progress.reviewIds && <p className="eyebrow">{reviewLabel}</p>}
    <h2>{stats.unanswered ? en ? "Your practice results" : "학습 결과" : m.complete}</h2>
    <p className="result-score"><strong>{stats.correct}</strong><span> / {activeIds.length}</span></p>
    <p className="muted">{en ? "Correct answers" : "정답 문항"}</p>
    <div className="result-stats"><div><strong>{stats.correct}</strong><span>{en ? "Correct" : "정답"}</span></div><div><strong>{stats.incorrect}</strong><span>{en ? "Incorrect" : "오답"}</span></div><div><strong>{stats.unanswered}</strong><span>{en ? "Unanswered" : "미응답"}</span></div></div>
    {en && !directId && !progress.reviewIds && <TopicResults questions={activeQuestions} attempts={progress.attempts} />}
    {!progress.reviewIds && session && session.version && activeQuestions[0]?.topic && session.count < session.total
      ? <p><a data-google-vignette="false" href={`?verNbr=${session.version}&count=${session.total}`}>Try all {session.total} questions, including these {activeQuestions.length}</a></p> : null}
    <div className="actions">
      {cooking && directId && !progress.reviewIds && <a className="button-link primary" data-google-vignette="false" href={cooking.path}>{cooking.name} 필기 계속 풀기<Icon name="arrow" /></a>}
      {nextPage && !progress.reviewIds && <a className="button-link primary" data-google-vignette="false" href={nextPage}>{en ? 'Continue practice' : '이어서 풀기'}<Icon name="arrow" /></a>}
      {session && !session.version && <button className="primary" onClick={restart}>{en ? 'Try a new set' : '새 문제 풀기'}<Icon name="arrow" /></button>}
      <button className={cooking && directId && !progress.reviewIds ? undefined : "primary"} disabled={!allStats.incorrect} onClick={() => review("mistakes")}><Icon name="refresh" />{m.mistakes}<span>{allStats.incorrect}</span></button>
      {allStats.unanswered > 0 && <button onClick={() => review("unanswered")}>{en ? "Answer remaining" : "미응답 풀기"}<span>{allStats.unanswered}</span></button>}
      <button disabled={!progress.bookmarks.length} onClick={() => review("bookmarks")}><Icon name="bookmark" />{en ? "Review bookmarks" : "북마크 복습"}<span>{progress.bookmarks.length}</span></button>
      <button onClick={() => { started.current=false;viewed.current=null;save({ ...emptyProgress(ids, contentVersion), bookmarks: progress.bookmarks }); focusQuestion(); }}><Icon name="refresh" />{m.restart}</button>
    </div>
    {progress.reviewIds && <button className="text-button" onClick={exitReview}>{en ? "Back to all questions" : "전체 문제로 돌아가기"}<Icon name="arrow" /></button>}
    {storageError && <p role="status" className="error">{m.storageError}</p>}
  </section>;

  const order = progress.choiceOrders[question.id];
  const displayed = order && order.length === question.choices.length && new Set(order).size === order.length && order.every((id) => question.choices.some((c) => c.id === id))
    ? { ...question, choices: order.map((id) => question.choices.find((c) => c.id === id)!) } : question;
  return <div className="practice">
    {resumeDialog}
    {progress.reviewIds && <div className="review-banner"><span><Icon name="refresh" />{reviewLabel}</span><button className="text-button" onClick={exitReview}>{en ? "All questions" : "전체 문제"}<Icon name="close" /></button></div>}
    <div className="practice-toolbar">
      <div className="question-counter"><span>{en ? "Question" : "문제"}</span><strong>{progress.index + 1}</strong><span> / {activeQuestions.length}</span>
        {session && !progress.reviewIds && <><label className="sr-only" htmlFor="question-count">{en ? 'Number of questions' : '풀 문제 수'}</label><select id="question-count" value={Math.min(session.count, session.total)} onChange={event => {
          const url = new URL(window.location.href); url.searchParams.set('count', event.target.value); url.searchParams.delete('page'); url.searchParams.delete('questId'); window.location.assign(url);
        }}>{[...new Set([5, 10, 20, 40, 60, 100, Math.min(session.count, session.total), Math.min(session.total, maxPracticeCount)])].filter(count => count > 0 && count <= session.total).sort((a,b) => a-b).map(count => <option key={count} value={count}>{en ? `${count} questions` : `${count}문제`}</option>)}</select></>}
      </div>
      {topicJump && !progress.reviewIds && <a className="topic-jump" href={topicJump.href} data-google-vignette="false">{topicJump.label}</a>}
      <button className="icon-button bookmark-button" aria-label={progress.bookmarks.includes(question.id) ? m.bookmarked : m.bookmark}
        title={progress.bookmarks.includes(question.id) ? m.bookmarked : m.bookmark}
        aria-pressed={progress.bookmarks.includes(question.id)} onClick={() => {if(!progress.bookmarks.includes(question.id))analytics.track('bookmark_add',{test_id:testId,quest_id:question.id,locale});save({ ...progress,
        bookmarks: progress.bookmarks.includes(question.id) ? progress.bookmarks.filter((id) => id !== question.id) : [...progress.bookmarks, question.id],
      });}}><Icon name="bookmark" /></button>
    </div>
    <progress value={stats.answered} max={activeQuestions.length} aria-label={en ? "Practice progress" : "학습 진행률"}
      aria-valuetext={en ? `${stats.answered} of ${activeQuestions.length} answered` : `${activeQuestions.length}문제 중 ${stats.answered}문제 완료`} />
    <QuestionCard commentsEnabled={commentsEnabled} key={`${question.id}:${progress.reviewMode ?? "all"}`} question={displayed} locale={locale} attempt={attempt}
      firstAnswerPending={stats.answered === 0}
      onChoice={() => {
        if (started.current === 'started' && analytics.track('practice_first_choice', { test_id: testId, locale, practice_mode: practiceMode })) {
          started.current = 'selected';
        }
      }}
      nextLabel={cooking && (progress.index + 1 === activeQuestions.length ? "결과 보기" : "다음 문제")}
      canPrevious={progress.index > 0} onPrevious={() => navigate(progress.index - 1)} onNext={() => navigate(progress.index + 1)}
      onGrade={selected => {
        const correct = grade(question, selected);
        const recorded = analytics.track('answer_submit', { test_id: testId, quest_id: question.id, locale, correct });
        if (started.current === 'selected' && recorded) {
          analytics.track('practice_first_submit', { test_id: testId, locale, practice_mode: practiceMode });
        }
        // A choice made before measurement became available must not be inferred later.
        if (started.current) started.current = 'submitted';
        save({ ...progress, attempts: { ...progress.attempts, [question.id]: { selected, correct } } });
      }} />
    <QuestionNavigator questions={activeQuestions} question={question} locale={locale} testId={testId} progress={progress} onNavigate={navigate} />
    {storageError && <p role="status" className="error">{m.storageError}</p>}
  </div>;
}
