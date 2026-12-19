// Toán 4 Kết nối, tập một, bài 7–8. Tình huống và số liệu tự soạn.
export const unit={grade:4,subject:'math',skill:'m-angles',lessons:[7,8]};
export const ports=[
 ['Bến Sen','Mực tìm thuyền chở vịt con.','Đàn vịt đã về bên mẹ.'],
 ['Rạch Dừa','Mầm đón thuyền chở sách.','Các bạn có sách đọc dưới rặng dừa.'],
 ['Cồn Mây','Mây đón bác chài trước cơn mưa.','Cá tươi đã về kịp bữa cơm.'],
 ['Bến Trăng','Vừng tìm thuyền trống lạc đoàn.','Tiếng trống lại vang trên sông.']
];
const bearings=[[70,120],[130,80],[90,140],[40,110],[110,60],[60,150],[140,80],[50,100]];
export function mission(id,round){
 const [measure,aim]=bearings[(id+round*3)%bearings.length];
 const [port,story,end]=ports[id%4];
 return {measure,aim,port,story,end,origin:(id+round)%2?'left':'right',tower:[1,-1,0][(id+round)%3]};
}
