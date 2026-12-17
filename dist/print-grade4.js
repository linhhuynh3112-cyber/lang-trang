// Tiếng Việt 4 Kết nối, tập hai. Lời kể tự soạn, không ghi vào điểm môn học.
export const roles=[
 {lesson:13,page:57,skill:'vi-time',ask:'Khi nào?',part:'Trạng ngữ chỉ thời gian',words:['Sáng sớm','Lúc hoàng hôn','Đêm ấy']},
 {lesson:13,page:57,skill:'vi-place',ask:'Ở đâu?',part:'Trạng ngữ chỉ nơi chốn',words:['bên suối','trước nhà sàn','dưới gốc đào']},
 {lesson:5,page:26,skill:'vi-subject',ask:'Ai?',part:'Chủ ngữ',words:['Vy','Mây','hai bạn']},
 {lesson:7,page:32,skill:'vi-predicate',ask:'Làm gì?',part:'Vị ngữ',words:['đánh trống','rước đèn','thả diều']}
].map(r=>({...r,grade:4,subject:'vi',source:'V2'}));

// Tin gốc, bốn manh mối, phần phải chứng minh, tin đến sau và kết cục.
export const stories=[
 ['Bản Đào','Mời cả bản uống si rô mận',[0,2,0,0],
  ['Nắng vừa lên.','Hoa đào rơi đầy vai áo.','Chỉ có Vy.','Tiếng tùng tùng gọi hội.'],0,
  1,1,'Hoa rụng vào cốc mất! Chuyển hội tới chân cầu thang gỗ nhé.','Nghe tiếng trống, mọi người xuống cầu thang nhận si rô.'],
 ['Bản Đào','Dẫn khách tới bàn mận',[2,1,1,1],
  ['Trăng đã lên cao.','Có bậc thang dẫn lên sàn.','Mây đi một mình.','Ánh nến lung linh sau giấy đỏ.'],3,
  2,2,'Một người soi chưa đủ. Vy đến giúp Mây rồi!','Hai đốm sáng đưa khách đến bàn mận an toàn.'],
 ['Đồi Chè','Báo mẻ chè đầu mùa',[1,1,2,0],
  ['Mặt trời sắp lặn.','Khói bếp len qua sàn gỗ.','Vy đi cùng Mây.','Dùi gõ lên mặt da căng.'],2,
  0,0,'Bà muốn báo tin ngay khi mặt trời vừa mọc hôm sau.','Cả đồi dậy sớm, cùng bà hái búp non.'],
 ['Đồi Chè','Đón gió hong chè',[0,0,1,2],
  ['Sương mai còn đọng.','Dòng nước chảy qua đá.','Chỉ Mây có mặt.','Cánh giấy no gió kéo căng dây.'],1,
  3,0,'Gió lặng rồi. Hãy gõ tùng tùng gọi người mang nong chè vào!','Nghe hiệu lệnh, mọi người kịp cất chè trước cơn mưa.'],
 ['Suối Vàng','Tìm lối đến bếp ngô',[2,0,2,1],
  ['Sao sáng đầy trời.','Nước róc rách bên chân.','Mây và Vy cùng đi.','Ánh nến sáng trong lồng giấy.'],3,
  1,2,'Nước dâng rồi. Lùi về phía cây nở hoa hồng nhé.','Dưới tán hoa, các bạn nhìn thấy khói bếp ngô.'],
 ['Suối Vàng','Chờ ngô chín',[1,2,0,2],
  ['Nắng cuối ngày nhuộm đỏ núi.','Cánh hoa đào vương trên tóc.','Vy chơi một mình.','Đuôi giấy lượn theo gió trên cao.'],1,
  2,1,'Vy về trông bếp. Chỉ còn Mây giữ dây thôi.','Mây nhìn thấy bếp nhà Vy từ chỗ thả diều.'],
 ['Đỉnh Gió','Mở hội xôi màu',[1,0,1,0],
  ['Vầng dương đang khuất núi.','Cá bơi giữa những hòn cuội.','Mây đứng một mình.','Nhịp tùng tùng vang xa.'],0,
  3,1,'Đường tối quá. Thay tiếng trống bằng ánh nến trong lồng giấy nhé.','Khách theo ánh sáng tới mâm xôi ngũ sắc.'],
 ['Đỉnh Gió','Gọi bạn dự tiệc xôi',[0,1,2,2],
  ['Bình minh vừa ló.','Cạnh đó là cầu thang nhà gỗ trên cột.','Mây và Vy đều có mặt.','Trên cao, cánh giấy căng dây trong gió.'],2,
  0,1,'Xôi chưa chín. Đợi mặt trời sắp lặn mới gọi nhé.','Các bạn nhìn theo đuôi diều, đến nơi vừa lúc xôi chín.']
].map(([village,title,first,clues,proof,change,value,news,end])=>({
 village,title,first,clues,proof,change,final:first.map((n,i)=>i===change?value:n),news,end
}));
