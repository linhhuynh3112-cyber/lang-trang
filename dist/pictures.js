// Lessons name a picture with an emoji because it is easy to read in the source.
// Children see our own drawing of it, the same on every phone. See tools/pictures.mjs.
export const emoji=/(?:[\u{1F300}-\u{1FAFF}]|[\u2600\u2601\u260E\u2602\u2615\u2696\u26F0\u26EA\u2702\u2708\u270F\u2728\u2744\u2795\u2B50\u23F0]\uFE0F?)\uFE0F?(?:\u{1F3FB}|\u200D[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?)*/gu;
export const pictureId=e=>'h'+[...e].map(c=>c.codePointAt(0).toString(16)).filter(c=>c!=='fe0f').join('-');
export const picture=e=>`<svg class="hinh" viewBox="0 0 64 64" aria-hidden="true"><use href="./assets/hinh.svg#${pictureId(e)}"/></svg>`;
// Only words between tags change. Attributes and the lettering inside a drawing stay.
export const withPictures=html=>String(html).split(/(<text[\s\S]*?<\/text>|<[^>]*>)/).map((t,i)=>i%2?t:t.replace(emoji,picture)).join('');
// The map is a canvas, which cannot take a <use>. It gets a small image once it is ready.
const images=new Map();let sheet;
export function pictureImage(e,done){
 const id=pictureId(e);
 if(!images.has(id)){
  images.set(id,null);
  sheet??=fetch('./assets/hinh.svg').then(r=>r.text());
  sheet.then(t=>{
   const s=new RegExp('<symbol id="'+id+'" viewBox="([^"]+)"[^>]*>([\\s\\S]*?)</symbol>').exec(t);if(!s)return;
   const img=new Image();img.onload=()=>{images.set(id,img);done?.();};
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="${s[1]}">${s[2]}</svg>`);
  }).catch(()=>{sheet=null;images.delete(id);});
 }
 return images.get(id);
}
