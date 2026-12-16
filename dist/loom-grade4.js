// Toán 4, tập 2, bài 63. Cột và hàng chia đều tấm vải.
export const unit={grade:4,subject:'math',skill:'m-fraction-multiply',lesson:63};
export const orders=[
 ['Sen hồng','Mực cần cờ đón khách về hồ.',4,3,2,2],
 ['Sóng biếc','Mầm đánh dấu thuyền đưa bạn tới lớp.',5,4,3,2],
 ['Lửa bếp','Mây muốn gọi các bè về ăn cơm.',3,4,2,3],
 ['Sao vàng','Vừng dẫn đầu đoàn rước trăng.',5,5,2,3],
 ['Sen đôi','Mực cần cờ nhỏ dẫn lối ra đầm.',5,4,2,3],
 ['Sóng xa','Mầm đón chuyến đò cuối ngày.',4,5,3,3],
 ['Bếp ấm','Mây mời hàng xóm sang ăn Tết.',5,3,4,2],
 ['Sao đêm','Vừng trao cờ cho xóm bên kia sông.',4,4,3,2]
].map(([name,story,w,h,x,y],i)=>({name,story,w,h,x,y,inverse:i>=4}));

const bits=n=>n.toString(2).split('1').length-1;
export function readPattern(o,raw){
 const [cols,rows,num,den]=String(raw).split('.');
 const mask=(v,n)=>/^\d{1,2}$/.test(v)&&+v<2**n?+v:0;
 const digit=v=>/^\d{1,2}$/.test(v)?v:'';
 return {cols:mask(cols,o.w),rows:mask(rows,o.h),num:digit(num),den:digit(den)};
}
export const encode=({cols,rows,num,den})=>[cols,rows,num,den].join('.');
export function assess(o,p){
 const x=bits(p.cols),y=bits(p.rows),area=x*y,all=o.w*o.h;
 const hint=x!==o.x?'Cột '+(x>o.x?'thừa ':'thiếu ')+Math.abs(x-o.x)+'. Chạm số ở trên để sửa.':
  y!==o.y?o.inverse?'Mỗi hàng thêm '+x+' ô hoa. Cần '+o.x*o.y+' ô.':
   'Hàng '+(y>o.y?'thừa ':'thiếu ')+Math.abs(y-o.y)+'. Chạm số bên trái.':
  !p.num||!p.den?'Điền số ô hoa ở trên và tổng số ô ở dưới.':
  +p.den>0 && +p.num*all===area*+p.den && +p.den!==all?'Phân số bằng nhau! Viết theo đúng số ô trên khung.':
  +p.num!==area?'Đếm chỗ giao nhau. Có '+y+' hàng hoa, mỗi hàng '+x+' ô.':
  +p.den!==all?'Mẫu số đếm cả tấm vải, kể cả ô trống. Lấy '+o.w+' × '+o.h+'.':'';
 return {x,y,area,all,hint};
}
