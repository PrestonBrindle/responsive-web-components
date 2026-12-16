import {test,expect} from '@playwright/test';
const url=process.env.DEMO_URL||'http://127.0.0.1:8000/';
test('density, actions and keyboard tab selection',async ({page})=>{
 await page.goto(url);
 await page.getByLabel('Spacing density').selectOption('.8rem');
 await expect(page.locator('#density-status')).toHaveText('Compact layout');
 await page.getByRole('button',{name:'Run action'}).click();
 await expect(page.locator('#action-status')).toHaveText('Action executed 1 time(s)');
 await page.getByRole('button',{name:'Reset'}).click();
 await expect(page.locator('#action-status')).toHaveText('Ready');
 await page.getByRole('tab',{name:'Layout'}).focus();
 await page.keyboard.press('ArrowRight');
 await expect(page.getByRole('tab',{name:'Style'})).toBeFocused();
 await expect(page.getByRole('tabpanel',{name:'Style'})).toBeVisible();
});
test('mobile viewport has no document overflow or page errors',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:320,height:800});await page.goto(url);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});
