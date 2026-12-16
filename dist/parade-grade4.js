// Toán 4 · tập một, bài 25. Lấy phần hơn ra trước, rồi chia đôi phần còn lại.
export const unit={grade:4,subject:'math',skill:'m-sum-diff',lesson:25};
const orders=[
 ['Mực đón đàn vịt về hồ.','Vịt con tìm mẹ bên kia.','Cả đàn bơi theo ánh đèn về ổ.'],
 ['Mầm đón bạn tan học.','Các bạn đổi thuyền về xóm.','Nhờ dải đèn, bạn nào cũng tìm được thuyền.'],
 ['Mây chở cơm đến nhà bè.','Bà nhờ soi lối qua cầu.','Bà đón mâm cơm nóng bên cầu.'],
 ['Vừng dẫn đoàn rước trăng.','Đội trống sang thuyền bên.','Cả đoàn nổi trống đón trăng lên.'],
 ['Mực tìm sen nở trong đêm.','Một nụ sen mới hé bên bờ.','Hai thuyền cùng soi những cánh sen đầu mùa.'],
 ['Mầm gửi sách đến lớp xa.','Cô giáo nhờ soi bến sách.','Cả lớp mở sách đọc dưới đèn.'],
 ['Mây đưa bà đi xem hội.','Bà muốn ngắm bóng đèn dưới nước.','Hai bà cháu đếm những vệt sáng trên sông.'],
 ['Vừng dẫn đường về làng.','Đoàn múa lân đổi thuyền.','Đèn về tới cổng, tiếng trống vang cả làng.']
];
export function request(id,round){
 const pair=4+(id*3+round*5)%6;
 const gap=2+(id+round)%4,first=(id+round)%2;
 const last=id<4?1-first:first;
 // Lượt về giữ bên lớn nhưng thay đổi hiệu. Giữ chẵn lẻ để không có nửa đèn.
 const end=id<4?gap%2+2:gap>3?gap-2:gap+2+2*((Math.floor(id/2)+round)%2);
 return {story:orders[id],total:pair*2+gap,gap,first,last,end};
}
export const boats=['Sen','Sao'];
export const initial=round=>({round,step:0,side:null,pairs:0,to:null,amount:0});
export function lights(q,s){
 const start=[0,1].map(i=>s.pairs+(s.side===i?q.gap:0));
 if(!s.step||s.to===null||!s.amount)return start;
 if(s.amount>start[1-s.to])return start;
 return start.map((n,i)=>n+(i===s.to?s.amount:-s.amount));
}
export function feedback(q,s){
 if(!s.step){
  if(s.side===null)return 'Chọn thuyền nhận phần hơn.';
  if(s.side!==q.first)return 'Phần hơn đang ở thuyền '+boats[s.side]+'. Đổi thuyền, giữ số đôi.';
  const diff=q.total-q.gap-s.pairs*2;
  if(diff)return (diff>0?'Thiếu ':'Thừa ')+Math.abs(diff)+' đèn. Mỗi đôi thêm một đèn cho mỗi thuyền.';
 }else{
  if(s.to===null||!s.amount)return 'Chọn thuyền nhận và số đèn cần chuyển.';
  if(s.amount>lights(q,{...s,step:0})[1-s.to])return 'Thuyền gửi không đủ đèn. Xem lại hướng hoặc số đèn.';
  const n=lights(q,s),d=n[q.last]-n[1-q.last];
  if(d!==q.end){
   const initialGap=q.first===q.last?q.gap:-q.gap;
   if((q.end>initialGap)!==(s.to===q.last))return 'Chuyển ngược hướng rồi. Đổi thuyền nhận, giữ số đèn.';
   const more=(d<q.end)===(s.to===q.last);
   return boats[1-s.to]+' bớt 1, '+boats[s.to]+' thêm 1 mỗi lần. Thử chuyển '+(more?'nhiều':'ít')+' hơn.';
  }
 }
 return '';
}
export function restore(id,raw){
 try{
  const {round,step,side,pairs,to,amount}=JSON.parse(raw);
  const s={round,step,side,pairs,to,amount};
  const within=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n;
  if(!within(round,9999)||!within(step,2)||!within(pairs,10)||!within(amount,6)
    ||![side,to].every(x=>[null,0,1].includes(x)))return initial(0);
  const q=request(id,round);
  if(!step&&(to!==null||amount))return initial(0);
  if(step&&feedback(q,{...s,step:0}))return initial(0);
  if(step===2&&feedback(q,s))return initial(0);
  return s;
 }catch{return initial(0);}
}
