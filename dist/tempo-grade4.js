// Toán 4 · Kết nối tri thức với cuộc sống · tập một. Dữ kiện tự soạn.
export const lesson={grade:4,subject:'math',unit:19,pages:[66,67],skills:['m-unit','m-add']};
export const acts=['Na đánh trống','Tí rước sao','Lan thả diều','Mầm múa quạt'];
export const shows=['Hội trống','Hội sao','Hội diều','Hội quạt'];
export const gifts=['Trống đồng','Sao vàng','Diều sáo','Quạt sen'];
// Mỗi hàng gồm thời lượng của hai vai và màn hoa đăng chen giữa, tính bằng giây.
const scores=[
 [[60,30,15],[45,70,10],[80,55,30]],
 [[65,50,20],[85,35,15],[90,65,25]],
 [[75,45,20],[55,80,25],[95,50,35]],
 [[85,65,30],[70,95,15],[105,75,40]]
];
export const rounds=scores[0].length;
export function program(id,round){
 const [a,b,extra]=scores[id][round];
 return {players:[id,(id+1+round)%4],lengths:[a,b],extra};
}
