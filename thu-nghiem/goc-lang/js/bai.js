// Eight sample questions for grade 4, second term. A child answers by touching blocks in the
// village. pick: the block that is right. fill: how many blocks to paint.
export const wallet=[{key:'math',name:'Vàng',colour:'#ffc02e'},{key:'vi',name:'Năng lượng',colour:'#35b86b'},{key:'en',name:'Ngoại giao',colour:'#3f9be0'}];
export const lessons={
 math:{slot:0,gain:10,subject:'Toán',list:[
  {ask:'Sạp có 8 giỏ cà rốt như nhau. Sáng bán 3/8 số giỏ, chiều bán 2/8. Chạm để tô số giỏ đã bán cả ngày.',fill:5,of:8,hint:'Tô 3 giỏ của buổi sáng trước, rồi tô thêm 2 giỏ của buổi chiều.',why:'3/8 + 2/8 = 5/8. Mẫu số giữ nguyên, chỉ cộng tử số.'},
  {ask:'Mỗi chuyến xe chở 24 thúng hàng. 3 chuyến chở được bao nhiêu thúng?',words:['62','72','96'],pick:1,hint:'Tách 24 thành 20 và 4, nhân từng phần với 3 rồi cộng lại.',why:'20 × 3 = 60, 4 × 3 = 12, tất cả 72 thúng.'},
  {ask:'Sân phơi hình chữ nhật dài 12 m, rộng 8 m. Diện tích sân là bao nhiêu?',words:['20 m²','40 m²','96 m²'],pick:2,hint:'40 m là chu vi. Diện tích lấy chiều dài nhân chiều rộng.',why:'12 × 8 = 96 m².'},
  {ask:'Ba ngày sạp bán 12, 18 và 24 giỏ. Trung bình mỗi ngày bán mấy giỏ?',words:['16','18','20'],pick:1,hint:'Cộng cả ba ngày rồi chia cho 3.',why:'12 + 18 + 24 = 54, 54 : 3 = 18 giỏ.'}]},
 vi:{slot:1,gain:7,subject:'Tiếng Việt',list:[
  {ask:'“Sáng sớm, bà con ra đình họp.” Chạm vào trạng ngữ của câu.',words:['Sáng sớm','bà con','ra đình họp'],pick:0,hint:'Trạng ngữ trả lời cho câu hỏi: Khi nào? Ở đâu?',why:'“Sáng sớm” cho biết việc xảy ra khi nào.'},
  {ask:'“Tiếng trống vang khắp làng.” Chạm vào chủ ngữ của câu.',words:['Tiếng trống','vang','khắp làng'],pick:0,hint:'Hỏi thử: Cái gì vang khắp làng?',why:'“Tiếng trống” là thứ được nói đến trong câu.'},
  {ask:'Từ nào là tính từ?',words:['cánh đồng','chạy nhảy','xanh mướt'],pick:2,hint:'Tính từ tả đặc điểm, màu sắc, tính chất.',why:'“xanh mướt” tả màu sắc.'},
  {ask:'“Cây đa tỏa bóng mát.” Chạm vào vị ngữ của câu.',words:['Cây đa','tỏa bóng mát','bóng mát'],pick:1,hint:'Vị ngữ cho biết chủ ngữ làm gì, thế nào. Lấy cho đủ cả cụm.',why:'“tỏa bóng mát” cho biết cây đa làm gì.'}]},
 en:{slot:2,gain:3,subject:'Tiếng Anh',list:[
  {ask:'Anna hỏi: “Where ___ you from?” Chạm vào từ còn thiếu.',words:['is','are','am'],pick:1,hint:'Từ này đi với “you”.',why:'You đi với are: Where are you from?'},
  {ask:'“The school is next to the river.” Trường học ở đâu?',words:['Trên đồi','Cạnh con sông','Sau cây cầu'],pick:1,hint:'Next to nghĩa là ở ngay bên cạnh.',why:'Next to the river: cạnh con sông.'},
  {ask:'“Look! The boy is ___ a kite.” Chạm vào từ đúng.',words:['fly','flies','flying'],pick:2,hint:'Việc đang diễn ra: is + động từ thêm -ing.',why:'The boy is flying a kite.'},
  {ask:'“There ___ three ducks in the river.” Chạm vào từ còn thiếu.',words:['are','is','be'],pick:0,hint:'Có ba con vịt, là số nhiều.',why:'There are three ducks.'}]}};
// Where each part of the present game would live. at is what the camera looks at.
export const tour=[
 {name:'Bài học và Luyện tập',now:'Trang Luyện tập ba môn',then:'Dân làng nhờ việc, bé chạm khối ngay tại chỗ để trả lời. Bộ câu hỏi giữ nguyên. Sau này trường làng là nơi luyện nhiều câu liền.',at:[-5.3,1.2,8.9],from:[-1.2,3.2,3.4]},
 {name:'Đường thành Trạng',now:'Trang đường đi, câu đố, thi Hương, Hội, Đình',then:'Đình làng là trường thi. Đủ điều kiện thì trống đình gọi, bé bước lên thềm để vào thi.',at:[3,2,-13],from:[4.5,4.4,-1.5]},
 {name:'40 trò hội làng',now:'Danh sách trò trong Đại hội',then:'Mỗi đợt vài trò dựng thành gian quanh sân. Đi tới gian nào thì mở trò đó, luật chơi giữ nguyên.',at:[2,1,2],from:[9,8,12]},
 {name:'Xây và nâng cấp',now:'Khay xây trên bản đồ',then:'Khu đất trống phát sáng. Chọn nhà, xoay hướng, đặt xuống, từng khối tự lắp vào. Giá và cấp giữ nguyên.',at:[7,.8,-4.9],from:[2,5,2.2]},
 {name:'Việc làng và cấp thị trưởng',now:'Sổ việc, năm sức mạnh, trang bị',then:'Ai có dấu chấm than là đang có chuyện nhờ phân xử. Áo mũ mua được thì mặc thẳng lên thị trưởng.',at:[-2.2,1,-2.1],from:[2.6,2.6,2.4]},
 {name:'Ba sừng',now:'Trang chăm Ba sừng',then:'Chạy theo thị trưởng khắp làng, lớn dần theo ba tuổi. Chạm vào để cho ăn, tắm, chơi.',pet:true},
 {name:'Bảy làng ganh đua',now:'Bảng xếp hạng, đua thuyền',then:'Bến sông là nơi đua thuyền với làng bạn. Bảng xếp hạng dựng thành bảng gỗ cạnh cầu.',at:[-14.5,.4,5],from:[-7,4.6,13]},
 {name:'Làng khác và hành tinh',now:'Bản đồ Trái Đất, Mặt Trăng, Sao Hỏa',then:'Bước qua cổng làng để chọn nơi đến. Mỗi hành tinh là một khung cảnh khối riêng, kho và ví dùng chung.',at:[2.6,2.2,21.4],from:[3.4,3.4,12.5]},
 {name:'Thời kỳ mới',now:'Làng sang thời kỳ mới',then:'Nhà cửa, đường sá và áo quần đổi dần theo từng thời kỳ, ngay trên chính ngôi làng bé đã xây.',at:[2,1,0],from:[20,17,20]}];
