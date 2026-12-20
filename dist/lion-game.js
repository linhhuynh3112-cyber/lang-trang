export const moves=['Gật','Nhảy','Lắc'];
export const start=(round=0)=>({round,steps:[null,null,null],active:0,digits:'',stage:0});
export const sum=s=>s.steps.reduce((n,x)=>x===null?n:n+x+2,0);
export function hint(q,s){
 if(s.steps.includes(null))return 'Còn ô trống. Chọn thêm động tác nhé.';
 if(s.steps[q.slot]!==q.move)return 'Ô '+(q.slot+1)+' cần '+moves[q.move]+'. Chạm ô đó để đổi.';
 const d=q.beats-sum(s);
 return d?(d>0?'Thiếu ':'Thừa ')+Math.abs(d)+' nhịp. Đổi một ô khác ô '+(q.slot+1)+'.':'';
}
export function choose(s,x){
 s.steps[s.active]=x;
 const next=s.steps.indexOf(null);
 if(next>=0)s.active=next;
}
export const total=q=>q.beats*q.times+q.end;
export function explain(q,digits){
 if(!digits)return 'Nhập số nhịp cả buổi.';
 const n=Number(digits);
 if(n===total(q))return '';
 if(n===q.beats*q.times)return 'Đủ các lượt rồi. Còn '+q.end+' tiếng kết.';
 if(n===(q.beats+q.end)*q.times)return 'Chỉ đánh phần kết một lần sau tất cả các lượt.';
 return (n>total(q)?'Thừa. ':'Thiếu. ')+'Nhân số nhịp với số lượt rồi mới cộng kết.';
}
export function performanceSteps(s,q){
 const one=s.steps.flatMap((x,i)=>Array(x+2).fill(i));
 return Array(q.times).fill(one).flat().concat(Array(q.end).fill(3));
}
export function restore(raw,getScore){
 try{
  const s=JSON.parse(raw);
  if(![0,1,2,3].includes(s.round)||![0,1,2].includes(s.stage)||![0,1,2].includes(s.active)||
   !Array.isArray(s.steps)||s.steps.length!==3||!s.steps.every(x=>[null,0,1,2].includes(x))||
   typeof s.digits!=='string'||!/^([1-9]\d?)?$/.test(s.digits))return start();
  const q=getScore(s.round);
  if((!s.stage&&s.digits)||(s.stage&&hint(q,s))||(s.stage===2&&explain(q,s.digits)))return start();
  return s;
 }catch{return start();}
}
