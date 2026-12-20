// Toán 4 Kết nối tri thức tập một, Bài 4 tr.16. Các đơn đèn tự soạn.
export const unit={grade:4,subject:'math',lesson:4,skill:'Chu vi hình chữ nhật'};
export const orders=[
 ['Phố Cốm','Thỏ ngọc','Bà muốn thỏ ngắm trăng bên mâm cốm.','#ad2840'],
 ['Ngõ Trà','Cá chép','Cô nhờ cá đưa hương trà qua ngõ.','#087672'],
 ['Bến Đò','Cò trắng','Bác lái đò chờ cánh cò dẫn đường.','#2f529b'],
 ['Phố Hội','Trâu con','Mầm rủ trâu ra sân xem múa lân.','#88378a']
];
// Tổng hai cạnh kề, chiều sẽ được cố định và độ dài hai thanh dự phòng.
const plans=[
 [[17,0,11,9],[19,1,6,9],[21,0,10,13],[18,1,7,10]],
 [[18,1,6,8],[20,0,12,14],[17,1,5,7],[22,0,12,13]],
 [[19,0,13,11],[21,1,8,11],[18,0,10,12],[20,1,7,9]],
 [[20,1,8,10],[17,0,10,12],[22,1,9,11],[19,0,9,12]]
];
export function plan(id,round){
 const [half,lock,bar,spare]=plans[id][round];
 return {cord:2*half,lock,bar,spare};
}
