// Toán 4, Kết nối tri thức, tập một, Bài 2 tr.9. Cộng trừ cùng đơn vị.
// Mỗi cặp số là độ sâu và khoảng trống dưới cầu (dm) lúc xuất phát.
export const deliveries=[
 ['Thóc giống','Cò cần gieo mạ trước mưa.','Mạ non đã xanh đồng!',6,9],
 ['Đèn sen','Đầm sen thiếu đèn dẫn lối.','Đàn đom đóm về đầm!',8,12],
 ['Trống hội','Đoàn rước đang chờ trống.','Nhịp trống gọi thuyền về!',10,15],
 ['Gỗ sửa tháp','Gió làm gãy sàn đèn biển.','Tháp lại sáng ngoài khơi!',12,17]
];
export function trip(id,round){
 const [name,request,end,d,h]=deliveries[id];
 const n=2+(id+round)%4,up=(id+round)%2===0;
 const gates=[0,1].map(row=>{
  // Một số cửa vẫn thông khi đổi chiều. Các cửa khác phải đổi luồng.
  const keep=(id+round)%3===row;
  const high=[d+n+row,h+(keep?n+1:row)];
  const low=[d-(keep?n+1:n-row),h+n+row];
  const pair=[high,low];
  // Khi nước rút, đổi vai trò độ sâu và khoảng trống.
  if(!up){
   pair[0]=[d+high[1]-h,h+high[0]-d];
   pair[1]=[d+low[1]-h,h+low[0]-d];
  }
  return (id+(row?Math.floor(round/2)+1:round))%2?pair.reverse():pair;
 });
 return {name,request,end,need:[d,h],change:up?n:-n,gates};
}
