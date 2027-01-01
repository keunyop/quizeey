"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import type { LegacyRoute, Locale } from "@/lib/contracts";
import { categories, categoryNames, examCategory, examName, matchesExam, readFavorites, sortExams, type Category, type ExamPopularity, type ExamSort } from "@/lib/exam-catalog";
import { Icon } from "./Icon";
import { ExamLink } from "./ExamLink";
import { AdSlot } from "./Monetization";
import { homeSearchCopy } from '@/lib/home-copy';
import { quickPractice } from '@/lib/quick-practice';
import { isRetiredExam } from '@/lib/certifications';

const favoriteKey = "quizeey:favorite-exams:v1";
const compactCatalog = "(max-width: 480px)";
const defaultInFeedPosition = 6;

const shortcuts = [
  ['/craftsman-cook-korean-food', '한식', '조리기능사'],
  ['/craftsman-cook-western-food', '양식', '조리기능사'],
  ['/sqlp-developer', 'SQLD', ''],
  ['/barista-2', '바리스타', ' 2급'],
] as const;

function subscribeCatalogWidth() { return () => {}; }

function initialCatalogWidth() {
  // Keep a mounted ad frame in place if the visitor rotates or resizes.
  let compact: boolean | undefined;
  return () => compact ??= window.matchMedia(compactCatalog).matches;
}

function defaultCatalogWidth() { return false; }

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => { if (event.key === favoriteKey || event.key === null) listener(); };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
function snapshot() { try { return localStorage.getItem(favoriteKey); } catch { return null; } }

