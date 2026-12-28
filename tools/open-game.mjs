// Every fair game starts from Đại hội. Shared by the smoke scripts.
export async function openGame(page,id){
 if(await page.locator('.panel[open] [data-act=close]').count())await page.locator('.panel[open] [data-act=close]').first().click();
 if(!await page.locator('.ft[open]').count())await page.locator('[data-act=fest]').first().click();
 await page.locator('.ft[open]').waitFor();
 const card=page.locator('[data-ft=play-'+id+']').last();
 if(!await card.count())await page.locator({market:'[data-ft=tab-en]',prints:'[data-ft=tab-vi]'}[id]||'[data-ft=tab-math]').click();
 if(await card.count())return card.click();
 // Games open one by one with stars. A smoke script may walk straight in.
 await page.keyboard.press('Escape');await page.locator('.ft[open]').waitFor({state:'detached'});
 await page.evaluate(id=>{const b=document.createElement('button');b.dataset.act='play-fest';b.dataset.value=id;document.querySelector('#app').append(b);b.click();b.remove();},id);
}

// Stars won in a game are noted for the exams, and may finish a task of the story, which
// pays its own small gift. Goods, houses and lessons must not move.
export const village=raw=>{const {supplies,worlds,progress,counts,awards}=JSON.parse(raw);return {supplies,worlds,progress,counts,awards};};
