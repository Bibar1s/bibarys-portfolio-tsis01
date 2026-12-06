/* Optional local WCAG automation. Human/screen-reader review remains required. */
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});
  const page=await browser.newPage({reducedMotion:'reduce'});
  const records=[];
  for(const width of [375,1440])for(const language of ['en','kk','ru']){
    await page.setViewportSize({width,height:1000});
    await page.goto('http://127.0.0.1:4173');
    await page.click(`[data-lang="${language}"]`);
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    const result=await page.evaluate(async()=>await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
    records.push({language,width,violations:result.violations,passes:result.passes.map(x=>x.id),incomplete:result.incomplete});
  }
  const summary={date:new Date().toISOString(),browser:await browser.version(),axeVersion:require('axe-core/package.json').version,scope:'Local automated WCAG 2.1 A/AA rules; not a conformance certificate or human usability test.',records};
  const output=path.resolve(__dirname,'../evidence/accessibility-results.json');
  fs.writeFileSync(output,JSON.stringify(summary,null,2));
  console.log(JSON.stringify(records.map(x=>({language:x.language,width:x.width,violations:x.violations.map(v=>v.id),manualReviewItems:x.incomplete.length})),null,2));
  await browser.close();
  if(records.some(x=>x.violations.length))process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1});
