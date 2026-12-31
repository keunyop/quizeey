import { irelandSpsvGuidePost } from './blog';
import {expect,it} from 'vitest';
import {canonicalPath,seoAlternates,publicSitemap,searchCopy,searchMetadata,pageStructuredData,serializeStructuredData} from './seo';
import {findRoute} from './contracts';
import {pairedBlogGuides} from './blog';
it('distinguishes Korean cooking past papers from original monthly practice with explanations', () => {
  const path = '/craftsman-cook-korean-food';
  const exam = findRoute(path)!;
  const origin = 'https://example.test';
  const landing = searchMetadata(path, new URLSearchParams('count=5&utm_source=test'), exam, origin, true);
  expect(landing.title).toEqual({ absolute: '한식조리기능사 필기 기출문제 CBT | 무료 풀이와 오답 복습 - Quizeey' });
  expect(landing.description).toContain('해설이 필요하면 시험 회차에서 월별 연습문제를 선택하세요');
  expect(landing.alternates?.canonical).toBe(origin + path);
  expect(landing.robots).toMatchObject({ index: true });
  for (const verNbr of ['202610', '202611']) {
    const set = searchMetadata(path, new URLSearchParams({ verNbr }), exam, origin, true);
    expect(set.title).toEqual({ absolute: expect.stringContaining('한식조리기능사 연습문제') });
    expect(set.description).toContain('정답과 해설이 있는 연습문제');
    expect(set.alternates?.canonical).toBe(origin + path + '?verNbr=' + verNbr);
  }
  const archive = searchCopy(path, new URLSearchParams('verNbr=1'), exam);
  expect(archive.title).toContain('기출문제 · 1 회차');
});
it('keeps free exam search results distinct from monthly sets and shared questions', () => {
  for (const [path, topic, question] of [
    ['/en/foodsafe-level-1', 'British Columbia', '8300240003'],
    ['/en/california-real-estate-salesperson', 'seller disclosures', '8200236121'],
  ]) {
    const route = findRoute(path)!;
    const origin = 'https://example.test';
    const page = searchMetadata(path, new URLSearchParams('utm_source=github'), route, origin, true);
    expect(page.title).toEqual({ absolute: expect.stringMatching(/^Free .*Practice Test/) });
    expect(page.description).toContain(topic);
    expect(page.alternates?.canonical).toBe(origin + path);
    expect(page.robots).toMatchObject({ index: true });
    const version = path.includes('foodsafe') ? '202611' : '202610';
    const set = searchCopy(path, new URLSearchParams({ verNbr: version }), route);
    expect(set.title).toContain('Set 2026-');
    const direct = searchMetadata(path, new URLSearchParams({ questId: question, verNbr: version }), route, origin, true);
    expect(direct.robots).toMatchObject({ index: false });
  }
});
it('identifies the BC practice test on the November search landing and keeps its canonical set', () => {
  const path = '/en/foodsafe-level-1';
  const route = findRoute(path)!;
  const origin = 'https://example.test';
  const query = new URLSearchParams('utm_source=example&count=5&verNbr=202611');
  const page = searchMetadata(path, query, route, origin, true);
  expect(page.title).toEqual({ absolute: 'Free FOODSAFE Level 1 Practice Test – 20 BC Questions · Set 2026-11 - Quizeey' });
  expect(page.description).toContain('answers and explanations on safe storage, cooling, allergens and sanitation');
  expect(page.alternates?.canonical).toBe(origin + path + '?verNbr=202611');
  expect(page.robots).toMatchObject({ index: true });
  expect(searchCopy(path, new URLSearchParams('verNbr=202610'), route).title).not.toContain('20 BC Questions');
});
it('preserves content identity and pages while consolidating aliases and tracking parameters',()=>{
  expect(canonicalPath('/kr/sqlp-developer',new URLSearchParams('utm_source=test&verNbr=2&page=2'))).toBe('/sqlp-developer?verNbr=2&page=2');
  expect(canonicalPath('/test',new URLSearchParams('testId=5&questId=9007199254740993'))).toBe('/sqlp-developer?questId=9007199254740993');
  expect(canonicalPath('/app',new URLSearchParams())).toBe('/');
  expect(canonicalPath('/en/aws-certified-developer-associate',new URLSearchParams('verNbr=0&page=1'))).toBe('/en/aws-certified-developer-associate');
});
it('ignores practice selectors on home and static pages without excluding their content from search',()=>{
  const origin = 'https://quizeey.com';
  const query = new URLSearchParams('page=2&verNbr=1&utm_source=gsc');
  for (const [path, target] of [['/', '/'], ['/kr', '/'], ['/app', '/'], ['/en', '/en'], ['/about', '/about'], ['/privacy', '/privacy']]) {
    const route = findRoute(path)!;
    expect(canonicalPath(path, query)).toBe(target);
    const metadata = searchMetadata(path, query, route, origin, true);
    expect(metadata.robots).toEqual({index:true, follow:true});
    expect(metadata.alternates?.canonical).toBe(origin + target);
    expect(metadata.openGraph).toMatchObject({url:origin + target});
    expect(pageStructuredData(path, query, route, origin)['@graph'][1]).toMatchObject({url:origin + target});
    expect(searchMetadata(path, query, route, origin, false).robots).toEqual({index:false, follow:false});
  }
});
it('publishes only verified equivalents and unique canonical sitemap URLs',()=>{
  const origin='https://quizeey.com';
  const homes={ko:origin+'/','ko-KR':origin+'/',en:origin+'/en','en-US':origin+'/en','en-CA':origin+'/en','x-default':origin+'/'};
  expect(seoAlternates('/',new URLSearchParams(),origin)?.languages).toEqual(homes);
  expect(seoAlternates('/en',new URLSearchParams(),origin)?.languages).toEqual(homes);
  expect(seoAlternates('/sqlp-developer',new URLSearchParams(),origin)?.languages).toEqual({ko:origin+'/sqlp-developer','ko-KR':origin+'/sqlp-developer'});
  const map=publicSitemap(origin);
  expect(map.length).toBeGreaterThan(180);
  expect(new Set(map.map(r=>r.url)).size).toBe(map.length);
  expect(map.every(r=>!r.url.includes('/kr')&&!r.url.endsWith('/test')&&!r.url.endsWith('/app'))).toBe(true);
  const isBlog = (url: string) => /^\/(?:en\/)?blog(?:\/|$)/.test(new URL(url).pathname);
  expect(map.filter(r=>!isBlog(r.url)).every(r=>!r.lastModified)).toBe(true);
  for(const entry of map){
    if (isBlog(entry.url)) {
      expect(entry.lastModified).toBeDefined();
      const pair = pairedBlogGuides(new URL(entry.url).pathname.split('/').at(-1));
      if (pair) {
        expect(entry.alternates?.languages).toEqual({ ko: origin + pair.ko.path, en: origin + pair.en.path });
      } else if (entry.url === origin + irelandSpsvGuidePost.path) {
        expect(entry.alternates?.languages).toEqual({ 'en-IE': entry.url });
      } else {
        expect(entry.alternates).toBeUndefined();
      }
      continue;
    }
    const languages=entry.alternates?.languages;
    expect(languages).toBeDefined();
    expect(Object.values(languages!)).toContain(entry.url);
    for(const alternate of Object.values(languages!)){
      const target=map.find(r=>r.url===alternate);
      expect(target,alternate).toBeDefined();
      expect(target?.alternates?.languages).toEqual(languages);
    }
  }
});