export function ExamSearch({ routes, locale, popularity }: { routes: LegacyRoute[]; locale: Locale; popularity: ExamPopularity }) {
  const en = locale === "en";
  const searchInput = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const emptyTitle = useRef<HTMLHeadingElement>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [includeRetired, setIncludeRetired] = useState(false);
  const [sort, setSort] = useState<ExamSort>("popular");
  const [limit, setLimit] = useState(18);
  const [storageError, setStorageError] = useState(false);
  const [fallback, setFallback] = useState<string[] | null>(null);
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const [catalogWidth] = useState(initialCatalogWidth);
  const compact = useSyncExternalStore(subscribeCatalogWidth, catalogWidth, defaultCatalogWidth);
  const favorites = fallback ?? readFavorites(raw);
  const names = categoryNames[locale];
  const savedCount = routes.filter((r) => favorites.includes(r.path)).length;
  const filtered = sortExams(routes.filter((r) => (!en || includeRetired || savedOnly || !isRetiredExam(r.testId)) && matchesExam(r, search) && (category === "all" || examCategory(r) === category) && (!savedOnly || favorites.includes(r.path))), locale, sort, popularity);
  const inFeedEligible = !search.trim() && category === "all" && !savedOnly && filtered.length > defaultInFeedPosition;
  const inFeedPosition = inFeedEligible && !en && compact ? 4 : defaultInFeedPosition;
  const visibleCategories = categories.filter((c) => c === "all" || routes.some((r) => examCategory(r) === c));
  const hasQuery = !!search.trim();
  const single = !en && hasQuery && filtered.length === 1 ? filtered[0] : undefined;
  const outsideCount = !en && hasQuery && !filtered.length && (category !== 'all' || savedOnly)
    ? routes.filter(r => matchesExam(r, search)).length : 0;
  function expandSearch() {
    setSavedOnly(false);
    setCategory('all');
    setLimit(18);
    requestAnimationFrame(showResults);
  }
  function showResults() {
    // Never start practice or record a click until the learner picks an exam.
    const target = results.current?.querySelector<HTMLAnchorElement>(".exam-card a") ?? emptyTitle.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center" });
  }
  function reset() {
    setSearch("");
    setCategory("all");
    setSavedOnly(false);
    setIncludeRetired(false);
    setLimit(18);
    searchInput.current?.focus();
  }
  function toggleFavorite(path: string) {
    const paths = favorites.includes(path) ? favorites.filter((value) => value !== path) : [...favorites, path];
    try {
      localStorage.setItem(favoriteKey, JSON.stringify({ schema: 1, paths })); setFallback(null); setStorageError(false);
      window.dispatchEvent(new StorageEvent("storage", { key: favoriteKey }));
    } catch { setFallback(paths); setStorageError(true); }
  }
  function cards(items:LegacyRoute[]){return items.map((r)=>{
    const c=examCategory(r),name=examName(r),saved=favorites.includes(r.path);
    return <li key={r.path} className={`exam-card category-${c}`}>
      <ExamLink href={r.path} koreanHome={!en && r.testId ? { id: r.testId, surface: 'card' } : undefined}><span className="exam-category">{names[c]}</span><h3>{name}</h3>{en && isRetiredExam(r.testId) && <span className="exam-status">Retired exam · Archive</span>}<span className="exam-card-bottom">{en?'Practice questions':r.template === 'authored-practice' ? '연습문제 풀기' : '기출문제 풀기'}<Icon name="arrow"/></span></ExamLink>
      <button className="icon-button favorite-button" aria-label={`${name} ${saved?en?'Remove favorite':'즐겨찾기 해제':en?'Add favorite':'즐겨찾기'}`} aria-pressed={saved} onClick={()=>toggleFavorite(r.path)}><Icon name="bookmark"/></button>
    </li>;
  });}
  const catalogItems = cards(filtered.slice(0, limit));
  catalogItems.splice(inFeedPosition, 0, <AdSlot key="catalog-infeed" kind="infeed" locale={locale} eligible={inFeedEligible} />);
  return <>
    <section className="catalog-hero" aria-labelledby="catalog-heading">
      <h1 id="catalog-heading">{homeSearchCopy[locale].heading}</h1>
      <p className="catalog-description">{homeSearchCopy[locale].intro}</p>
      <div className="search-field"><label className="sr-only" htmlFor="exam-search">{en ? "Search exams" : "자격증 검색"}</label>
        <input ref={searchInput} id="exam-search" type="search" autoComplete="off" enterKeyHint="search"
          onKeyDown={event => {
            if (event.key !== "Enter" || event.repeat || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
            event.preventDefault();
            showResults();
          }}
          placeholder={en ? "Search by exam name" : "시험 이름 또는 초성 검색"} value={search} onChange={(e) => { setSearch(e.target.value); setLimit(18); }} />
        {search && <button className="icon-button" aria-label={en ? "Clear search" : "검색어 지우기"} onClick={() => { setSearch(""); setLimit(18); searchInput.current?.focus(); }}><Icon name="close" /></button>}
        <button className="primary search-action" aria-label={en ? "Show results" : "검색 결과 보기"} onClick={showResults}>
          <Icon name="search" />
        </button>
      </div>
      {en && !search && !savedOnly && category === 'all' && <nav className="quick-practice" aria-label="Try one question">
        <span>Try one question</span>
        {Object.values(quickPractice).map(item => <ExamLink key={item.href} href={item.href}>{item.label}</ExamLink>)}
      </nav>}
      <div className={en ? undefined : 'home-entry'}>
        {!en && !hasQuery && !savedOnly && category === 'all' && <nav className="home-start" aria-label="시험 바로 풀기">
          <span>바로 풀기</span>
          {shortcuts.map(([path, label, suffix]) => {
            const route = routes.find(r => r.path === path);
            return route?.testId && <ExamLink key={path} href={route.path} koreanHome={{ id: route.testId, surface: 'shortcut' }}>
              {label}{suffix && <span className="exam-suffix">{suffix}</span>}
            </ExamLink>;
          })}
        </nav>}
        {single?.testId && <nav className="home-match" aria-label="검색한 시험 바로 풀기">
          <ExamLink href={single.path} koreanHome={{ id: single.testId, surface: 'match' }}>
            <span>{examName(single)}</span><span>바로 풀기<Icon name="arrow" /></span>
          </ExamLink>
        </nav>}
        {outsideCount > 0 && <button className="text-button expand-search" onClick={expandSearch}>
          전체 시험에서 일치하는 {outsideCount}개 보기<Icon name="arrow" />
        </button>}
        <details className="catalog-guides">
          <summary>{en ? 'Find a study guide' : '시험별 학습 가이드'}<Icon name="arrow" /></summary>
          <nav className="catalog-study-links" aria-label={en ? 'Study paths' : '시험별 학습 경로'}>
            <ul>{homeSearchCopy[locale].studyLinks.map(link => {
              const exam = !en && routes.find(r => r.path === link.href);
              return <li key={link.href}>{exam && exam.testId
                ? <ExamLink href={link.href} koreanHome={{ id: exam.testId, surface: 'guide' }}>{link.label}</ExamLink>
                : <a href={link.href}>{link.label}</a>}</li>;
            })}</ul>
          </nav>
        </details>
      </div>
    </section>
    <section className="catalog" aria-labelledby="exams-heading">
      <h2 id="exams-heading" className="sr-only">{en ? 'Exams' : '시험 목록'}</h2>
      <div className="catalog-tabs" role="group" aria-label={en ? "Exam collection" : "시험 목록 선택"}>
        <button aria-pressed={!savedOnly} onClick={() => { setSavedOnly(false); setLimit(18); }}><Icon name="grid" />{en ? "All exams" : "전체 시험"}</button>
        <button aria-pressed={savedOnly} onClick={() => { setSavedOnly(true); setLimit(18); }}><Icon name="bookmark" />{en ? "Favorites" : "즐겨찾기"}<span>{savedCount}</span></button>
      </div>
      <div className="category-filters" role="group" aria-label={en ? "Exam category" : "시험 분야"}>{visibleCategories.map((c) => <button key={c} aria-pressed={category === c} onClick={() => { setCategory(c); setLimit(18); }}>{names[c]}</button>)}</div>
      <div className="category-picker">
        <label htmlFor="exam-category">{en ? "Exam category" : "시험 분야"}</label>
        <select id="exam-category" value={category} onChange={event => { setCategory(event.target.value as Category); setLimit(18); }}>
          {visibleCategories.map(c => <option key={c} value={c}>{names[c]}</option>)}
        </select>
      </div>
      {en && !includeRetired && !savedOnly && search && routes.some(r => isRetiredExam(r.testId) && matchesExam(r, search)) && <p className="archive-hint">Retired exams match this search. Select “Include retired exam archives” to find their original pages and updated study paths.</p>}
      <div className="results-line">
        <p role="status">{en ? `${filtered.length} ${filtered.length === 1 ? "exam" : "exams"}` : `시험 ${filtered.length}개`}</p>
        {en && <label className="archive-filter"><input type="checkbox" checked={includeRetired} onChange={event => { setIncludeRetired(event.target.checked); setLimit(18); }} /> Include retired exam archives</label>}
        <div className="catalog-controls">
          {(search || category !== "all" || savedOnly || includeRetired) && <button className="text-button" onClick={reset}>{en ? "Reset filters" : "필터 초기화"}<Icon name="refresh" /></button>}
          <label className="sr-only" htmlFor="exam-sort">{en ? "Sort exams" : "시험 정렬"}</label>
          <select id="exam-sort" value={sort} onChange={(event) => { setSort(event.target.value as ExamSort); setLimit(18); }}>
            <option value="popular">{en ? "Most popular" : "인기도순"}</option>
            <option value="name">{en ? "Alphabetical" : "가나다순"}</option>
          </select>
        </div>
      </div>
      <ul ref={results} className="exam-list">{catalogItems}</ul>
      {!filtered.length && (outsideCount ? <div className="empty-state">
        <h3 ref={emptyTitle} tabIndex={-1}>선택한 목록에 일치하는 시험이 없습니다</h3>
        <button onClick={expandSearch}>검색어를 유지하고 전체 시험 보기<Icon name="arrow" /></button>
      </div> : <div className="empty-state"><div className="empty-icon"><Icon name={savedOnly ? "bookmark" : "search"} /></div><h3 ref={emptyTitle} tabIndex={-1}>{savedOnly && !savedCount ? en ? "Your favorites, all in one place" : "자주 찾는 시험을 모아보세요" : en ? "No matching exams" : "검색 결과가 없습니다"}</h3><p>{savedOnly && !savedCount ? en ? "Use the bookmark on an exam to save it here." : "시험 카드의 북마크를 누르면 여기에 모아볼 수 있어요." : en ? "Try another name or category." : "다른 검색어나 분야로 찾아보세요."}</p><button onClick={reset}>{en ? "View all exams" : "전체 시험 보기"}<Icon name="arrow" /></button></div>)}
      {filtered.length > limit && <div className="load-more"><button onClick={() => setLimit((value) => value + 18)}>{en ? "Show more" : "시험 더 보기"}<span>{Math.min(limit, filtered.length)} / {filtered.length}</span></button></div>}
      {storageError && <p role="status" className="error">{en ? "Favorites cannot be saved in this browser." : "이 브라우저에 즐겨찾기를 저장할 수 없습니다."}</p>}
    </section>
  </>;
}
