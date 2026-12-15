// Each key links to the grade, subject, skill and source of a card in extra-grade4.
// New, independently written transfer scenes. Sentences stay in narrative order.
export const scenes={
 'LT4-039':{
  task:'Chi tiết nào cho thấy Vừng phòng mưa từ trước?',
  clues:['Trời vẫn nắng.','Thấy mây kéo tới, Vừng cất thóc vào kho.','Mưa rơi lộp bộp trên mái lá.'],key:1,
  reasons:['Thóc đã ở trong kho trước khi mưa rơi.','Nghe tiếng mưa, Vừng mới bắt đầu dọn.','Vừng mang thóc ra phơi khi trời mưa.'],
  hint:'Tìm việc Vừng làm giữa lúc thấy mây và lúc nghe mưa.',
  why:'So thời điểm cất thóc với lúc hạt mưa đầu tiên rơi.'
 },
 'LT4-040':{
  task:'Câu nào cho biết Mầm giữ chỗ cho ai?',
  clues:['Mầm trải chiếu dưới gốc đa.','Một góc chiếu còn trống.','Mầm gọi “Mực ơi, tớ dành góc này cho cậu!”'],key:2,
  reasons:['Mầm gọi tên người được dành chỗ.','Gốc đa cho biết bạn nào sắp tới.','Góc trống chứng tỏ không ai được mời.'],
  hint:'Chỗ trống cho biết còn chỗ. Tìm lời có tên người bạn.',
  why:'Chi tiết nào cho biết người được mời chứ không chỉ nơi ngồi?'
 },
 'LT4-041':{
  task:'Dấu hiệu nào báo gió đã ngừng?',
  clues:['Cánh chong chóng đứng im dù Mực vẫn giơ cao.','Một chú sẻ sà xuống.','Mầm gọi bạn về ăn cơm.'],key:0,
  reasons:['Khi hết gió, cánh không còn được đẩy quay.','Chim sẻ chỉ bay khi có gió.','Đến bữa cơm thì gió luôn ngừng.'],
  hint:'Tìm vật cần gió để quay.',
  why:'Đâu là tác động của gió lên vật em chọn?'
 },
 'LT4-042':{
  task:'Chi tiết nào cho thấy Mầm kiểm tra trước khi giao hàng?',
  clues:['Mầm nhấc giỏ lên.','Bạn đối chiếu tên trên giỏ với sổ giao hàng.','Bạn trao giỏ cho bác thợ mộc.'],key:1,
  reasons:['So hai tên giúp phát hiện nhầm người nhận.','Nhấc giỏ giúp biết tên người nhận.','Trao giỏ rồi mới xem sổ.'],
  hint:'Tìm việc giúp phát hiện một cái tên bị ghi nhầm.',
  why:'Việc ấy phải giúp tìm ra nhầm lẫn trước lúc trao giỏ.'
 },
 'LT4-043':{
  task:'Chi tiết nào cho thấy Mực cẩn thận khi dẫn em qua cầu?',
  clues:['Mực thử từng tấm ván rồi mới dắt em bước lên.','Hai anh em đi ngang một bụi tre.','Bên kia cầu có quán nước.'],key:0,
  reasons:['Thử ván trước giúp tránh chỗ yếu.','Bụi tre cho biết cầu chắc chắn.','Quán nước ở gần nên cầu không thể hỏng.'],
  hint:'Tìm việc Mực làm để em không bước vào chỗ nguy hiểm.',
  why:'Việc nào giúp tránh rủi ro trước khi em bước lên?'
 },
 'LT4-044':{
  task:'Câu nào cho thấy Vừng chỉ mang giỏ đi sau khi sửa xong?',
  clues:['Sáng, quai giỏ bị đứt.','Bà lấy dây mây.','Đợi bà buộc chắc quai rồi Vừng mới xách giỏ ra chợ.'],key:2,
  reasons:['“Rồi … mới” cho biết buộc quai xảy ra trước.','Lấy dây nghĩa là đã sửa xong.','Quai đứt sau khi Vừng đi chợ.'],
  hint:'Cần một câu kể cả việc buộc quai và việc ra chợ.',
  why:'Đọc hai hành động hai bên từ “rồi”. Việc nào xảy ra trước?'
 },
 'LT4-092':{
  task:'Ba luống dài bằng nhau. Luống nào đã gieo được phần dài nhất?',
  names:['Cải','Bí','Mướp'],parts:[4,2,3],total:6,key:0,
  reasons:['Các phần bằng nhau và 4 lớn hơn cả 2 lẫn 3.','Các mẫu đều là 6 nên dài bằng nhau.','Tô ít ô hơn thì phần đã gieo dài hơn.'],
  hint:'Đếm phần đã gieo có màu đậm, đừng đếm phần đất trống.',
  why:'Mẫu cho biết cách chia. So số ô đã gieo của ba luống.'
 },
 'LT4-093':{
  task:'Ba dải giấy dài bằng nhau. Chọn dải có phần đã tô ngắn nhất.',
  names:['Sen','Tre','Mai'],parts:[5,3,1],total:8,key:2,
  reasons:['Mỗi ô dài bằng nhau và 1 nhỏ hơn cả 3 lẫn 5.','Tô 5 ô là ít nhất vì còn 3 ô trống.','Cùng chia 8 phần thì tô bao nhiêu cũng bằng nhau.'],
  hint:'Tìm dải có ít ô đậm nhất.',
  why:'So số phần đã tô, không dùng số ô còn trắng.'
 },
 'LT4-094':{
  task:'Ba bể cùng dung tích. Bể nào có lượng nước trên 2/7 và dưới 5/7 bể?',
  names:['Bến','Sân','Vườn'],parts:[2,4,6],total:7,key:1,
  reasons:['Cùng chia bảy phần và 2 < 4 < 5.','Đúng 2 phần cũng là trên 2 phần.','Chỉ cần nhiều hơn 2, không cần xét mốc 5.'],
  hint:'Một bể đúng 2 phần thì chưa vượt mốc dưới. Nhớ kiểm tra cả mốc trên.',
  why:'Tử số phải lớn hơn 2 và đồng thời nhỏ hơn 5.'
 }
};
