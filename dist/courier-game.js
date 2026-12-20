import {trip} from './courier-grade4.js';
export const start=(round=0)=>({round,back:false,sent:[],box:0,digits:['',''],fixed:[false,false],active:0});
export const returning=s=>s.sent.length===3;
export const won=s=>s.fixed.every(Boolean);
export function deliver(q,s,door){
 if(returning(s)||door!==q.stops[s.box])return false;
 s.sent.push(s.box);
 s.box=[0,1,2].find(i=>!s.sent.includes(i))??0;
 return true;
}
export function verify(q,s){
 if(!s.back||won(s))return;
 s.fixed=s.digits.map((v,i)=>v===String(q.home[q.missing[i]]));
 s.active=s.fixed[0]?1:0;
}
export function restore(id,raw){
 try{
  const s=JSON.parse(raw);
  if(!Number.isInteger(s.round)||s.round<0||s.round>=8||!Array.isArray(s.sent)||
   new Set(s.sent).size!==s.sent.length||!s.sent.every(i=>[0,1,2].includes(i))||
   ![0,1,2].includes(s.box)||(!returning(s)&&s.sent.includes(s.box))||
   ![0,1].includes(s.active)||!Array.isArray(s.digits)||s.digits.length!==2||
   !s.digits.every(v=>typeof v==='string'&&/^\d{0,3}$/.test(v))||
   !Array.isArray(s.fixed)||s.fixed.length!==2)return start();
  const q=trip(id,s.round);
  if(typeof s.back!=='boolean'||(s.back&&!returning(s))||(!s.back&&s.digits.some(Boolean)))return start();
  if(s.fixed.some((b,i)=>typeof b!=='boolean'||(b&&s.digits[i]!==String(q.home[q.missing[i]])))||
   (!won(s)&&s.fixed[s.active]))return start();
  return s;
 }catch{return start();}
}
const parity=n=>n%2?'lẻ':'chẵn';
export function explain(row,door,n){
 const correct=row[door];
 if(n%2!==correct%2)return n+' tận cùng là '+n%10+', số '+parity(n)+'. Đây là dãy '+parity(correct)+'.';
 const left=door<4?0:4,delta=row[left+1]-row[left];
 return 'Từ '+row[left]+', mỗi nhà '+(delta>0?'tăng':'giảm')+' 2. Đếm '+(door-left)+' bước đến cửa này.';
}
