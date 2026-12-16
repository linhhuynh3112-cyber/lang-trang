// Toán 4 Kết nối tri thức, tập một. Các chuyến hàng tự soạn.
export const unit={grade:4,subject:'math',lessons:[{lesson:2,skills:['m-add','m-subtract']},{lesson:11,skills:['m-place']}]};
export const places=[
 ['Bến Hội','Mây cần đèn soi bến cho thuyền về.','Thuyền cuối đã cập bến sáng đèn.'],
 ['Ngõ Học','Vy đợi đèn để đọc sách cùng các em.','Vy mở sách, cả ngõ cùng nghe kể chuyện.'],
 ['Phố Gốm','Ông cần đèn bày gốm đêm rằm.','Dưới ánh đèn, men ngọc đã lên màu.'],
 ['Sân Đình','Mầm xin đèn cho đội múa lân.','Lân con ra sân trong tiếng trống hội.']
];
const loads=[[88,68,67],[39,24,15],[57,46,24],[48,37,36],
 [67,25,34],[79,46,47],[46,28,26],[58,53,32]];
export function order(id,round){
 const index=(id+round*3)%loads.length;
 const [a,b,need]=loads[index];
 return {a,b,need,index};
}
