// Tiếng Việt 4 · Đọc chi tiết và phân biệt nguyên nhân với mục đích.
export const cast=['Vịt','Ếch','Rùa'];
export const cues=['Gõ trống','Chèo thuyền','Treo đèn'];
export const plays=['Hội sen','Lớp dưới dừa','Bếp nhà bè','Rước trăng'];
export const unit={grade:4,subject:'vi',skills:['vi-reading','vi-reason','vi-purpose']};

// Hai hồi ở mỗi bến. Manh mối về người, việc và kết quả đều có trong truyện.
export const acts=[
 {actor:1,cue:0,story:'Mực bày quả bên hồ. Vì gió át tiếng gọi, bạn mặc áo xanh lá gõ trống để mời các bạn tới ăn.',
  clue:'Gió át tiếng gọi. Gì vang xa hơn?',
  cause:'Gió át tiếng gọi',goal:'Mời bạn tới ăn',detail:'Mực bày quả',end:'Nghe ba tiếng trống, cả nhóm quây quần bên mâm quả.'},
 {actor:2,cue:1,story:'Mầm chia quà dưới bóng dừa. Vì cầu tre đang sửa, bạn có mai chèo thuyền để đưa bạn nhỏ sang lớp.',
  clue:'Cầu đang sửa. Qua sông bằng gì?',
  cause:'Cầu tre đang sửa',goal:'Đưa bạn nhỏ sang lớp',detail:'Mầm chia quà',end:'Thuyền ghé lớp. Mầm dành phần bánh cuối cho bạn vừa đến.'},
 {actor:0,cue:2,story:'Mây dọn cơm trên bè. Vì trời đã tối, bạn có mỏ vàng treo đèn để cả nhà nhìn rõ mâm cơm.',
  clue:'Trời tối. Gì giúp nhìn rõ mâm cơm?',
  cause:'Trời đã tối',goal:'Cả nhà nhìn rõ mâm cơm',detail:'Mây dọn cơm',end:'Ánh đèn soi bát canh. Mây mời bà ăn trước.'},
 {actor:2,cue:0,story:'Vừng giương cờ. Vì đoàn rước đi lệch nhịp, bạn đeo mai gõ trống để cả đội bước đều.',
  clue:'Dùng âm thanh nào để giữ nhịp?',
  cause:'Đoàn rước đi lệch nhịp',goal:'Cả đội bước đều',detail:'Vừng giương cờ',end:'Đoàn rước cùng bước theo tiếng trống, cờ sao bay đều.'},
 {actor:0,cue:1,story:'Mực đếm lại giỏ. Để vớt quả bưởi, bạn có mỏ vàng cầm mái chèo ra hồ vì quả bưởi vừa lăn xuống nước.',
  clue:'Quả bưởi trôi xa. Dùng gì ra hồ?',
  cause:'Bưởi lăn xuống nước',goal:'Vớt quả bưởi',detail:'Mực đếm lại giỏ',end:'Bưởi về giỏ. Cả nhóm cùng bóc bưởi bên hồ sen.'},
 {actor:1,cue:2,story:'Mầm mở sách. Để các bạn đọc được chữ, bạn mặc áo xanh lá đưa nguồn sáng lên cao vì mây đen che hết nắng.',
  clue:'Sách tối quá. Gì có thể soi trang sách?',
  cause:'Mây che hết nắng',goal:'Các bạn đọc được chữ',detail:'Mầm mở sách',end:'Trang sách sáng lên. Mầm và các bạn đọc tiếp truyện.'},
 {actor:2,cue:0,story:'Mây xếp đũa. Để báo giờ cơm, bạn mang mai làm vang ba tiếng tùng vì các bè ở quá xa nhau.',
  clue:'Vật nào phát ra ba tiếng tùng?',
  cause:'Các bè ở quá xa nhau',goal:'Báo giờ cơm',detail:'Mây xếp đũa',end:'Các bè đáp lại ba tiếng trống. Bữa cơm bắt đầu.'},
 {actor:1,cue:1,story:'Vừng vẫy cờ. Để trao đèn cho xóm bên, bạn áo xanh lá dùng mái chèo vượt sông vì đò đã về bến nghỉ.',
  clue:'Mái chèo dùng với vật nào?',
  cause:'Đò đã về bến nghỉ',goal:'Trao đèn cho xóm bên',detail:'Vừng vẫy cờ',end:'Xóm bên thắp đèn, nối dài dòng sáng trên sông.'}
];
export const traits=['mỏ vàng','áo xanh lá','mai'];
export const results=['Tiếng trống vang xa','Thuyền rời bến','Đèn sáng trên cao'];
export function question(id){
 const a=acts[id],why=[0,3,5,6].includes(id);
 const options=[a.cause,a.goal,a.detail];
 for(let i=0;i<id%3;i++)options.push(options.shift());
 return {options,answer:why?a.cause:a.goal,other:why?a.goal:a.cause,
  prompt:why?'Việc gì khiến bạn ấy phải làm thế?':'Bạn ấy làm thế để làm gì?',
  hint:why?'Tìm điều đã xảy ra, sau từ “vì”.':'Tìm điều bạn ấy muốn đạt được, sau từ “để”.'};
}
