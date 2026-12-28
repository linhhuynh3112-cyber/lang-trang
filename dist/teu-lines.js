// Bé Tễu, the laughing water puppet. He cheers when an answer is right and jokes when it
// is wrong. The joke is always on the answer, on himself or on somebody's lunch, never
// on the child. Every line is recorded by tools/giong.
export const teuLines={
 dung:[
  'Chuẩn cơm mẹ nấu!','Đúng rồi! Tễu lộn ba vòng ăn mừng đây!','Giỏi quá! Cho Tễu xin chữ ký với!','Trúng phóc! Như chim sà đúng bát thóc!','Ôi chao, sáng như đèn rằm tháng Tám!',
  'Đúng cái rụp! Nghe đã tai chưa?','Đáp án thơm như bánh vừa mở lá!','Hay! Cả ao cá vỗ vây rồi kìa!','Có công mài sắt, có ngày nên kim!','Thị trưởng nhà ai mà khéo thế!',
  'Tễu biết ngay mà! Tễu có tin ai nhầm đâu!','Đúng nữa rồi! Mũ Trạng sắp chật đầu rồi đấy!','Tuyệt! Gõ trống cái tùng!','Đẹp như tranh Đông Hồ!','Câu này mà cũng làm được, kinh thật!'],
 sai:[
  'Ối! Đáp án vừa trượt vỏ chuối!','Hì hì, sai một li, đi một dặm. Quay xe thôi!','Suýt nữa thì đúng. Suýt thôi, chứ chưa đúng đâu!','Con vịt nhà Tễu cũng vừa chọn câu ấy!','Khoan khoan! Hình như câu hỏi đang nháy mắt với mình.',
  'Á à, câu này gài bẫy! Tễu cũng rơi vào một chân rồi.','Bát phở này quên cho bánh rồi. Nấu lại nhé!','Đáp án đi lạc sang làng bên mất rồi!','Ơ kìa, bút viết nhanh hơn đầu rồi!','Sai thì sửa, chứ đừng sửa đề nhé!',
  'Thất bại là mẹ thành công. Mẹ gọi về ăn cơm kìa!','Gần lắm rồi, ấm lắm rồi, sắp nóng rồi!','Tễu cười tí thôi. Hôm qua Tễu sai những bảy lần!','Trâu chưa kịp cày đã đòi gặt. Từ từ nào!','Đọc lại đề đi, có chữ nào vừa trốn đấy!'],
 lai:['Đấy! Ngã ở đâu, đứng dậy ở đấy!','Gỡ được rồi! Tễu rút lại lời trêu nhé!','Sửa được cái sai còn giỏi hơn đúng ngay!'],
 chuoi:['Ba câu liền! Nóng tay rồi đấy!','Năm câu liền! Ai đó mang quạt tới đây!','Mười câu liền! Đúng là con nhà nòi!'],
 viec:['Xong việc! Đóng dấu đỏ cho em đây!','Gọn gàng! Cả làng nhờ em được rồi.','Việc lớn đã xong, giờ mình đi ăn chè nhé!'],
 cap:['Lên cấp rồi! Đi đứng oai hẳn ra!','Thị trưởng lớn thêm một bậc! Tễu phải chào to hơn mới được!','Lên cấp! Chiêng trống đâu, nổi lên!'],
 chao:['Tễu chào thị trưởng! Hôm nay mình làm gì cho vui đây?','A, thị trưởng về rồi! Cả làng ngóng từ sáng.','Tễu tới đây! Ai buồn thì tránh ra cho người ta cười.'],
 nghi:['Làm nhiều rồi, ra ngó trời một tí đi!'],
 dau:['Làng bên thách đấu kìa! Mình có ngán ai đâu!','Mình vượt lên rồi! Tễu ra đầu làng khoe đây!','Bị vượt mất rồi! Không sao, mai mình đòi lại.'],
 xay:['Nhà mới kìa! Tễu xin một chân trông cửa!']
};
export const teuList=Object.entries(teuLines).flatMap(([k,list])=>list.map((text,i)=>({id:`teu-${k}-${i}`,who:'teu',text,kind:k})));
