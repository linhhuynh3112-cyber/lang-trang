import {task} from './rescue-grade4.js';
export const reading=(a,flip)=>flip?180-a:a;
export const fresh=(round=0)=>({round,phase:0,rays:[45,45],digits:['',''],active:0});
export const correct=(q,s,i)=>s.digits[i]!==''&&+s.digits[i]===reading(q.drift[i],q.after[i]);
export function restore(id,raw){
 try{
  const s=JSON.parse(raw);
  const valid=(a,f)=>Array.isArray(a)&&a.length===2&&a.every(f);
  if(![0,1,2,3].includes(s.round)||![0,1,2].includes(s.phase)||![0,1].includes(s.active)
    ||!valid(s.rays,v=>[15,30,45,60,75].includes(v))
    ||!valid(s.digits,v=>typeof v==='string'&&/^\d{0,3}$/.test(v)))return fresh();
  const q=task(id,s.round);
  if(!s.phase)return s.digits.every(d=>!d)?s:fresh();
  if(s.rays.every((v,i)=>q.pair[i]===v)&&(s.phase===1||[0,1].every(i=>correct(q,s,i))))return s;
 }catch{/* Ignore incomplete drafts. */}
 return fresh();
}
export function act(q,s,k){
 if(s.phase===0){
  if(/^[01][+-]$/.test(k)){
   const i=+k[0];
   s.rays[i]=Math.max(15,Math.min(75,s.rays[i]+(k[1]==='+'?15:-15)));
  }
  if(k!=='find')return '';
  const [a,b]=s.rays.map((v,i)=>v===q.pair[i]);
  if(!a&&!b)return 'Chưa khớp cả hai tin. Đọc từ vạch 0° có cờ ở mỗi tháp.';
  if(!a||!b)return 'Giữ tia '+(a?'A':'B')+'. Hai phao cùng nằm trên tia đó. Sửa tia '+(a?'B':'A')+'.';
  s.phase=1;
 }else if(s.phase===1){
  if(k==='A'||k==='B')s.active=Number(k==='B');
  const i=s.active;
  if(k==='erase')s.digits[i]=s.digits[i].slice(0,-1);
  if(/^\d$/.test(k)&&s.digits[i].length<3)s.digits[i]+=k;
  if(k!=='send')return '';
  for(const j of [0,1])if(!correct(q,s,j)){
   s.active=j;
   const n=+s.digits[j],a=reading(q.drift[j],q.after[j]);
   return 'Tháp '+(j?'B':'A')+' · '+(!s.digits[j]?'Nhập góc từ cờ đến tia.':
    n===180-a?'Đọc ngược rồi. Tìm cờ 0° mới.':
    'Đếm từ cờ 0° tới tia liền. Mỗi khoảng là 15°.');
  }
  s.phase=2;
 }
 return '';
}
