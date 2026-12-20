// Toán 4 Kết nối tri thức với cuộc sống. Các hành trình do trò chơi tự soạn.
export const topic={grade:4,subject:'math',unit:19,pages:[66,67],skills:['m-unit','m-add']};
export const lands=['Đầm sen','Ruộng bậc thang','Vịnh ngọc','Phố đèn'];
export const gifts=['Sen hồng','Lúa vàng','Ngọc biển','Đèn gấm'];
// Trống, trăng, gió ngược chặng cuối (giây), ba nhánh từng chặng từ trên xuống.
const trips=[
 [[75,120,15,[25,35,45],[40,50,30],[45,30,55]],
  [90,150,10,[60,35,50],[40,55,30],[50,70,60]]],
 [[95,150,10,[45,60,35],[60,35,50],[65,55,45]],
  [105,165,20,[55,40,70],[65,35,50],[60,40,75]]],
 [[110,180,20,[65,40,55],[55,45,70],[50,85,70]],
  [85,140,15,[30,60,40],[45,55,25],[70,40,55]]],
 [[125,200,25,[75,65,55],[60,70,50],[75,95,50]],
  [135,210,15,[70,85,60],[50,75,65],[60,75,90]]]
];
export function flight(id,round){
 const [drum,moon,wind,...legs]=trips[id][round];
 return {drum,moon,wind,legs};
}
