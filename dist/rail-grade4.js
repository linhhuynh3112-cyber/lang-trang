// Toán 4 Kết nối, tập một, B2 tr.11. Số liệu và tình huống tự soạn.
export const unit={grade:4,subject:'math',lesson:2,skill:'m-order'};
export const stations=[
 ['Bản Đào','Vy mời cả bản đến hội hoa.','Thiệp hồng đã tới từng nhà.'],
 ['Đồi Chè','Bà gửi ảnh mùa hái búp cho các bạn.','Bà treo ảnh dọc lối lên đồi.'],
 ['Suối Vàng','Mầm gửi thiệp hẹn bạn đi ngắm cá.','Các bạn mang thiệp ra suối gặp Mầm.'],
 ['Đỉnh Gió','Mây mời bạn lên núi thả diều.','Cả nhóm kéo diều lên đón gió.']
];
// Hai lựa chọn của mỗi ghi, số thư mỗi lượt và ghi phải tránh khi quay lại.
export const trips=[
 [[2,6],[3,4],[3,4],14,1],
 [[2,3],[4,5],[3,4],24,0],
 [[8,4],[2,4],[5,3],14,2],
 [[4,8],[4,2],[5,3],30,0],
 [[4,7],[5,3],[2,3],13,0],
 [[3,2],[5,4],[4,3],21,1],
 [[9,6],[3,5],[3,4],21,1],
 [[6,9],[3,5],[3,4],36,2]
].map(([a,b,c,target,gate],i)=>({
 tracks:[a,b,c],target,gate,grouped:i%2===1,station:Math.floor(i/2)
}));
