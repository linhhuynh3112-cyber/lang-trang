import {preferences} from './preferences.js';
// Each station game keeps its own stars and one unfinished turn per stage.
const key=id=>'lang-tram-'+id+'-v1';
const whole=n=>Number.isSafeInteger(n)&&n>=0;
function read(id,store){
 let raw;try{raw=JSON.parse(store.getItem(key(id)));}catch{}
 const s={won:[],turns:{},draft:null,best:{},duel:{belt:0,turn:0}};
 if(!raw||typeof raw!=='object')return s;
 if(Array.isArray(raw.won))s.won=[...new Set(raw.won.filter(n=>whole(n)&&n<40))];
 for(const [k,n] of Object.entries(raw.turns||{}))if(/^\w{1,3}$/.test(k)&&whole(n))s.turns[k]=n;
 for(const [k,n] of Object.entries(raw.best||{}))if(/^\w{1,3}$/.test(k)&&whole(n)&&n<6)s.best[k]=n;
 const k=raw.duel;if(k&&whole(k.belt)&&k.belt<6&&whole(k.turn))s.duel={belt:k.belt,turn:k.turn};
 const d=raw.draft;
 if(d&&typeof d.stage==='string'&&whole(d.turn)&&whole(d.at)&&Array.isArray(d.first))s.draft=d;
 return s;
}
export const readStation=(id,store=preferences)=>read(id,store);
// Read again before writing: a second tab may have won something meanwhile.
export function change(id,edit,store=preferences){
 const s=read(id,store);edit(s);
 store.setItem(key(id),JSON.stringify(s));
 return s;
}
export const stationStars=(id,max,store=preferences)=>read(id,store).won.filter(n=>n<max).length;
