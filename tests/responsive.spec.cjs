const { test, expect } = require('@playwright/test');
const sizes=[{width:320,height:720},{width:375,height:812},{width:390,height:844},{width:430,height:932},{width:768,height:1024},{width:1024,height:768},{width:1280,height:800},{width:1920,height:1080}];
for(const size of sizes){
 test('responsive '+size.width,async({page})=>{
  await page.setViewportSize(size);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:8080/',{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>document.fonts.ready);
  const layout=await page.evaluate(()=>{
   const viewport=document.documentElement.clientWidth;
   const cards=[...document.querySelectorAll('#achievements .investigation-card')];
   return {viewport,scroll:document.documentElement.scrollWidth,cards:cards.map(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width,client:e.clientWidth,scroll:e.scrollWidth};}),grid:getComputedStyle(document.querySelector('#achievements .investigation-grid')).gridTemplateColumns,clipped:[...document.querySelectorAll('.investigation-card h3,.investigation-card p,.project-card h3,.skill-card h3,.education-card h3,.site-header')].filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,40))};
  });
  expect(layout.scroll).toBeLessThanOrEqual(layout.viewport+1);
  expect(layout.clipped).toEqual([]);
  for(const c of layout.cards){expect(c.left).toBeGreaterThanOrEqual(-1);expect(c.right).toBeLessThanOrEqual(layout.viewport+1);expect(c.scroll).toBeLessThanOrEqual(c.client+2);if(size.width<=680)expect(c.width).toBeGreaterThan(size.width*.7);}
  await page.getByRole('button',{name:'02 / Email'}).click();
  await expect(page.locator('#signal-title')).toHaveText('Email security');
  const toggle=page.locator('.investigation-toggle').first();await toggle.click();await expect(toggle).toHaveAttribute('aria-expanded','true');
  await page.locator('.project-open').first().click();await expect(page.locator('#project-modal')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#project-modal')).toBeHidden();
  await page.locator('.recruiter-open').first().click();await expect(page.locator('.recruiter-panel')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('.recruiter-panel')).toBeHidden();
  expect(errors).toEqual([]);
 });
}
