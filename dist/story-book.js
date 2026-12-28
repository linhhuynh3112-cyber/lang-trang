// The one long story of Làng Trạng. Fourteen chapters go from the first campfire,
// through eight ages, to the Moon, to Mars and home again. Only words live here:
// story-rules.js decides when each part happens.
// A line is [who, words]. Nobody in this story is wicked. The drum fell silent
// because someone clever kept what he knew to himself.
export const cast={
 ke:'Người kể chuyện',coc:'Trạng Cóc',em:'Em',ba:'Ba sừng',mam:'Mầm',thu:'Bà Thu',son:'Chú Sơn',may:'Trợ lý Mây',cuoi:'Chú Cuội',lua:'Cô Lửa',trong:'Trống Làng'
};
export const rings=['Vành Lửa','Vành Hạt','Vành Đồng','Vành Chợ','Vành Mái Đình','Vành Máy','Vành Sóng','Vành Sao'];
export const chapters=[
 {id:'lua',name:'Đốm lửa đầu tiên',place:'Trái Đất · Săn bắt, hái lượm',ring:0,meaning:'Chia sẻ',
  open:[
   ['ke','Ngày xưa, giữa sân Làng Trạng có một chiếc trống đồng. Mỗi lần trống vang, ai cũng nhớ ra điều hay để dạy cho nhau.'],
   ['ke','Một đêm, trống bỗng câm lặng. Tám vành hoa văn trên mặt trống mờ dần, rồi tắt hẳn.'],
   ['ke','Cả làng quên cách xây nhà, quên cách gieo hạt. Chỉ còn mấy mái lều quanh một đống tro.'],
   ['coc','Ộp! Ta là Trạng Cóc, vẫn ngồi trên mặt trống ấy. Trống cần một người chịu hỏi, chịu thử. Em có dám không?'],
   ['em','Em chưa biết gì về trống cả.'],
   ['coc','Càng tốt. Người chưa biết mới chịu đi tìm. Mình nhóm lại Vành Lửa trước nhé!']],
  close:[
   ['ke','Lửa cháy lên. Mọi người ngồi sát vào nhau, bẻ đôi phần ăn cho người đến muộn.'],
   ['trong','Tùng…'],
   ['coc','Em nghe thấy không? Vành Lửa sáng rồi. Lửa chia ra bao nhiêu bếp cũng không vơi đi.']]},
 {id:'hat',name:'Hạt giống và quả trứng',place:'Trái Đất · Làng nông nghiệp',ring:1,meaning:'Kiên nhẫn',
  open:[
   ['thu','Bà còn giữ một vò hạt. Không ai nhớ phải gieo lúc nào, nên bà chưa dám cho ai ăn.'],
   ['coc','Giữ được hạt là giữ được mùa sau. Còn quả trứng em kéo lên, ta áp tai vào thì nghe tiếng thình thịch.'],
   ['em','Giống tiếng trống!'],
   ['coc','Ừ. Nó cần nước ấm, cần đúng lượng và cần chờ. Hạt cũng vậy.']],
  close:[
   ['ba','Grừ… ụt!'],
   ['thu','Mầm xanh lên rồi, mà con vật nhỏ cũng biết đòi ăn rồi.'],
   ['ke','Vành thứ hai sáng lên màu lúa. Ba sừng dụi đầu vào mặt trống, như gặp lại người quen.']]},
 {id:'dong',name:'Dấu trên đất sét',place:'Trái Đất · Đô thị thời đồ đồng',ring:2,meaning:'Ghi nhớ',
  open:[
   ['son','Kho làng đầy lên thì cãi nhau cũng nhiều. Giỏ này của ai, hôm qua giao mấy phần, chẳng ai nhớ.'],
   ['may','Mình có thể khắc dấu lên đất sét. Đã ghi thì ai cũng xem lại được.'],
   ['coc','Giỏi lắm. Làng cũng cần người viết sổ cho đàng hoàng. Tỉnh sắp mở khoa thi Hương đấy!']],
  close:[
   ['ke','Những miếng đất sét xếp thành hàng. Người nhận phần thiếu được bù, người giao đúng được cảm ơn.'],
   ['coc','Vành Đồng sáng rồi. Điều mình ghi lại sẽ giúp cả người chưa sinh ra.']]},
 {id:'cho',name:'Phiên chợ công bằng',place:'Trái Đất · Thành thị cổ đại',ring:3,meaning:'Công bằng',
  open:[
   ['mam','Quảng trường đông quá! Có người đổi được nhiều, có người ra về tay không.'],
   ['coc','Buôn bán giỏi mà người mua buồn thì trống không kêu đâu.'],
   ['em','Vậy phải tính cho đúng, rồi nói rõ cho nhau nghe.'],
   ['coc','Đúng ý ta. Em thử mở một sạp xem sao.']],
  close:[
   ['mam','Hôm nay ai cũng mang được thứ mình cần về nhà!'],
   ['ke','Vành thứ tư sáng. Trên mặt trống hiện ra hình người chèo thuyền chở hàng.'],
   ['coc','Ta… ngày trước ta chưa từng tính phần cho người khác. Thôi, chuyện cũ. Đi tiếp nào!']]},
 {id:'dinh',name:'Dưới mái đình',place:'Trái Đất · Làng thời trung đại',meaning:'Giữ nghề',
  open:[
   ['thu','Có đình rồi, làng mình phải có nghề. Nghề là thứ bà dạy mẹ, mẹ dạy con.'],
   ['coc','Chọn một nghề mà làng yêu. Rồi thắp đèn mời các đoàn về rước.'],
   ['em','Còn thi Hội ở kinh đô nữa!'],
   ['coc','Học, làm nghề, vui hội. Làng nào có đủ ba thứ thì trống mau tỉnh lắm.']],
  close:[
   ['ke','Đêm rước tan, đèn còn treo dọc lối. Mặt trống ấm lên dù chưa ai đánh.'],
   ['coc','Vành thứ năm mới sáng một nửa. Nửa còn lại nằm ở sân điện nhà vua.']]},
 {id:'trang',name:'Trạng nguyên về làng',place:'Trái Đất · Làng thời trung đại',ring:4,meaning:'Học để giúp làng',
  open:[
   ['coc','Ngày xưa ta cũng đi thi Đình. Ta trả lời hết, ai hỏi lại thì ta cười.'],
   ['em','Sao ông không giảng cho họ?'],
   ['coc','…Vì ta sợ họ cũng giỏi như ta. Thôi, em lo việc của em đi. Còn ba câu đố nữa đấy.']],
  close:[
   ['ke','Trạng nguyên về làng trên lưng Ba sừng. Đứa trẻ nào cũng chạy theo hỏi, và em trả lời từng đứa.'],
   ['trong','Tùng! Tùng!'],
   ['coc','Ta nghe trống kêu hai tiếng. Ngày ta về làng năm ấy, nó không kêu tiếng nào.'],
   ['ke','Vành Mái Đình sáng trọn. Ngoài bờ suối vang lên tiếng búa máy đầu tiên.']]},
 {id:'may',name:'Tiếng máy đầu tiên',place:'Trái Đất · Thời công nghiệp',meaning:'Làm việc cùng nhau',
  open:[
   ['son','Máy chạy nhanh thật, nhưng một người không trông xuể. Người canh lửa, người tra dầu, người ghi sổ.'],
   ['may','Mỗi người một việc, và ai cũng biết việc của người bên cạnh.'],
   ['coc','Nghe như một bài trống có nhiều tay đánh vậy.']],
  close:[
   ['son','Bánh răng to quay được là nhờ bánh răng nhỏ không bỏ việc.'],
   ['ke','Một nửa Vành Máy đã sáng. Đường ra bến tàu đang chờ những kiện hàng đầu tiên.']]},
 {id:'hang',name:'Con đường hàng hóa',place:'Trái Đất · Thời công nghiệp',ring:5,meaning:'Giữ lời hứa',
  open:[
   ['may','Các làng bên gửi thư hỏi mua hàng. Mình hứa ngày nào thì phải giao đúng ngày ấy.'],
   ['mam','Tớ chở! Tớ hứa thì tớ làm.'],
   ['coc','Lời hứa cũng là một món hàng. Giao thiếu một lần, người ta nhớ mười năm.']],
  close:[
   ['ke','Chuyến hàng cuối cùng tới nơi trước khi trời mưa. Người nhận gửi lại một lá thư cảm ơn.'],
   ['trong','Tùng! Tùng! Tùng!'],
   ['coc','Vành Máy sáng rồi. Tiếng trống bây giờ vang tới tận làng bên.']]},
 {id:'nho',name:'Ký ức của làng',place:'Trái Đất · Thời thông tin',meaning:'Tìm cho ra sự thật',
  open:[
   ['thu','Bà kể chuyện trống câm cho máy ghi. Nhưng mỗi người trong làng lại nhớ một kiểu.'],
   ['may','Mình nên hỏi nhiều người, rồi đối chiếu với dấu vết còn lại.'],
   ['em','Có người nói đêm ấy họ thấy Trạng Cóc ngồi một mình cạnh trống.'],
   ['coc','…Ta có ngồi đó. Khi nào tìm đủ dấu vết, em hãy hỏi lại ta.']],
  close:[
   ['ke','Trong kho tư liệu có một tờ giấy cũ: “Bài giảng của Trạng. Không cho ai xem.”'],
   ['em','Chữ này là của ông à?'],
   ['coc','Để ta kể… nhưng chưa phải hôm nay. Ta cần thêm can đảm.']]},
 {id:'goi',name:'Lời gọi từ bầu trời',place:'Trái Đất · Thời thông tin',ring:6,meaning:'Lắng nghe',
  open:[
   ['son','Kính thiên văn bắt được tín hiệu lạ. Thình… thình… Nghe như có ai gõ nhịp.'],
   ['may','Một tiếng từ Mặt Trăng. Một tiếng từ Sao Hỏa.'],
   ['coc','Phải rồi! Trống đồng có ba chiếc dùi. Đêm trống câm, hai chiếc bay mất lên trời.']],
  close:[
   ['ke','Cả làng góp vật liệu cho đoàn khảo sát. Không ai hỏi mình được phần gì.'],
   ['trong','Tùng! Tùng! Tùng! Tùng!'],
   ['coc','Vành Sóng sáng. Lần đầu tiên làng mình lắng nghe một nơi xa đến thế.']]},
 {id:'tau',name:'Con tàu đầu tiên',place:'Trái Đất · Kỷ nguyên liên hành tinh',ring:7,meaning:'Can đảm',
  open:[
   ['mam','Tàu này đi thật hả? Tớ gói thêm cà rốt nhé.'],
   ['ba','Grừ! Ụt ụt!'],
   ['em','Ba sừng cũng muốn đi.'],
   ['coc','Can đảm không phải là không sợ. Là sợ mà vẫn đi, vì có người đang chờ mình.']],
  close:[
   ['ke','Lửa phụt sáng cả bến. Làng nhỏ dần thành một chấm xanh.'],
   ['ke','Vành cuối cùng sáng lên. Đủ tám vành! Nhưng trống vẫn chưa hát, vì còn thiếu hai chiếc dùi.']]},
 {id:'trang2',name:'Chú Cuội trên Mặt Trăng',place:'Mặt Trăng',beat:0,meaning:'Trung thực',
  open:[
   ['cuoi','Khách! Lâu lắm mới có khách! Chú là Cuội, giữ gốc đa này. Dùi trống hả? Chú… chú không thấy.'],
   ['em','Chú Cuội ơi, sau gốc đa có gì sáng thế?'],
   ['cuoi','Ấy! Thôi được. Chú sợ đưa dùi rồi các cháu về mất, chú lại một mình.'],
   ['em','Vậy bọn cháu dựng làng ở đây. Chú sẽ có hàng xóm.']],
  close:[
   ['cuoi','Dùi đây. Từ nay chú nói thật luôn: chú thích có các cháu ở đây lắm.'],
   ['ke','Dùi Trăng mát như nước suối. Gõ nhẹ vào đá cũng nghe tiếng ngân.'],
   ['coc','Nói thật khó hơn giải mười câu đố. Cuội làm được rồi. Đến lượt ta cũng phải làm thôi.']]},
 {id:'hoa',name:'Lò lửa Sao Hỏa',place:'Sao Hỏa',beat:1,meaning:'Làm sai thì sửa',
  open:[
   ['lua','Cô là thợ đúc. Dùi trống rơi xuống đây bị nứt. Cô đúc lại chín lần, hỏng cả chín.'],
   ['em','Chín lần hỏng thì cô biết được chín điều không nên làm rồi.'],
   ['lua','Ha! Đúng là dân Làng Trạng. Dựng lò ở đây với cô, ta đúc lần thứ mười.']],
  close:[
   ['lua','Lần thứ mười! Dùi không nứt nữa. Mang về đi, kẻo trống đợi.'],
   ['coc','Ta có điều này phải nói với cả làng. Ta sẽ nói trước mặt trống.']]},
 {id:'vang',name:'Tiếng trống ba thế giới',place:'Trái Đất, Mặt Trăng, Sao Hỏa',beat:2,meaning:'Điều mình biết là để cho đi',
  open:[
   ['coc','Đêm trống câm là lỗi của ta. Ta biết nhiều mà giấu hết, sợ người khác giỏi bằng mình. Trống chỉ kêu khi người ta dạy nhau.'],
   ['coc','Từ đó ta không dám đưa lời giải nữa. Ta chỉ biết ra câu đố, mong có người tự tìm ra và giảng lại cho nhau.'],
   ['em','Em thích câu đố của ông. Nhờ thử sai mà em nhớ lâu.'],
   ['coc','Cảm ơn em. Vậy ta làm việc cuối cùng nhé: ba làng cùng góp sức, cùng đánh một hồi trống.']],
  close:[
   ['ke','Trái Đất đánh tiếng đầu. Mặt Trăng đáp lại. Sao Hỏa gõ tiếng thứ ba.'],
   ['trong','Tùng! Tùng! Tùng! Tùng! Tùng!'],
   ['ke','Ngôi sao giữa mặt trống bừng sáng. Người ở ba thế giới cùng nhớ ra một điều hay, rồi quay sang kể cho người bên cạnh.'],
   ['coc','Ta mở lớp ở sân đình đây. Bài giảng của Trạng, ai cũng được xem!'],
   ['ba','Grừừừ!'],
   ['coc','Còn em, từ nay em là Người giữ trống. Trống sẽ không câm nữa, chừng nào em còn hỏi, còn thử và còn chỉ cho bạn.']]}
];
export const truths=[
 'Trống đồng Đông Sơn là vật có thật. Trống Sao Vàng tìm thấy ở Thanh Hóa có tuổi hơn 2.000 năm. Giữa mặt trống là mặt trời 12 tia, quanh đó là 11 vành hoa văn, trên mặt gắn 4 tượng cóc.',
 'Chú Cuội ngồi gốc đa trên cung trăng là chuyện cổ tích. Trên Mặt Trăng thật không có không khí và không có cây.',
 'Sao Hỏa có màu đỏ vì đất đá ở đó chứa nhiều sắt đã gỉ.',
 'Trạng Cóc, Ba sừng, cô Lửa và những làng ở ngoài Trái Đất trong game là chuyện tưởng tượng.'
];
