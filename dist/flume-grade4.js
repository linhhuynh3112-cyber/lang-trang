// Toán 4 · Kết nối tập một, Bài 2. Các đoạn tính theo mét, từ trên xuống, trái sang phải.
export const hamlets=[
 ['Bản Mây','Mạ chờ cấy, sen chờ nở.'],
 ['Dốc Gió','Gió làm cạn nước trước ngày hội.'],
 ['Đồi Sim','Bà cần gạo và sen gói cốm.'],
 ['Thung Nắng','Đưa nước về trước đêm rằm.']
];
const bundles=[
 [[4,7, 3,6,9, 2,5,8,11, 4,6],1,3],
 [[6,3, 9,5,2, 8,4,7,3, 6,5],3,2],
 [[5,9, 2,7,10, 4,8,3,6, 7,4],2,0],
 [[8,4, 11,8,5, 9,6,7,3, 3,8],0,1]
];
export function lesson(id,round){
 const place=id%4;
 const [metres,rice,lotus]=bundles[(place+round)%bundles.length];
 return {place,metres,order:id<4?[rice,lotus]:[lotus,rice],first:Number(id>=4)};
}