it('targets both North American markets without inventing translated question or page identities',()=>{
  const origin='https://quizeey.com',path='/en/aws-certified-developer-associate';
  const languages=seoAlternates(path,new URLSearchParams(),origin)?.languages;
  expect(languages).toMatchObject({en:origin+path,'en-US':origin+path,'en-CA':origin+path,ko:origin+'/aws-certified-developer-associate','ko-KR':origin+'/aws-certified-developer-associate'});
  for(const query of ['verNbr=202610','page=2','questId=9007199254740993']){
    const url=origin+path+'?'+query;
    expect(seoAlternates(path,new URLSearchParams(query),origin)).toEqual({canonical:url,languages:{en:url,'en-US':url,'en-CA':url}});
  }
  const authored='/en/servsafe-food-handler';
  expect(findRoute(authored)).toBeDefined();
  expect(seoAlternates(authored,new URLSearchParams(),origin)?.languages).toEqual({en:origin+authored,'en-US':origin+authored,'en-CA':origin+authored});
});

it('provides localized, page-specific search copy without unsupported pass guarantees',()=>{
  const ko=findRoute('/sqlp-developer')!,en=findRoute('/en/aws-certified-developer-associate')!;
  expect(searchCopy('/',new URLSearchParams(),findRoute('/')!).description).toContain('CBT 시험');
  expect(searchCopy('/en',new URLSearchParams(),findRoute('/en')!)).toMatchObject({title:expect.stringContaining('Practice Tests'),description:expect.stringContaining('Canadian citizenship')});
  expect(searchCopy(ko.path,new URLSearchParams(),ko).description).toContain('SQLD');
  expect(searchCopy(ko.path,new URLSearchParams(),ko).title).toBe('SQLD 기출문제 CBT | 무료 문제풀이·해설·오답 복습 - Quizeey');
  expect(searchCopy(en.path,new URLSearchParams(),en).description).not.toMatch(/pass.*easily|exam dumps/i);
  const page=searchCopy(en.path,new URLSearchParams('page=2&verNbr=202610'),en);
  expect(page.title).toContain('Set 2026-10 · Page 2');
  expect(page.description).toContain('Page 2');
  expect(searchCopy(ko.path,new URLSearchParams('page=2'),ko).title).toContain('2페이지');
});

