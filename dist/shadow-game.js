export const range=[[6,14],[5,11]];
export const start=(round=0)=>({round,sides:[9,7],stage:0,digits:''});
export const perimeter=([a,b])=>2*(a+b);
export const bar=(q,s)=>s.sides[q.lock]===q.bar?q.spare:q.bar;
export const answer=(q,s)=>q.cord/2-bar(q,s);
export function adjust(s,i,delta){
 const [min,max]=range[i];
 s.sides[i]=Math.max(min,Math.min(max,s.sides[i]+delta));
}
export function fit(q,s){
 const d=q.cord-perimeter(s.sides);
 if(!d)return '';
 return (d>0?'Dư ':'Thiếu ')+Math.abs(d)+' cm dây. '+(d>0?'Tăng':'Giảm')+' 1 cm một chiều sẽ đổi 2 cm dây.';
}
export function tryBar(q,s){
 if(!s.digits)return 'Nhập độ dài thanh còn lại.';
 const n=Number(s.digits),fixed=bar(q,s);
 if(n===answer(q,s))return '';
 if(n===q.cord-fixed)return 'Dây đi quanh cả bốn cạnh. Chia đôi rồi trừ thanh đã có.';
 if(n===q.cord/2)return 'Đây là tổng hai cạnh kề. Trừ đi '+fixed+' cm.';
 return (n>answer(q,s)?'Dài':'Ngắn')+' quá. Hai cạnh kề cộng lại bằng nửa chu vi.';
}
export function frame(q,s){
 const dims=s.sides.slice();
 if(s.stage){
  dims[q.lock]=bar(q,s);
  dims[1-q.lock]=s.stage===2?answer(q,s):null;
 }
 return dims;
}
export function restore(raw,getPlan){
 try{
  const s=JSON.parse(raw);
  if(![0,1,2,3].includes(s.round)||![0,1,2].includes(s.stage)||
   !Array.isArray(s.sides)||s.sides.length!==2||!s.sides.every((x,i)=>Number.isInteger(x)&&x>=range[i][0]&&x<=range[i][1])||
   typeof s.digits!=='string'||!/^([1-9]\d?)?$/.test(s.digits))return start();
  const q=getPlan(s.round);
  if((!s.stage&&s.digits)||(s.stage&&fit(q,s))||(s.stage===2&&tryBar(q,s)))return start();
  return s;
 }catch{return start();}
}
