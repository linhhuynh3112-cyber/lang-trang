// Every fair game starts from Đại hội. Shared by the smoke scripts.
export async function openGame(page,id){
 if(await page.locator('.panel[open] [data-act=close]').count())await page.locator('.panel[open] [data-act=close]').first().click();
 if(!await page.locator('.ft[open]').count())await page.locator('[data-act=fest]').first().click();
 await page.locator('.ft[open]').waitFor();
 const card=page.locator('[data-ft=play-'+id+']').last();
 if(!await card.count())await page.locator({market:'[data-ft=tab-en]',prints:'[data-ft=tab-vi]'}[id]||'[data-ft=tab-math]').click();
 await card.click();
}
