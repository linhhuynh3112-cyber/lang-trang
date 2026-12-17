// Stock is [hundreds, tens, ones]. Ship only full strings and single lamps.
export const count=([h,t,u])=>100*h+10*t+u;
export const start=({a,b})=>[0,Math.floor(a/10)+Math.floor(b/10),a%10+b%10,0,0];
export const sent=p=>p[3]*10+p[4];
export const packed=p=>p[1]<10&&p[2]<10;
const moves={
 tie:[0,1,-10,0,0],box:[1,-10,0,0,0],open:[-1,10,0,0,0],split:[0,-1,10,0,0],
 tens:[0,-1,0,1,0],units:[0,0,-1,0,1],backT:[0,1,0,-1,0],backU:[0,0,1,0,-1]
};
const blocked={
 tie:'Cần đủ 10 đèn lẻ mới bó được một dây.',
 box:'Cần đủ 10 dây mới đóng được một hòm.',
 open:'Không có hòm nào để mở.',
 split:'Hết dây. Thử mở hòm để lấy thêm dây.',
 tens:'Hết dây. Mở hòm hoặc bó 10 đèn lẻ.',
 units:'Hết đèn lẻ. Tháo một dây để lấy 10 đèn.',
 backT:'Chưa xếp dây nào lên xe.',backU:'Chưa xếp đèn lẻ nào lên xe.'
};
// A short delivery can still have too many loose lamps. Compare columns separately.
export function deliveryHint(p,need){
 const diff=sent(p)-need;
 if(!diff)return 'Xe đã đủ đèn. Em chọn Giao xe nhé.';
 const tens=p[3]-Math.floor(need/10),units=p[4]-need%10;
 const total='Xe '+(diff>0?'thừa ':'thiếu ')+Math.abs(diff)+' đèn. ';
 if(units>0&&p[2]===19)return total+'Bó 10 đèn trong kho để có chỗ trả lẻ.';
 if(!tens)return total+'Giữ dây, '+(units>0?'trả bớt':'thêm')+' đèn lẻ.';
 if(!units)return total+'Giữ đèn lẻ, '+(tens>0?'trả bớt':'thêm')+' dây.';
 return total+(tens>0?'Thừa':'Thiếu')+' dây, '+(units>0?'thừa':'thiếu')+' đèn lẻ.';
}
export function move(p,k,need){
 const next=p.map((n,i)=>n+moves[k][i]);
 if(next[4]>9){
  return need===undefined?'Xe chỉ chở 9 đèn lẻ.':'Tối đa 9 đèn lẻ. '+deliveryHint(p,need);
 }
 if(next.some(n=>n<0)){
  if(need!==undefined){
   if(k==='units'&&p[4]>=need%10)return deliveryHint(p,need);
   if(k==='tens'&&p[3]>=Math.floor(need/10))return deliveryHint(p,need);
  }
  return blocked[k];
 }
 if(next[2]>19)return 'Khay chỉ đủ chỗ cho 19 đèn. Bó 10 đèn trước nhé.';
 return next;
}
export function restore(q,raw){
 const initial={step:0,p:start(q),last:null};
 try{
  const s=JSON.parse(raw);
  const valid=p=>Array.isArray(p)&&p.length===5&&p.every(n=>Number.isInteger(n)&&n>=0)&&
   p[2]<=19&&p[4]<=9&&count(p)+sent(p)===q.a+q.b&&
   (s.step!==0||sent(p)===0)&&(s.step<2||sent(p)===q.need);
  if([0,1,2,3].includes(s.step)&&valid(s.p)&&
   (s.last===null||(s.step<2&&valid(s.last))))return s;
 }catch{/* Ignore an unreadable draft, not other streets. */}
 return initial;
}

// Cycle the correct value through all three ranks. Keep the same options
// after a retry or reload, even if the child has unpacked the stock differently.
export function options(q,step,round){
 const answer=q.a+q.b-(step?q.need:0);
 const rank=(1+(step?1:-1)*(q.index%3)+3)%3;
 const choices=[0,1,2].filter(i=>i!==rank).map(i=>answer+10*(i-rank));
 if((q.index+round)%2)choices.reverse();
 choices.splice((q.index+step+round)%3,0,answer);
 return choices;
}
