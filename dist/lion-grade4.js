// Toán 4 Kết nối tri thức tập một, Bài 4. Các tiết mục tự soạn.
export const unit={grade:4,subject:'math',lesson:4,skill:'Tính giá trị biểu thức có một chữ'};
export const shows=[
 ['Phố Cốm','Bà mời lân đón trăng bên mâm cốm.','#e5322e'],
 ['Ngõ Trà','Cô chờ tiếng trống để rót trà sen.','#049987'],
 ['Bến Đò','Đội chèo muốn múa cùng sóng nước.','#326ed1'],
 ['Phố Hội','Mầm chờ lân mở cỗ đêm rằm.','#ac439d']
];
// số nhịp một điệu, ô có lời hẹn, động tác, số lượt, nhịp kết
const scores=[
 [[8,0,0,2,3],[9,1,1,3,2],[10,1,2,3,3],[8,2,1,3,4]],
 [[9,1,1,2,2],[8,1,0,3,1],[10,0,2,4,1],[9,0,0,4,3]],
 [[8,2,1,4,2],[10,2,2,2,1],[9,2,2,3,4],[8,1,1,5,3]],
 [[10,1,2,3,1],[9,0,2,2,4],[10,2,1,4,2],[9,2,0,5,1]]
];
export function score(id,round){
 const [beats,slot,move,times,end]=scores[id][round];
 return {beats,slot,move,times,end};
}
