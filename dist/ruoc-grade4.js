// Tình huống tự soạn theo Toán 4 KNTT tập một, Bài 4, bài tập 3 trang 16.
export const unit={grade:4,subject:'math',lesson:4,volume:1,page:16,
 skills:['hiệu hai mốc','giá trị biểu thức hai chữ','độ dài đường gấp khúc']};
// Cổng, hai đèn, trống, ao, nhịp giữa và mốc đầu của hai dây đo.
const nights=[
 [[15,0,4,19,[7,12],4,2,7],[4,14,10,0,[2,7],6,6,3]],
 [[0,2,19,15,[6,8],5,5,3],[19,3,15,0,[7,11],6,4,8]],
 [[15,1,13,19,[7,11],4,3,8],[4,18,6,15,[8,12],4,7,1]],
 [[0,10,14,4,[6,8],6,8,2],[0,15,13,4,[7,11],4,6,5]]
];
export function night(id,variant){
 const [start,a,b,goal,pond,beat,m,n]=nights[id][variant];
 return {start,a,b,goal,pond,beat,m,n};
}
