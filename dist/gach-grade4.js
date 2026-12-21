// Tình huống tự soạn. Mỗi ô vuông cạnh một mét.
export const unit={grade:4,subject:'math',lesson:18,volume:1,pages:[60,61,62],skills:['diện tích','đổi m² sang dm²']};
// Ngang, dọc, góc hồ (cột, hàng), kích thước hồ, gốc hai thước.
const plans=[
 [[4,3,1,1,2,1,2,5],[5,4,2,1,1,2,7,3]],
 [[5,4,1,1,2,2,6,2],[4,3,1,1,2,1,3,8]],
 [[4,4,1,1,2,2,3,7],[5,4,2,1,1,2,8,2]],
 [[5,4,2,1,1,2,7,4],[4,4,1,1,2,2,2,6]]
];
export function garden(id,variant){
 const [w,h,x,y,pw,ph,left,top]=plans[id][variant];
 const pond=pw*ph,area=w*h-pond;
 const dm=Boolean(variant)!==(id===3);
 return {w,h,x,y,pw,ph,left,top,pond,area,label:dm?'dm²':'m²',answer:area*(dm?100:1)};
}
