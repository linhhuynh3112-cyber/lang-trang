export const initial=(q,round=0)=>({round,phase:'place',center:q.tower===0?-1:0,zero:null,digits:'',beam:90});
export const reverse=z=>z==='left'?'right':'left';
export const fromRight=(zero,a)=>zero==='left'?180-a:a;
export const clamp=n=>Math.min(180,Math.max(0,Math.round(n/10)*10));
export function recover(raw,get){
 try{
  const s=JSON.parse(raw);
  const {phase,center,zero,round,digits,beam}=s;
  if(Number.isInteger(round)&&round>=0&&round<8&&['place','read','aim','home'].includes(phase)
   &&[-1,0,1].includes(center)&&[null,'left','right'].includes(zero)
   &&typeof digits==='string'&&/^\d{0,3}$/.test(digits)&&clamp(beam)===beam){
   const q=get(round);
   if(phase==='place'&&!digits)return s;
   if(center===q.tower&&zero===q.origin){
    if(phase==='read')return s;
    if(+digits===q.measure&&(phase==='aim'||fromRight(reverse(zero),beam)===q.aim))return s;
   }
  }
 }catch{/* Bản nháp thiếu hoặc hỏng. */}
 return initial(get(0));
}
export function move(q,s,k){
 const step=s.phase;
 if(step==='place'){
  if(k==='west'||k==='east')s.center=Math.max(-1,Math.min(1,s.center+(k==='west'?-1:1)));
  if(k==='left'||k==='right')s.zero=k;
  if(k!=='fit')return '';
  if(s.center!==q.tower)return 'Tâm lệch. Dịch vòng tròn '+(s.center<q.tower?'sang phải':'sang trái')+' tới ngọn đèn.';
  if(s.zero!==q.origin)return 'Tâm đã đúng. Đặt 0° về phía cầu gỗ có cờ.';
  s.phase='read';
 }else if(step==='read'){
  if(k==='erase')s.digits=s.digits.slice(0,-1);
  if(/^\d$/.test(k)){
   if(s.digits.length===3)return 'Gỡ một số trước khi nhập lại.';
   s.digits+=k;
  }
  if(k!=='test')return '';
  if(!s.digits)return 'Nhập số đo theo độ.';
  const n=+s.digits;
  if(n!==q.measure){
   if(n===180-q.measure)return 'Em đọc ngược phía. Bắt đầu từ 0° bên cầu.';
   return (n<q.measure?'Còn nhỏ. ':'Quá lớn. ')+'Mỗi khoảng giữa hai vạch dài là 10°.';
  }
  s.phase='aim';
 }else if(step==='aim'){
  if(k==='ccw'||k==='cw')s.beam=clamp(s.beam+(k==='ccw'?10:-10));
  if(k!=='shine')return '';
  const n=fromRight(reverse(q.origin),s.beam);
  if(n!==q.aim)return n<q.aim?'Góc còn nhỏ. Xoay tia xa cầu hơn.':'Góc quá lớn. Xoay tia về gần cầu.';
  s.phase='home';
 }
 return '';
}
