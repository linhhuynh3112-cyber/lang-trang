import {choice,inOrder,sorting} from './station-rules.js';
// Lịch sử và Địa lí 4, học kì 2. A journey from the central coast to the south.
// No outline map: places are told in words, so no border is drawn by hand.
const st=(name,note,art,build)=>({name,note,art,build});
const line='stroke="#3a2b33" stroke-width="2.5" stroke-linejoin="round"';
// Emoji only offer a Japanese castle and a drum kit, so these two are drawn here.
const gate='<svg viewBox="0 0 60 60"><path d="M4 30h52v24H4z" fill="#b9573f" '+line+'/><path d="M12 54V42h8v12zM26 54V38h9v16zM41 54V42h8v12z" fill="#4b2a22"/><path d="M14 22h32v8H14z" fill="#d9443a" '+line+'/><path d="M6 24q10-4 14-12h20q4 8 14 12z" fill="#f3bf3c" '+line+'/><path d="M20 12h20" stroke="#3a2b33" stroke-width="3"/></svg>';
const gongs='<svg viewBox="0 0 60 60"><path d="M6 8h48M20 8v10M42 8v18" '+line+' fill="none"/><circle cx="20" cy="32" r="15" fill="#c98b2e" '+line+'/><circle cx="20" cy="32" r="5" fill="#f3d27a" '+line+'/><circle cx="43" cy="38" r="12" fill="#b0702a" '+line+'/></svg>';
const pic=(text,art)=>({text,art});
const ask=(d,rows,n)=>d.some(rows,n).map(([q,right,wrong,why,hint])=>choice(d,q,right,wrong,why,hint));
const pickAll=(d,prompt,right,wrong,explain,hint)=>{const items=d.shuffle([...right.map(t=>typeof t==='string'?{text:t}:t),...wrong.map(([text,why])=>({text,why}))]);return {type:'multi',prompt,items,answer:items.map((x,i)=>x.why?-1:i).filter(i=>i>=0),explain,hint};};
const lands=['Duyên hải miền Trung','Tây Nguyên','Nam Bộ'];
const three=d=>sorting(d,'Thẻ này thuộc vùng nào?',lands,d.some([['Dải đồng bằng hẹp ven biển',0,'🏖️'],['Sông ngắn và dốc',0,'🏞️'],['Phố cổ Hội An',0,'🏮'],['Các cao nguyên xếp tầng',1,'⛰️'],['Lễ hội cồng chiêng',1,gongs],['Trồng nhiều cà phê',1,'☕'],['Chợ nổi trên sông',2,'🛶'],['Vựa lúa lớn nhất nước',2,'🌾'],['Địa đạo Củ Chi',2,'🕳️']],6).map(([text,bin,art])=>({text,bin,art})),'Mỗi vùng có thiên nhiên và nếp sống riêng.','Nghĩ đến biển, cao nguyên, hay sông nước và đồng lúa.');
// ---- coast
const coast=[
 ['Vì sao sông ở Duyên hải miền Trung hay có lũ lên nhanh?','Sông ngắn, dốc, mưa lớn dồn về nhanh',['Sông rất dài và phẳng','Không bao giờ có mưa','Sông chảy ngược lên núi'],'Núi ở gần biển nên sông ngắn và dốc. Mưa lớn là nước dồn về rất nhanh.','Núi và biển ở đây gần nhau.'],
 ['Dãy núi nào làm khí hậu phía bắc và phía nam của vùng khác nhau?','Dãy Bạch Mã',['Dãy Hoàng Liên Sơn','Dãy Tam Đảo','Dãy Con Voi'],'Dãy Bạch Mã chắn gió lạnh, nên phía nam nóng quanh năm.','Dãy núi này ở giữa Huế và Đà Nẵng.'],
 ['Mùa nào Duyên hải miền Trung hay có mưa lớn và bão?','Mùa thu và mùa đông',['Mùa xuân và mùa hạ','Chỉ mùa hạ','Không mùa nào'],'Mưa lớn, bão và lũ thường tập trung vào mùa thu, đông.','Nhớ các bản tin bão cuối năm.']
];
const seaWork=d=>pickAll(d,'Người dân ven biển miền Trung làm những nghề nào nhờ biển?',[pic('Làm muối','🧂'),pic('Đánh bắt cá','🎣'),pic('Nuôi tôm','🦐'),pic('Du lịch biển','🏖️')],[['Trồng lúa trên ruộng bậc thang','Ruộng bậc thang gặp nhiều ở vùng núi.'],['Khai thác than trong hầm','Nghề này không nhờ biển.']],'Biển cho muối, cá tôm, bãi tắm và cảng.','Chọn nghề cần đến nước biển hoặc bãi biển.');
const salt=d=>inOrder(d,'Hạt muối ra đời thế nào?',['Dẫn nước biển vào ruộng','Phơi nắng cho nước bay hơi','Muối kết tinh trên mặt ruộng','Cào muối thành đống','Chở muối về kho'],'Vùng nhiều nắng, ít mưa rất hợp để làm muối.','Nước bay hơi rồi muối mới hiện ra.');
// ---- Huế, Hội An
const hue=[
 ['Cố đô Huế nằm bên dòng sông nào?','Sông Hương',['Sông Hồng','Sông Tiền','Sông Đồng Nai'],'Sông Hương chảy qua thành phố Huế.','Tên sông gợi mùi thơm.'],
 ['Cuộc phản công ở kinh thành Huế năm 1885 do ai chỉ huy?','Tôn Thất Thuyết',['Trương Định','Nguyễn Trung Trực','Quang Trung'],'Rạng sáng 5/7/1885, Tôn Thất Thuyết chỉ huy cuộc phản công quân Pháp ở kinh thành Huế.','Ông là đại thần phò vua Hàm Nghi.'],
 ['Ai là vị vua cuối cùng đọc lời thoái vị ở Huế năm 1945?','Vua Bảo Đại',['Vua Hàm Nghi','Vua Gia Long','Vua Minh Mạng'],'Ngày 30/8/1945, vua Bảo Đại thoái vị tại Ngọ Môn.','Ông là vua cuối cùng của triều Nguyễn.'],
 ['Khi tham quan Kinh thành Huế, em nên làm gì?','Không viết, vẽ lên tường và hiện vật',['Khắc tên làm kỉ niệm','Trèo lên ngai vàng','Mang một viên gạch về'],'Giữ nguyên di tích là cách bảo vệ di sản.','Nghĩ đến những người đến sau em.']
];
const hueTime=d=>inOrder(d,'Xếp các sự kiện ở Huế từ trước đến sau.',['Nhà Nguyễn đóng đô ở Phú Xuân, Huế','Cuộc phản công ở kinh thành, tháng 7 năm 1885','Giành chính quyền ở Huế, 23/8/1945','Vua Bảo Đại thoái vị, 30/8/1945'],'Kinh đô nhà Nguyễn có trước, rồi đến chống Pháp, rồi đến Cách mạng tháng Tám.','Hai sự kiện năm 1945 cách nhau một tuần.');
const hueSee=d=>pickAll(d,'Đâu là những nơi thuộc Quần thể di tích Cố đô Huế?',['Ngọ Môn','Điện Thái Hoà','Lăng Tự Đức'],[['Chùa Cầu','Chùa Cầu ở Hội An.'],['Bến Nhà Rồng','Bến Nhà Rồng ở Thành phố Hồ Chí Minh.']],'Kinh thành, cung điện, lăng tẩm cùng làm nên quần thể di tích.','Tìm cổng thành, cung điện và lăng vua.');
const hoian=[
 ['Hội An xưa là nơi thế nào?','Thương cảng sầm uất, tàu nhiều nước ghé buôn bán',['Kinh đô của nhà Nguyễn','Vùng cao nguyên trồng cà phê','Căn cứ dưới lòng đất'],'Hội An từng là thương cảng quốc tế, nên phố có nhà kiểu Việt, Hoa, Nhật.','Vì sao phố có nhà của người Hoa, người Nhật?'],
 ['Truyền thuyết kể Chùa Cầu được dựng để làm gì?','Trấn yểm con thuỷ quái gây động đất',['Đón vua đi săn','Phơi lúa mùa mưa','Canh gác biên giới'],'Người xưa kể cầu được dựng để giữ yên con thuỷ quái. Đây là truyền thuyết.','Chuyện có một con vật khổng lồ.'],
 ['Kiến trúc nào là biểu tượng của Hội An?','Chùa Cầu',['Ngọ Môn','Chợ Bến Thành','Cột cờ Hà Nội'],'Chùa Cầu còn được in trên tờ tiền 20 000 đồng.','Vừa là cầu, vừa là chùa.'],
 ['Việc nào giúp giữ gìn phố cổ Hội An?','Tu sửa nhà cổ đúng cách, giữ đường phố sạch',['Đập nhà cổ xây nhà cao','Sơn lại Chùa Cầu theo ý thích','Xả rác xuống sông Hoài'],'Giữ kiến trúc cũ và môi trường sạch là bảo vệ di sản.','Điều gì khiến khách thích phố cổ?']
];
// ---- highlands
const high=[
 ['Địa hình Tây Nguyên có gì đặc biệt?','Các cao nguyên xếp tầng',['Đồng bằng ven biển hẹp','Nhiều đảo và vịnh','Vùng trũng ngập nước quanh năm'],'Kon Tum, Pleiku, Đắk Lắk, Lâm Viên, Di Linh là các cao nguyên cao thấp khác nhau.','Hình dung những bậc thềm khổng lồ.'],
 ['Khí hậu Tây Nguyên có mấy mùa rõ rệt?','Hai mùa: mùa mưa và mùa khô',['Bốn mùa: xuân, hạ, thu, đông','Một mùa mưa quanh năm','Ba mùa'],'Mùa khô thiếu nước, nên hồ và rừng rất quan trọng.','Có lúc mưa nhiều, có lúc đất nứt nẻ.'],
 ['Đất ba-dan ở Tây Nguyên hợp trồng cây gì?','Cà phê, hồ tiêu, cao su',['Cói và đước','Lúa nước là chính','Rau muống nước'],'Đất đỏ ba-dan tơi xốp rất hợp với cây công nghiệp lâu năm.','Đây là vùng cà phê nổi tiếng.'],
 ['Vì sao phải giữ rừng ở Tây Nguyên?','Rừng giữ nước, giữ đất và là nhà của nhiều loài',['Rừng làm mùa khô dài hơn','Rừng cản cà phê ra hoa','Rừng không có ích gì'],'Mất rừng thì đất bị xói mòn, mùa khô càng thiếu nước.','Rễ cây làm gì với nước mưa?']
];
const heroes=d=>sorting(d,'Nối nhân vật với câu chuyện yêu nước.',['Cùng nghĩa quân Mnông chống Pháp ở Tây Nguyên','Anh hùng người Ba Na, làng Stơr đánh giặc','“Bình Tây Đại nguyên soái” ở Nam Bộ','Đốt tàu Hy Vọng trên sông Nhật Tảo','Dẫn đầu phong trào Đồng khởi Bến Tre'],[['Nơ Trang Lơng',0],['Đinh Núp',1],['Trương Định',2],['Nguyễn Trung Trực',3],['Nguyễn Thị Định',4]].map(([text,bin])=>({text,bin})),'Mỗi vùng đất đều có những người con anh dũng.','Bắt đầu bằng người em biết rõ nhất.',{match:true});
const gong=[
 ['Cồng chiêng làm từ chất liệu gì?','Hợp kim đồng',['Tre già','Đất nung','Gỗ mít'],'Cồng có núm ở giữa, chiêng thì không có núm.','Tiếng ngân vang của kim loại.'],
 ['UNESCO ghi danh Không gian văn hoá Cồng chiêng Tây Nguyên năm nào?','Năm 2005',['Năm 1945','Năm 1975','Năm 1911'],'Năm 2005, Không gian văn hoá Cồng chiêng Tây Nguyên được UNESCO ghi danh.','Đó là những năm đầu thế kỉ XXI.'],
 ['Cồng chiêng thường vang lên khi nào?','Trong lễ hội và những dịp quan trọng của buôn làng',['Chỉ khi đi học','Khi đi thi chạy','Khi nấu cơm hằng ngày'],'Mừng lúa mới, cúng bến nước, mừng nhà rông mới… đều có tiếng cồng chiêng.','Nghĩ đến dịp cả buôn làng cùng tụ họp.']
];
const owners=d=>pickAll(d,'Những dân tộc nào là chủ nhân của Không gian văn hoá Cồng chiêng Tây Nguyên?',['Ê Đê','Gia Rai','Ba Na','Mnông'],[['Khmer','Người Khmer sống nhiều ở Nam Bộ.'],['Thái','Người Thái sống nhiều ở miền núi phía Bắc.']],'Còn có các dân tộc Xơ Đăng, Mạ, Cơ Ho và nhiều dân tộc khác.','Chọn các dân tộc sống lâu đời ở Tây Nguyên.');
const house=d=>choice(d,'Ngôi nhà chung có mái rất cao của nhiều buôn làng Tây Nguyên gọi là gì?','Nhà rông',['Đình làng','Nhà sàn bè','Chùa Cầu'],'Nhà rông là nơi hội họp, tiếp khách và tổ chức lễ hội.','Mái nhà cao vút như lưỡi rìu.');
// ---- south
const south=[
 ['Nam Bộ có hai phần nào?','Đông Nam Bộ và Tây Nam Bộ',['Đông Bắc và Tây Bắc','Bắc Trung Bộ và Nam Trung Bộ','Kon Tum và Lâm Viên'],'Tây Nam Bộ còn gọi là Đồng bằng sông Cửu Long.','Một phần có nhiều nhà máy, một phần có nhiều lúa.'],
 ['Mùa mưa ở Nam Bộ thường kéo dài khoảng nào?','Từ tháng 5 đến tháng 11',['Từ tháng 12 đến tháng 4','Chỉ trong tháng 1','Từ tháng 2 đến tháng 3'],'Mùa khô từ khoảng tháng 12 đến tháng 4 năm sau.','Lúc các em nghỉ hè trời hay mưa.'],
 ['Cây công nghiệp nào trồng nhiều ở Đông Nam Bộ?','Cao su, điều',['Cây chè tuyết','Cây cói','Cây quế'],'Đông Nam Bộ có đất đỏ, đất xám, hợp với cao su, điều, hồ tiêu.','Cây cho mủ trắng.'],
 ['Vì sao người Tây Nam Bộ hay đi lại bằng xuồng, ghe?','Vùng có sông ngòi, kênh rạch dày đặc',['Ở đó không có người ở','Vì toàn núi cao','Vì trời luôn có tuyết'],'Sông nước là đường đi, là chợ, là nơi mưu sinh.','Nhìn quanh nhà toàn là gì?']
];
const wear=d=>pickAll(d,'Đâu là nét văn hoá quen thuộc của Nam Bộ?',[pic('Áo bà ba','👚'),pic('Khăn rằn','🧣'),pic('Chợ nổi','🛶')],[['Nhà rông','Nhà rông có ở Tây Nguyên.'],['Ruộng bậc thang','Ruộng bậc thang có ở vùng núi phía Bắc.']],'Áo bà ba, khăn rằn và chợ nổi gắn với nếp sống sông nước.','Nhớ hình ảnh cô gái chèo xuồng.');
const city=[
 ['Ngày 5/6/1911, Bác Hồ ra đi tìm đường cứu nước từ đâu?','Bến Nhà Rồng',['Cảng Hải Phòng','Bến Ninh Kiều','Cửa Đại'],'Người thanh niên Nguyễn Tất Thành lên tàu tại bến cảng Nhà Rồng, Sài Gòn.','Nay là bảo tàng bên sông Sài Gòn.'],
 ['Sự kiện nào diễn ra ngày 30/4/1975 ở Sài Gòn?','Chiến dịch Hồ Chí Minh toàn thắng, đất nước thống nhất',['Vua Bảo Đại thoái vị','Bác Hồ đọc Tuyên ngôn Độc lập','Đồng khởi Bến Tre'],'Xe tăng quân giải phóng tiến vào Dinh Độc Lập.','Ngày lễ lớn em được nghỉ học.'],
 ['Thành phố mang tên Thành phố Hồ Chí Minh từ năm nào?','Năm 1976',['Năm 1911','Năm 1945','Năm 1954'],'Tháng 7 năm 1976, Sài Gòn – Gia Định được đặt tên Thành phố Hồ Chí Minh.','Một năm sau ngày thống nhất.']
];
const cityTime=d=>inOrder(d,'Xếp các mốc của thành phố từ trước đến sau.',['1911: Bác Hồ ra đi từ Bến Nhà Rồng','1945: Nhân dân Sài Gòn giành chính quyền','1975: Đất nước thống nhất','1976: Mang tên Thành phố Hồ Chí Minh'].map(t=>({text:t.slice(6)[0].toUpperCase()+t.slice(7)})),'1911, 1945, 1975 rồi 1976.','Tên mới có sau ngày thống nhất.');
const cuchi=[
 ['Địa đạo Củ Chi là gì?','Hệ thống đường hầm dưới lòng đất',['Con đường trên núi cao','Cây cầu dài qua sông','Bức tường quanh thành phố'],'Các tầng hầm nối nhau, có chỗ ở, họp, chữa bệnh, cất lương thực.','“Địa” là đất, “đạo” là đường.'],
 ['Bếp Hoàng Cầm giúp ích gì dưới địa đạo?','Giấu khói, địch khó phát hiện',['Làm cơm chín ngay','Thắp sáng đường hầm','Đuổi muỗi'],'Khói đi qua nhiều rãnh nhỏ nên loãng dần, bay sát mặt đất.','Nấu ăn thì khói bay lên cao sẽ bị nhìn thấy.'],
 ['Địa đạo Củ Chi dài khoảng bao nhiêu?','Khoảng 250 km',['Khoảng 2 km','Khoảng 25 km','Khoảng 2 500 km'],'Tổng chiều dài khoảng 250 km, đào bằng dụng cụ thô sơ.','Dài hơn cả quãng đường từ Thành phố Hồ Chí Minh đến Cần Thơ.'],
 ['Ở dưới hầm, người ta lấy không khí từ đâu?','Lỗ thông hơi nguỵ trang như ụ đất, ụ mối',['Quạt điện lớn','Cửa sổ kính','Không cần không khí'],'Lỗ thông hơi được giấu khéo trên mặt đất.','Nhìn từ trên xuống chỉ thấy ụ đất.']
];
export const journey={id:'journey',title:'Hành trình ba vùng',kicker:'Đi từ biển miền Trung, lên Tây Nguyên, xuống Nam Bộ.',look:'sudia',stages:[
 st('Biển miền Trung','Bài 15, 16 · Thiên nhiên, con người','🌊',d=>[...ask(d,coast,2),seaWork(d),salt(d)]),
 st('Cố đô Huế','Bài 18 · Cố đô Huế',gate,d=>[hueSee(d),...ask(d,hue,2),hueTime(d)]),
 st('Phố cổ Hội An','Bài 19 · Phố cổ Hội An','🏮',d=>ask(d,hoian,4)),
 st('Lên Tây Nguyên','Bài 20, 21 · Thiên nhiên, sản xuất','⛰️',d=>[...ask(d,high,3),house(d)]),
 st('Tiếng cồng chiêng','Bài 22, 23 · Văn hoá, lễ hội, yêu nước',gongs,d=>[owners(d),...ask(d,gong,2),heroes(d)]),
 st('Sông nước Nam Bộ','Bài 24, 25, 26 · Thiên nhiên, con người','🛶',d=>[...ask(d,south,3),wear(d)]),
 st('Thành phố Bác','Bài 27 · Thành phố Hồ Chí Minh','🌆',d=>[...ask(d,city,2),cityTime(d),three(d)]),
 st('Địa đạo Củ Chi','Bài 28 · Địa đạo Củ Chi','🕳️',d=>[...ask(d,cuchi,3),three(d)])
 ]};
