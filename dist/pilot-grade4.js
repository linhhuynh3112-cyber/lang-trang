// Toán 4 tập một, bài 8. Số khoảng trên vành đồng hồ chỉ dùng để dựng hình.
export const unit={grade:4,subject:'math',skill:'m-angles',lesson:8};
export const names=['nhọn','vuông','tù','bẹt'];
export const relations=['Nhỏ hơn góc vuông','Bằng góc vuông','Lớn hơn góc vuông, nhỏ hơn góc bẹt','Bằng hai góc vuông'];
export const journeys=[
 ['Mực dẫn đàn vịt về đầm sen.','Vịt con qua cửa lạch.','Đàn vịt đã tìm thấy mẹ dưới lá sen.'],
 ['Mầm đón bạn đến lớp ven sông.','Đón được bạn đầu tiên.','Cả nhóm đã đến lớp dưới hàng dừa.'],
 ['Mây chở rau tới bếp nhà bè.','Đã ghé vườn lấy rau.','Nồi canh xanh đã sẵn sàng.'],
 ['Vừng dẫn đoàn rước trăng.','Thuyền trống đã nhập đoàn.','Cả đoàn cùng ngắm trăng giữa sông.'],
 ['Mực đưa vịt mẹ đi tìm tổ.','Vượt qua đám bèo.','Vịt mẹ về kịp lúc trứng nở.'],
 ['Mầm đưa sách về xóm nhỏ.','Đã nhận sách từ cô giáo.','Các bạn có sách đọc tối nay.'],
 ['Mây mang canh sang bè bên.','Đã gặp thuyền của bà.','Bà và Mây chia canh cho cả xóm.'],
 ['Vừng đưa đèn về bờ.','Đã gom đủ đèn trên sông.','Bờ tre sáng đèn dẫn lối về nhà.']
];
export const kind=n=>n<3?0:n===3?1:n<6?2:3;
export function challenge(id,round,leg){
 const type=(id+round+2*leg)%4;
 const sets=[[[1,3,5],[2,4,6]],[[1,3,6],[1,3,5]],[[2,4,6],[1,3,5]],[[1,4,6],[1,3,6]]];
 const turns=sets[type][(round+leg+Math.floor(id/4))%2];
 const start=(id*5+round*7+leg*3)%12,sign=(id+round+leg)%2?-1:1;
 const buoys=turns.map((_,i)=>{
  const steps=turns[(i+id+round+leg)%3];
  return {steps,hour:(start+steps*sign+12)%12};
 });
 const inverse=id>=4;
 // Trộn độc lập với loại góc để vị trí không tiết lộ lời giải.
 const choices=[0,1,2,3];
 let seed=(id*101+leg*37+round+1)>>>0;
 for(let i=3;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=(seed>>>13)%(i+1);
  [choices[i],choices[j]]=[choices[j],choices[i]];
 }
 return {start,sign,buoys,choices,type,inverse,
  goal:inverse?relations[type]:'Góc '+names[type],
  labels:inverse?names.map(n=>'Góc '+n):relations};
}
export function judge(task,point,reason){
 const buoy=task.buoys[point];
 if(!buoy)return 'Chọn phao A, B hoặc C để xoay mũi thuyền.';
 if(reason===null)return task.inverse?'Gọi tên góc theo lời nhờ.':'So sánh góc cần tìm với góc vuông.';
 if(kind(buoy.steps)!==task.type){
  const tip=['chưa đến vạch vuông','vừa tới vạch vuông','qua vạch vuông nhưng chưa đối diện','đối diện tia mốc'][kind(buoy.steps)];
  return 'Phao '+'ABC'[point]+' '+tip+(reason===task.type?'. Chỉ đổi phao.':'. Thử phao khác rồi xem lại lý do.');
 }
 if(reason!==task.type)return 'Đúng phao! Giữ mũi thuyền. '+[
  'Cung ngắn hơn một phần tư vòng.',
  'Cung vừa đúng một phần tư vòng.',
  'Cung dài hơn một phần tư nhưng chưa tới nửa vòng.',
  'Hai tia đối nhau tạo nửa vòng.'
 ][task.type];
 return '';
}
