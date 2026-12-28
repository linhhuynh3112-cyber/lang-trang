// One unfinished exam or care job per kind, kept on this device. It holds the
// steps themselves, so practising in between cannot change a paper half done.
import {preferences} from './preferences.js';
const KEY='lang-bai-do-v1',memory=new Map();
const group=key=>key.startsWith('cham|')?key.split('|').slice(0,3).join('|'):'thi';
function all(store){
 let o;try{o=JSON.parse(memory.get(store)??store.getItem(KEY));}catch{}
 return o&&typeof o==='object'&&!Array.isArray(o)?o:{};
}
function write(o,store){
 const raw=JSON.stringify(o);store.setItem(KEY,raw);
 if(store.getItem(KEY)===raw)memory.delete(store);else memory.set(store,raw);
}
const good=t=>!!t&&(Array.isArray(t.result)&&t.result.length===2&&t.result.every(n=>Number.isSafeInteger(n)&&n>=0)&&t.result[1]>0&&t.result[0]<=t.result[1]||
 Array.isArray(t.steps)&&t.steps.length>0&&!!t.draft);
export function keptTurn(key,store=preferences){
 const t=all(store)[group(key)];
 return t?.key===key&&good(t)?t:null;
}
export function keepTurn(key,turn,store=preferences){write({...all(store),[group(key)]:{key,...turn}},store);}
export function dropTurn(key,store=preferences){
 const o=all(store);if(o[group(key)]?.key!==key)return;
 delete o[group(key)];write(o,store);
}
