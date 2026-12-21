// Bài vận dụng tự soạn. Đơn vị của mọi thời lượng là giây.
export const topic={grade:4,subject:'math',unit:19,pages:[66,67],skills:['m-unit','m-add']};
export const ports=['Bến đa','Đầm súng','Vịnh đá','Phố lụa'];
export const emblems=['Cá chép','Bông súng','Sao biển','Quạt gấm'];
export const quests=['Mầm đợi hai thuyền mở hội.','Lan cần ánh đèn cho múa hoa.','Tí đợi đèn dẫn lối về vịnh.','Mầm nhờ em thắp sáng cầu lụa.'];
// Đèn, giờ trống, thời gian chèo Rồng và Sen, thay đổi thời gian chèo Rồng khi nước đổi.
const journeys=[
 [[10,15,20,25,30,35],95,40,15,-10],
 [[30,10,40,20,15,25],100,40,20,10],
 [[35,20,25,10,45,30],120,50,25,-15],
 [[15,40,20,35,25,45],130,45,35,-10],
 [[20,45,15,50,35,25],140,55,35,20],
 [[50,15,40,20,30,55],155,55,45,-15],
 [[25,60,30,45,20,40],165,60,50,10],
 [[60,35,25,30,55,45],185,60,60,-10],
];
export function journey(port,round){
 const [lights,goal,dragon,lotus,tide]=journeys[port*2+round];
 return {lights,goal,dragon,lotus,tide};
}
