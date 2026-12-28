import {preferences} from './preferences.js';
import {games,gameById,supplyOf,troupe} from './fest-list.js';

// Stars live with each game. This summary only lets the village draw its
// festival pole before the games themselves have loaded.
const KEY='lang-dai-hoi-v1';
const count=n=>Number.isSafeInteger(n)&&n>=0;
export function readStars(store=preferences){
 let raw;
 try{raw=JSON.parse(store.getItem(KEY));}catch{}
 const out={};
 for(const g of games)if(count(raw?.[g.id])&&raw[g.id])out[g.id]=Math.min(g.max,raw[g.id]);
 return out;
}
export function writeStars(stars,store=preferences){
 store.setItem(KEY,JSON.stringify(stars));
}
export const totalStars=stars=>games.reduce((n,g)=>n+(stars[g.id]||0),0);
export const visited=stars=>games.filter(g=>stars[g.id]);

// 4 for the first star, 8 more for all of them. Each step is paid once per
// village and recorded in the save, never in the browser summary. Science,
// technology, history and geography send crates to the shared storehouse.
const steps=[0,4,12],crates=[0,2,5];
export const tier=(g,stars)=>!stars?0:stars>=g.max?2:1;
export function giftsDue(state,stars){
 return games.map(g=>{
  const now=tier(g,stars[g.id]),paid=state.fest?.gifts?.[g.id]||0;
  return {id:g.id,subject:g.subject,to:now,amount:supplyOf[g.subject]?crates[now]-crates[paid]:steps[now]-steps[paid]};
 }).filter(x=>x.amount>0);
}
export function claimGifts(state,stars){
 const due=giftsDue(state,stars);
 if(!due.length)return 'Quà hội đã nhận đủ rồi.';
 const fest=state.fest??={},gifts=fest.gifts??={},sum={};
 for(const {id,subject,to,amount} of due){
  gifts[id]=to;sum[subject]=(sum[subject]||0)+amount;
 }
 for(const k in sum){
  const crate=supplyOf[k];
  if(crate)(state.supplies??={food:0,books:0,craft:0})[crate]+=sum[k];
  else state.wallet[k]+=sum[k];
 }
 return {gifts:sum,count:due.length};
}
export const nightPrize=15;
export function finishNight(state,night,lineup){
 if(!count(night)||night>3||!validLineup(lineup))return 'Chưa đọc được đoàn rước.';
 const fest=state.fest??={},nights=fest.nights??=[];
 fest.lineup=lineup.slice();
 if(nights.includes(night))return {gold:0};
 nights.push(night);nights.sort();
 state.wallet.math+=nightPrize;
 return {gold:nightPrize};
}
const validLineup=a=>Array.isArray(a)&&a.length>1&&a.length<5&&new Set(a).size===a.length&&a.every(id=>typeof id==='string'&&!!troupe(id));
export function validFest(f){
 if(f===undefined)return true;
 if(!f||typeof f!=='object'||Array.isArray(f))return false;
 if(f.gifts!==undefined&&(!f.gifts||typeof f.gifts!=='object'||Array.isArray(f.gifts)||
  !Object.entries(f.gifts).every(([id,n])=>Object.hasOwn(gameById,id)&&(n===1||n===2))))return false;
 if(f.nights!==undefined&&(!Array.isArray(f.nights)||new Set(f.nights).size!==f.nights.length||!f.nights.every(n=>count(n)&&n<4)))return false;
 return f.lineup===undefined||validLineup(f.lineup);
}
