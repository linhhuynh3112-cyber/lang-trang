// Stars and unfinished turns of the festival games live beside the village, one
// browser key per game. This module carries them inside an exported village file.
import {preferences} from './preferences.js';

const games=/^lang-(canh-lac-v1|canhen-v1|cau-tre-v1|chonoi-v1|cloud-v1|cong-nuoc-v1|cuu-ho-v1|cuu-hoi-1|dem-ruoc-v1|den-bien-v1|det-co-v1|dieu-v1|do-hen-v1|doi-thuyen-v1|dom-v1|gach-hoa-v1|hai-do-v1|hoa-tieu-v1|hoi-den-v1|keo-quan-v1|lan-v1|mang-tre-v1|nhac-hoi-v1|phoden-v1|print-v1|rail-v1|roinuoc-v1|ruoc-v1|ruong-v1|to-dom-v1|tram|tranh-ke-v1|xe-mua-v1)-[\w-]{1,60}$/;
const notebook=/^lang-trang:hl4:\d{1,16}:[\w.-]{1,24}:[\w-]{1,40}$/;
const single=['lang-dai-hoi-v1','lang-river-fish-best','lang-mo-het-tro-v1'];
const summary='lang-dai-hoi-v1',best='lang-river-fish-best';
export const isGameKey=k=>typeof k==='string'&&(single.includes(k)||games.test(k)||notebook.test(k));
const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
// Anything that is not one of our own short strings is dropped, never written.
export function cleanGames(raw){
 if(!plain(raw))return {};
 return Object.fromEntries(Object.entries(raw).filter(([k,v])=>isGameKey(k)&&typeof v==='string'&&v.length<=20000).slice(0,1500));
}
export function collectGames(storage){
 const out={};
 try{
  const store=storage??localStorage;
  for(let i=0;i<store.length;i++){const k=store.key(i);if(isGameKey(k))out[k]=store.getItem(k);}
 }catch{/* A blocked store holds no games. */}
 return cleanGames(out);
}
export function starsIn(games){
 let row;try{row=JSON.parse(games?.[summary]);}catch{}
 return plain(row)?Object.values(row).reduce((n,x)=>n+(Number.isSafeInteger(x)&&x>0&&x<100?x:0),0):0;
}
const parse=v=>{try{const o=JSON.parse(v);return plain(o)?o:null;}catch{return null;}};
// Stations list what was won, so both devices can be joined without losing any.
export function joinStation(mine,theirs){
 const a=parse(mine),b=parse(theirs);
 if(!a||!b)return a||!b?mine:theirs;
 const most=(x,y)=>{const out={...plain(x)?x:{}};for(const [k,n] of Object.entries(plain(y)?y:{}))out[k]=Math.max(Number(out[k])||0,Number(n)||0);return out;};
 const list=x=>Array.isArray(x)?x:[];
 return JSON.stringify({...a,won:[...new Set([...list(a.won),...list(b.won)])],turns:most(a.turns,b.turns),best:most(a.best,b.best),...(a.duel||b.duel?{duel:most(a.duel,b.duel)}:{})});
}
// The notebook keeps the page open here and a stamp earned on either device.
function joinPage(mine,theirs){
 const a=parse(mine),b=parse(theirs);
 return !a?theirs:JSON.stringify({...a,stamp:a.stamp===true||b?.stamp===true});
}
// Every star on this device stays. total() recounts all games from storage, so
// a turn from the file replaces a local one only when it brings one more star.
export function mergeGames(incoming,total,store=preferences){
 const missed=[];
 const put=(k,v)=>{store.setItem(k,v);if(store.getItem(k)!==v)missed.push(k);};
 for(const [k,v] of Object.entries(cleanGames(incoming))){
  const old=store.getItem(k);
  if(k===summary||old===v)continue;
  if(old===null)put(k,v);
  else if(k===best)put(k,String(Math.max(Number(old)||0,Number(v)||0)));
  else if(k.startsWith('lang-tram-'))put(k,joinStation(old,v));
  else if(notebook.test(k))put(k,joinPage(old,v));
  else{
   const before=total();put(k,v);
   if(total()<=before)put(k,old);
  }
 }
 return missed.length;
}
// Browsers may clear a site that nobody visits. Ask once a village exists.
export async function keepStorage(){
 try{
  if(!navigator.storage?.persist)return false;
  return await navigator.storage.persisted()||await navigator.storage.persist();
 }catch{return false;}
}
export async function storageKept(){
 try{return !!await navigator.storage?.persisted?.();}catch{return false;}
}