it('keeps the English AZ-900 search title on authored sets and leaves Korean titles unchanged', () => {
  const en = findRoute('/en/az-900')!, ko = findRoute('/az-900')!;
  const title = 'Free AZ-900 Practice Questions with Answers | Azure Fundamentals - Quizeey';
  expect(searchCopy(en.path, new URLSearchParams(), en).title).toBe(title);
  expect(searchCopy(en.path, new URLSearchParams('verNbr=202610&page=2'), en).title)
    .toBe(title.replace(' - Quizeey', ' · Set 2026-10 · Page 2 - Quizeey'));
  expect(searchCopy(ko.path, new URLSearchParams(), ko).title).toBe(ko.title);
  expect(searchCopy(ko.path, new URLSearchParams('verNbr=202610'), ko).title)
    .toBe('Microsoft Azure Fundamentals(AZ-900) 연습문제 · 2026-10 회차 - Quizeey');
  expect(searchCopy(en.path, new URLSearchParams(), { ...en, testId: '1' }).title).toBe(en.title);
});

it('includes every authored set page without inventing archive pages or direct-question index entries',()=>{
  const origin='https://quizeey.com';
  const urls=publicSitemap(origin).map(entry=>entry.url);
  expect(urls).toContain(origin+'/sqlp-developer?verNbr=202610');
  expect(urls).toContain(origin+'/sqlp-developer?verNbr=202610&page=2');
  expect(urls).toContain(origin+'/sqlp-developer?verNbr=202610&page=3');
  expect(urls).not.toContain(origin+'/sqlp-developer?verNbr=202610&page=4');
  expect(urls).toContain(origin+'/en/comptia-sy0-501?verNbr=202610&page=3');
  expect(urls).not.toContain(origin+'/en/comptia-sy0-501?verNbr=202610&page=4');
  expect(urls.every(url=>!url.includes('questId=')&&!url.includes('verNbr=1'))).toBe(true);
  const exam=findRoute('/sqlp-developer')!;
  expect(searchCopy(exam.path,new URLSearchParams('verNbr=202610'),exam)).toMatchObject({
    title:expect.stringContaining('2026-10'),description:expect.stringContaining('43개'),
  });
  expect(searchCopy(exam.path,new URLSearchParams('verNbr=202610'),exam).description).not.toContain('자체 제작');
  expect(searchCopy(exam.path,new URLSearchParams('verNbr=202610'),exam).title).toContain('연습문제');
  expect(pageStructuredData(exam.path,new URLSearchParams('verNbr=202610'),exam,origin)['@graph'][1]).toMatchObject({
    mainEntity:{'@type':['CreativeWork','LearningResource'],inLanguage:['ko'],isAccessibleForFree:true},
  });
});

it('opens only public production pages for indexing and keeps canonical identities in social cards',()=>{
  const origin='https://quizeey.com',exam=findRoute('/en/aws-certified-developer-associate')!;
  const metadata=searchMetadata(exam.path,new URLSearchParams('utm_source=test&page=2'),exam,origin,true);
  expect(metadata.robots).toEqual({index:true,follow:true});
  expect(metadata.alternates?.canonical).toBe(origin+exam.path+'?page=2');
  expect(metadata.openGraph).toMatchObject({locale:'en_US',alternateLocale:['en_CA'],url:metadata.alternates?.canonical});
  expect(metadata.twitter).toMatchObject({card:'summary',title:expect.stringContaining('Page 2')});
  expect(searchMetadata(exam.path,new URLSearchParams('questId=9007199254740993'),exam,origin,true).robots).toEqual({index:false,follow:true});
  const blocked=searchMetadata(exam.path,new URLSearchParams(),exam,origin,false);
  expect(blocked.robots).toEqual({index:false,follow:false});
  expect(blocked.alternates).toBeUndefined();
  expect(searchMetadata('/sqlp-developer',new URLSearchParams(),findRoute('/sqlp-developer')!,origin,true).openGraph).toMatchObject({locale:'ko_KR',alternateLocale:[]});
});

it('describes the site and visible exam hierarchy with script-safe structured data',()=>{
  const origin='https://quizeey.com',exam=findRoute('/en/aws-certified-developer-associate')!;
  const data=pageStructuredData(exam.path,new URLSearchParams('page=2'),exam,origin);
  expect(data['@graph'][0]).toMatchObject({'@type':'WebSite',name:'Quizeey',inLanguage:['ko-KR','en-US','en-CA']});
  expect(data['@graph'][1]).toMatchObject({'@type':'WebPage',url:origin+exam.path+'?page=2',inLanguage:['en-US','en-CA']});
  expect(data['@graph'][2]).toMatchObject({'@type':'BreadcrumbList',itemListElement:[{position:1,item:origin+'/en'},{position:2,item:origin+exam.path+'?page=2'}]});
  const home=pageStructuredData('/',new URLSearchParams(),findRoute('/')!,origin);
  expect(home['@graph']).toHaveLength(2);
  expect(home['@graph'][1]).toMatchObject({'@type':'CollectionPage',inLanguage:'ko-KR'});
  const unsafe=pageStructuredData(exam.path,new URLSearchParams(),{...exam,title:'</script><script>alert(1)</script>'},origin);
  const serialized=serializeStructuredData(unsafe);
  expect(serialized).not.toContain('<');
  expect(JSON.parse(serialized)).toEqual(unsafe);
});
