// Original reading prompts. Grade and skill keys follow questions.js.
const place={grade:4,subject:'vi',source:'V2',skill:'vi-place',rank:1};
const time={...place,skill:'vi-time'};
export const notes={
 basket:[
  {...place,line:'Dưới cây bàng, tớ đang xếp sách. Chiều tớ mới ra ao.',actions:['Mang giỏ ra ao','Đến gốc bàng'],target:1,
   hint:'Ra ao là việc buổi chiều. Mầm cần biết Mực đang ở đâu bây giờ.'},
  {...place,line:'Bên bờ ao, tớ đang xếp sách. Chiều tớ mới về gốc bàng.',actions:['Mang giỏ ra ao','Đến gốc bàng'],target:0,
   hint:'Chiều Mực mới về gốc bàng. Tìm nơi bạn đang xếp sách nhé.'}
 ],
 table:[
  {...time,line:'Sau tiếng trống, tớ mới xếp sách xong. Để phần tớ nhé!',actions:['Đợi trống rồi mời','Mời trước tiếng trống'],target:0,
   hint:'Trước tiếng trống, Mực vẫn bận. Khi nào bạn mới rảnh?'},
  {...time,line:'Trước tiếng trống, tớ sẽ xếp xong sách. Trống vang là tớ phải về.',actions:['Đợi trống rồi mời','Mời trước tiếng trống'],target:1,
   hint:'Trống vang là Mực phải về. Mình mời bạn lúc nào để kịp ăn?'}
 ]
};
