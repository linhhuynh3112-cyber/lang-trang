// The opening letter preserves the four saved fragment IDs from 0.4.
// Later letters practise placing a locative adverbial before a clause.
export const letters=[
 {grade:4,subject:'vi',source:'V2',skill:'vi-place',rank:1,
  who:'Mực',roof:'xanh',words:['Hãy đến','nhà mái xanh','cạnh cây bàng','bên bờ ao'],
  target:2,order:[0,1,2],bank:[2,0,3,1],left:2,
  goal:'Mực đợi ở nhà mái xanh cạnh cây bàng. Ghép lời chỉ đường cho bác đưa thư.',
  explain:'“Cạnh cây bàng” giúp bác phân biệt hai nhà cùng màu mái.'},
 {grade:4,subject:'vi',source:'V2',skill:'vi-place',rank:1,
  who:'Vừng',roof:'đỏ',words:['Vừng','đợi thư.','Cạnh cây bàng,','Bên bờ ao,'],
  target:3,order:[3,0,1],bank:[1,2,0,3],left:2,
  goal:'Vừng đợi thư ở nhà mái đỏ gần nước. Đặt phần chỉ nơi chốn đầu câu.',
  explain:'“Bên bờ ao” trả lời câu hỏi “Ở đâu?”. Dấu phẩy ngăn phần này với phần còn lại của câu.'},
 {grade:4,subject:'vi',source:'V2',skill:'vi-place',rank:1,
  who:'Mầm',roof:'xanh',words:['Mầm','chờ bác.','Dưới tán bàng,','Bên bờ ao,'],
  target:2,order:[2,0,1],bank:[3,1,2,0],left:2,
  goal:'Mầm chờ dưới bóng cây ở nhà mái xanh. Mở đầu câu bằng nơi bạn đang chờ.',
  explain:'“Dưới tán bàng” là trạng ngữ chỉ nơi chốn. Nhờ đó bác biết Mầm chờ ở đâu.'},
 {grade:4,subject:'vi',source:'V2',skill:'vi-place',rank:1,
  who:'Mực',roof:'đỏ',words:['Mực','đang đọc sách.','Bên cây bàng,','Ở bờ ao,'],
  target:2,order:[2,0,1],bank:[2,3,0,1],left:3,
  goal:'Tìm Mực ở nhà mái đỏ gần gốc cây. Nói nơi chốn trước, rồi kể Mực đang làm gì.',
  explain:'“Bên cây bàng” cho biết nơi Mực đọc sách. Nếu bỏ phần này, ta chưa biết Mực ở nhà nào.'}
];
