// Toán 4 Kết nối tri thức tập một, Bài 3 tr.12. Phố và đơn hàng tự soạn.
export const unit={grade:4,subject:'math',lesson:3,skills:['chẵn lẻ','dãy cách hai']};
export const streets=[
 ['Phố Cốm','Bà gói cốm cho buổi chợ sớm.','Bánh cốm'],
 ['Ngõ Trà','Cô ướp trà sen mời khách xa.','Trà sen'],
 ['Bến Đò','Bác nấu cơm cho đội chèo.','Cơm nắm'],
 ['Phố Hội','Mầm bày cỗ cho đêm rằm.','Bánh dẻo']
];
const bases=[20,46,72,104,36,88,132,60];
export function trip(id,round){
 const place=id%4,lotus=id>=4,k=(place+round*3+Number(lotus)*2)%8;
 const base=bases[k];
 const flipped=(k+Number(lotus))%2===1;
 const street=(start,reverse)=>Array.from({length:8},(_,i)=>{
  const j=reverse?7-i:i;
  return start+2*(j%4)+Math.floor(j/4);
 });
 const out=street(base,flipped),home=street(base+8,!flipped);
 const order=[1,6,2,5];
 const stops=order.map((_,i)=>order[(i+k+Number(lotus))%4]).slice(0,3);
 const missing=k%2?[1,6]:[2,5];
 return {place,lotus,out,home,stops,missing,
  cargo:lotus?['Sen','Gạo','Sen']:['Gạo','Sen','Gạo']};
}
