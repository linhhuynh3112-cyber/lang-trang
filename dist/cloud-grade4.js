// Toán 4 Kết nối tri thức, tập 1, bài 17 tr.56 và bài 2 tr.9.
// Khối lượng hàng và sọt tính bằng kg. Hai đơn mỗi bản, tự soạn.
export const unit={grade:4,subject:'math',skills:['m-unit','m-add','m-subtract']};
export const markets=[
 ['Bản Đào','mận','Vy cần mận nấu si rô cho hội xuân.','Vy rót si rô mận mời cả bản.'],
 ['Đồi Chè','chè','Bà chờ chè tươi cho mẻ sao đầu mùa.','Bếp sao chè đỏ lửa, hương bay khắp đồi.'],
 ['Suối Vàng','ngô','Mầm xin ngô cho bữa quà sau buổi học.','Mầm và các bạn quây quanh bếp ngô nướng.'],
 ['Đỉnh Gió','gạo','Mây cần gạo nếp cho đêm hội xôi màu.','Mâm xôi ngũ sắc đã đến sân hội!']
];
// [net, tare, order in yến, number of extra parcels, available parcels in kg]
const rows=[
 [23,2,6,2,[20,12,17,30,7,15]],
 [32,4,8,2,[16,20,25,12,23,30]],
 [27,3,10,3,[30,15,18,20,25,10]],
 [41,2,10,3,[12,10,25,17,20,22]],
 [34,3,7,2,[14,16,24,10,12,20]],
 [19,2,9,3,[11,15,30,22,25,35]],
 [36,5,10,2,[24,20,40,22,12,30]],
 [28,4,10,3,[20,17,15,30,25,12]]
];
export function order(id,round){
 const [net,tare,tens,slots,bags]=rows[id+round*markets.length];
 return {net,tare,tens,slots,bags};
}
