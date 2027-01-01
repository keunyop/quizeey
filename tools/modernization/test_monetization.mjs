// Tests actual components with synthetic questions. ALL browser requests are
// intercepted; this never loads live Google code or clicks a real advertisement.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {build} from '../../web/node_modules/vite/dist/node/index.js';
import {chromium,expect} from '../../web/node_modules/@playwright/test/index.mjs';
const root=fileURLToPath(new URL('../../',import.meta.url));
const out=path.join(root,'.modernization/monetization-browser');
// Only this throwaway bundle substitutes the origin check. Production code has
// no test bypass, and browser navigation stays on loopback with every request mocked.
await build({root:path.join(root,'web'),configFile:false,publicDir:false,logLevel:'error',define:{'process.env.NODE_ENV':JSON.stringify('development'),'window.location.origin':JSON.stringify('https://quizeey.com')},resolve:{alias:{'@':path.join(root,'web/src')}},oxc:{jsx:{runtime:'automatic'}},build:{outDir:out,emptyOutDir:false,lib:{entry:path.join(root,'web/e2e/monetization-harness.tsx'),name:'MonetizationTest',formats:['iife'],fileName:()=> 'harness.js'}}});
const js=fs.readFileSync(path.join(out,'harness.js'),'utf8');
const css=fs.readFileSync(path.join(root,'web/src/app/globals.css'),'utf8').replace('@import "tailwindcss";','');
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL??(process.platform==='win32'?'msedge':undefined),headless:true});
const results=[];
try{
 for(const scenario of [
  {mode:'filled',path:'/sqlp-developer'},
  {mode:'unfilled',path:'/sqlp-developer'},
  {mode:'blocked',path:'/sqlp-developer'},
  {mode:'filled',path:'/'},
  {mode:'filled',path:'/?wide',width:481},
  {mode:'filled',path:'/?short'},
  {mode:'delayed',path:'/'},
 ]){
  const {mode}=scenario;const catalog=scenario.path.startsWith('/?')||scenario.path==='/';
  const width = scenario.width ?? 390;
  const context=await browser.newContext({viewport:{width,height:catalog?600:844},serviceWorkers:'block'});
  const page=await context.newPage();const errors=[];const external=[];const counts={cmp:0,ads:0,ga:0};
  let releaseAd;const adReady=new Promise(resolve=>{releaseAd=resolve;});
  const cmpCorsAttributes=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.origin==='http://127.0.0.1:3100'){
    if(url.pathname==='/fixtures/relation.svg')return route.fulfill({contentType:'image/svg+xml',body:fs.readFileSync(path.join(root,'web/public/fixtures/relation.svg'))});
    return route.fulfill({contentType:'text/html',body:`<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>${css}</style><title>Synthetic test</title></head><body><div id="root"></div><script>${js}</script></body></html>`});
   }
   if(url.hostname==='fundingchoicesmessages.google.com'){
    // The real CMP endpoint intentionally has no ACAO header. Route fulfillment
    // bypasses CORS and omits Sec-Fetch-Mode, so check the browser's script
    // element: a crossorigin attribute would require the missing ACAO header.
    cmpCorsAttributes.push(await page.locator('#quizeey-cmp').getAttribute('crossorigin'));
    counts.cmp++;return route.fulfill({contentType:'application/javascript',body:`window.__testConsent=undefined;window.__testUs=undefined;window.__testEu=false;window.__tcfapi=(command,version,callback)=>{if(command==='addEventListener')window.__tcfListener=callback;};googlefc.getGoogleConsentModeValues=()=>window.__testConsent;googlefc.usstatesoptout.getInitialUsStatesOptOutStatus=()=>window.__testUs;window.__signal=()=>{googlefc.callbackQueue.forEach(item=>Object.values(item).forEach(fn=>fn()));window.__tcfListener?.({gdprApplies:window.__testEu,listenerId:1},true);};googlefc.showRevocationMessage=()=>{window.__revoked=true;};`});
   }
   if(url.hostname==='www.googletagmanager.com'){counts.ga++;return route.fulfill({contentType:'application/javascript',body:'window.__testGaLoaded=true;'});}
   if(url.hostname==='pagead2.googlesyndication.com'){
    counts.ads++;if(mode==='blocked')return route.abort();
    if(mode==='delayed')await adReady;
    return route.fulfill({contentType:'application/javascript',body:`window.__adScriptLoaded=true;window.adsbygoogle={push:()=>{window.__adInitializations=(window.__adInitializations||0)+1;document.querySelector('ins.adsbygoogle').dataset.adStatus='${mode==='delayed'?'filled':mode}';}};`});
   }
   external.push(url.origin);return route.abort();
  });
  await page.goto('http://127.0.0.1:3100'+scenario.path);
  await page.waitForFunction(()=>typeof window.__signal==='function',{},{timeout:10000}).catch(error=>{throw new Error(JSON.stringify({failure:error.message,errors,counts}));});
  await expect(page.locator('.ad-placement')).toHaveCount(0);
  assert.deepEqual(counts,{cmp:1,ads:0,ga:0});
  assert.deepEqual(cmpCorsAttributes,[null],'CMP must load without requiring a CORS response header');
  await page.evaluate(()=>{window.__testUs=1;window.__testConsent={adStoragePurposeConsentStatus:2,adUserDataPurposeConsentStatus:2,adPersonalizationPurposeConsentStatus:2,analyticsStoragePurposeConsentStatus:2};window.__signal();});
  await expect(page.locator('.adsbygoogle')).toHaveCount(0);assert.equal(counts.ga,0);
  await expect(page.locator('.privacy-controls')).toHaveCount(0);
  await page.evaluate(()=>{window.__testEu=true;window.__signal();});
  await page.getByRole('button',{name:'개인정보 설정',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.__revoked),true);
  await page.evaluate(()=>{window.__testEu=false;window.__testUs=2;window.__signal();});
  await expect(page.getByRole('button',{name:'개인정보 판매·공유 거부',exact:true})).toBeVisible();
  await page.evaluate(()=>{window.__testUs=1;window.__signal();});
  await expect(page.locator('.privacy-controls')).toHaveCount(0);

  const selectWithoutLeaving=async selector=>page.locator(selector).first().evaluate(link=>{
    // Cancel only the native navigation, after React's activation handler.
    document.addEventListener('click',event=>event.preventDefault(),{once:true});
    link.click();
  });
  const selections=()=>page.evaluate(()=>window.dataLayer.map(args=>Array.from(args)).filter(args=>args[0]==='event'&&args[1]==='home_exam_select').map(args=>args[2]));
  if(catalog&&!scenario.path.includes('?short')){
   await selectWithoutLeaving('.home-start a');
   assert.deepEqual(await selections(),[]);
   await page.getByRole('searchbox').fill('no-matching-exam');
  }
  await page.evaluate(()=>{window.__testConsent={adStoragePurposeConsentStatus:1,adUserDataPurposeConsentStatus:1,adPersonalizationPurposeConsentStatus:1,analyticsStoragePurposeConsentStatus:1};window.__signal();});
  await page.waitForFunction(()=>window.__testGaLoaded===true);
  if(catalog){
   if(scenario.path.includes('?short')){
    await expect(page.locator('.exam-card')).toHaveCount(6);
    await expect(page.locator('.ad-placement')).toHaveCount(0);
    assert.equal(counts.ads,0,'Short catalogs never request an ad');
   }else{
    // The ad is initially below the fold: focused searching must not request it.
    await page.getByRole('searchbox').fill('no-matching-exam');
    await expect(page.locator('.exam-card')).toHaveCount(0);
    await expect(page.locator('.ad-placement')).toHaveCount(0);
    assert.equal(counts.ads,0);
    await page.getByRole('searchbox').fill('SQLD');
    await expect(page.locator('.exam-card')).toHaveCount(1);
    await expect(page.locator('.ad-placement')).toHaveCount(0);
    assert.deepEqual(await selections(),[]);
    await selectWithoutLeaving('.home-match a');
    await selectWithoutLeaving('.exam-card a');
    assert.deepEqual((await selections()).map(p=>p.home_surface),['match','card']);
    for (const payload of await selections()){
     assert.equal(payload.test_id,'5');
     assert.equal(payload.locale,'ko');
     assert.deepEqual(Object.keys(payload).sort(),['ad_policy','home_surface','locale','page_location','send_to','test_id']);
     assert.ok(!JSON.stringify(payload).includes('SQLD'));
    }
    await page.getByRole('searchbox').fill('');
    await selectWithoutLeaving('.home-start a');
    assert.deepEqual((await selections()).map(p=>p.home_surface),['match','card','shortcut']);
    await page.getByRole('button',{name:/^즐겨찾기/}).click();
    await expect(page.locator('.ad-placement')).toHaveCount(0);
    await page.getByRole('button',{name:'전체 시험',exact:true}).click();
    if (width <= 480) {
     const category = page.getByRole('combobox',{name:'시험 분야',exact:true});
     await category.selectOption({index:1});
     await expect(page.locator('.ad-placement')).toHaveCount(0);
     await category.selectOption('all');
    } else {
     const categories = page.getByRole('group',{name:'시험 분야',exact:true}).getByRole('button');
     await categories.nth(1).click();
     await expect(page.locator('.ad-placement')).toHaveCount(0);
     await categories.first().click();
    }
    await page.locator('.ad-placement').scrollIntoViewIfNeeded();
    await expect.poll(()=>counts.ads).toBe(1);
    if(mode!=='delayed')await page.waitForFunction(()=>window.__adInitializations===1);
    await expect(page.locator('#quizeey-adsense')).toHaveAttribute('data-overlays','collapsed-bottom');
    const inFeed = page.locator('.catalog-infeed');
    const initialPosition = width <= 480 ? 4 : 6;
    await expect(page.locator('.exam-card:has(~ .catalog-infeed)')).toHaveCount(initialPosition);
    const fifthLink = page.locator('.exam-card a').nth(4);
    if (mode === 'filled') {
     await page.evaluate(() => document.querySelectorAll('.exam-card a')[4].focus({preventScroll:true}));
     await expect(fifthLink).toBeFocused();
     for (const width of [1440, 481, 480, 390]) {
      await page.setViewportSize({width,height:600});
      await expect(page.locator('.exam-card:has(~ .catalog-infeed)')).toHaveCount(initialPosition);
      await expect(fifthLink).toBeFocused();
      await expect(inFeed).toHaveCount(1);
     }
    }
    const bounds=await inFeed.evaluate(item=>{
     const ad=item.querySelector('.ad-placement').getBoundingClientRect();
     const above=item.previousElementSibling.getBoundingClientRect();
     const below=item.nextElementSibling.getBoundingClientRect();
     return {above:ad.top-above.bottom,below:below.top-ad.bottom,left:ad.left,right:ad.right};
    });
    assert.ok(bounds.above>=48&&bounds.below>=48&&bounds.left>=0&&bounds.right<=390);
    // Removing and restoring the catalog must not mint a new ad impression.
    await page.getByRole('searchbox').fill('SQLD');
    await expect(page.locator('.ad-placement')).toHaveCount(0);
    await page.getByRole('searchbox').fill('');
    await page.evaluate(()=>document.querySelector('.ad-placement')?.scrollIntoView());
    await expect(page.locator('.ad-placement')).toHaveCount(0);
    if(mode==='delayed'){releaseAd();await page.waitForFunction(()=>window.__adScriptLoaded===true);}
    assert.equal(await page.evaluate(()=>window.__adInitializations??0),mode==='delayed'?0:1);
    assert.equal(counts.ads,1);
   }
   assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
   results.push({mode,path:scenario.path,documents:1,status:'passed',scriptRequests:counts,realNetworkRequests:0});
   console.log(JSON.stringify(results.at(-1)));await context.close();continue;
  }
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await expect.poll(()=>counts.ads).toBe(1);
  await expect(page.locator('#quizeey-adsense')).toHaveAttribute('data-overlays','collapsed-bottom');
  if(mode==='filled'){
   await page.waitForFunction(()=>window.__adInitializations===1);
   const bounds=await page.evaluate(()=>({ad:document.querySelector('.ad-placement').getBoundingClientRect().top,buttons:document.querySelector('.practice-controls').getBoundingClientRect().bottom,overflow:document.documentElement.scrollWidth>innerWidth}));
   assert.ok(bounds.ad-bounds.buttons>=48);assert.equal(bounds.overflow,false);
   await page.setViewportSize({width:1600,height:1000});
   const wide=await page.evaluate(()=>({ad:document.querySelector('.ad-placement').getBoundingClientRect().toJSON(),question:document.querySelector('.question-card').getBoundingClientRect().toJSON(),overflow:document.documentElement.scrollWidth>innerWidth}));
   assert.ok(wide.ad.left-wide.question.right>=48);assert.ok(wide.ad.right<=1600);assert.equal(wide.overflow,false);
   await page.setViewportSize({width:320,height:844});
  }else await expect(page.locator('.ad-placement')).toHaveCount(0);
  await page.keyboard.press('1');
  await expect(page.locator('input[value="910000001"]')).toBeChecked();
  await page.locator('input[value="910000002"]').check();
  const milestones=()=>page.evaluate(()=>window.dataLayer.map(args=>Array.from(args)).filter(args=>args[0]==='event'&&args[1].startsWith('practice_first_')).map(args=>args[1]));
  assert.deepEqual(await milestones(),['practice_first_choice']);
  await page.getByRole('button',{name:'정답 확인',exact:true}).click();
  await expect(page.getByText('정답입니다.',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'다음',exact:true}).click();
  await expect(page.getByText('복수 선택',{exact:true})).toBeVisible();
  assert.equal(counts.ads,1);assert.equal(counts.ga,1);
  const events=await page.evaluate(()=>window.dataLayer.map(args=>Array.from(args)).filter(args=>args[0]==='event').map(args=>({name:args[1],payload:args[2]})));
  assert.equal(events.filter(event=>event.name==='page_view').length,1);
  assert.equal(events.filter(event=>event.name==='answer_submit').length,1);
  assert.equal(events.filter(event=>event.name==='practice_start').length,1);
  assert.deepEqual(await milestones(),['practice_first_choice','practice_first_submit']);
  for(const event of events.filter(event=>event.name.startsWith('practice_first_'))){
   assert.equal(event.payload.practice_mode,'standard');
   assert.deepEqual(Object.keys(event.payload).sort(),['ad_policy','locale','page_location','practice_mode','send_to','test_id']);
  }
  assert.ok(events.some(event=>event.name==='question_start'));
  assert.ok(events.every(event=>!JSON.stringify(event.payload).includes('Synthetic <CTRL>')));
  assert.ok(events.every(event=>event.payload.ad_policy==='balanced_v2'));
  // Reaching results with an unanswered question is not completion.
  await page.getByRole('button',{name:'건너뛰기',exact:true}).click();
  const eventCount=name=>page.evaluate(name=>window.dataLayer.map(args=>Array.from(args)).filter(args=>args[0]==='event'&&args[1]===name).length,name);
  await expect.poll(()=>eventCount('practice_result')).toBe(1);
  assert.equal(await eventCount('practice_complete'),0);
  await page.getByRole('button',{name:'다시 풀기',exact:true}).click();
  await page.locator('input[value="910000002"]').check();
  await page.getByRole('button',{name:'정답 확인',exact:true}).click();
  await page.getByRole('button',{name:'다음',exact:true}).click();
  await page.locator('input[value="910000004"]').check();
  await page.locator('input[value="910000005"]').check();
  await page.getByRole('button',{name:'정답 확인',exact:true}).click();
  await page.getByRole('button',{name:'다음',exact:true}).click();
  await expect.poll(()=>eventCount('practice_complete')).toBe(1);
  assert.equal(await eventCount('practice_start'),2);
  assert.deepEqual(await milestones(),['practice_first_choice','practice_first_submit','practice_first_choice','practice_first_submit']);
  const completed=await page.evaluate(()=>window.dataLayer.map(args=>Array.from(args)).find(args=>args[1]==='practice_complete')[2]);
  assert.equal(completed.answered_count,2);assert.equal(completed.question_count,2);assert.equal(completed.practice_mode,'standard');
  assert.equal(counts.ads,1,'Restarting practice never refreshes an ad');
  await page.evaluate(()=>{window.__testUs=3;window.__signal();});
  await expect(page.locator('.ad-placement')).toHaveCount(0);
  await page.evaluate(()=>{window.__testUs=1;window.__signal();window.scrollTo(0,document.body.scrollHeight);});
  await expect(page.locator('.ad-placement')).toHaveCount(0);
  assert.equal(counts.ads,1,'Regranting consent must not refresh a placement');
  if(mode==='filled'){
   await page.reload();
   await page.getByRole('button',{name:'이어서 풀기',exact:true}).click();
   await page.waitForFunction(()=>typeof window.__signal==='function');
   await page.evaluate(()=>{window.__testUs=1;window.__testConsent={adStoragePurposeConsentStatus:1,adUserDataPurposeConsentStatus:1,adPersonalizationPurposeConsentStatus:1,analyticsStoragePurposeConsentStatus:1};window.__signal();});
   await page.waitForFunction(()=>window.__testGaLoaded===true);
   await expect.poll(()=>eventCount('practice_result')).toBe(1);
   assert.equal(await eventCount('practice_start'),0,'Restored results are not a new practice start');
   assert.deepEqual(await milestones(),[],'Restoring saved results is not a new answer');
   assert.equal(await eventCount('practice_complete'),0,'Restored results are not a new completion');
  }
  assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  results.push({mode,path:scenario.path,documents:mode==='filled'?2:1,status:'passed',scriptRequests:counts,realNetworkRequests:0});
  console.log(JSON.stringify(results.at(-1)));
  await context.close();
 }
 fs.writeFileSync(path.join(root,'docs/modernization/monetization-browser-evidence.json'),JSON.stringify({checkedAt:new Date().toISOString(),scope:'Actual React components in isolated synthetic harness; mock CMP, GA4 and AdSense only. Does not certify account configuration or live ad delivery.',results},null,2)+'\n');
 console.log(JSON.stringify(results));
}finally{await browser.close();}
