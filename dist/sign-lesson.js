// Self-authored scenes. Reading for details, no credit towards mastery.
export const signs={
 grade:4,subject:'vi',lesson:'T2 B3',skill:'vi-reading',level:1,
 places:['cây bàng','ao sen'],roofs:['đỏ','xanh'],
 visits:[
  {who:'Mầm',clues:['cây bàng','mái đỏ'],
   distractors:[['hạt giống', 'là món quà'], ['hai nhà', 'chỉ cho biết số nhà']],
   note:'Tớ mang hạt giống cho bà. Qua cây bàng có hai nhà. Bà chờ dưới mái đỏ.',place:1,roof:1,end:'Bà cùng Mầm gieo luống cải đầu tiên.'},
  {who:'Vừng',clues:['ngói đỏ','hoa sen nở trên mặt nước'],
   distractors:[['súp', 'là món quà'], ['cho ông', 'cho biết người nhận']],
   hint:'Hoa nở trên mặt nước. Em thấy hoa ở lối nào? Đọc câu đầu để tìm màu mái.',
   note:'Nhà ông lợp ngói đỏ. Tớ mang súp tới cho ông theo lối có hoa sen nở trên mặt nước.',place:2,roof:1,end:'Ông đón bát súp nóng bên ao.'},
  {who:'Mực',clues:['mái xanh','ao sen'],
   distractors:[['trả sách', 'là việc Mực làm'], ['tìm mái nhà', 'chưa cho biết màu mái']],
   note:'Tớ trả sách ở nhà mái xanh. Muốn tới đó, hãy đi qua ao sen rồi mới tìm mái nhà nhé!',place:2,roof:2,end:'Cô nhận lại sách và cho Mực mượn một tập truyện.'},
  {who:'Mây',clues:['cây bàng','cùng màu với lá cây'],
   distractors:[['mang diều', 'là việc Mây làm'], ['Bạn tớ', 'chỉ người Mây muốn gặp']],
   hint:'Mây không nêu tên màu. Em hãy so từng mái với màu lá trên cây bàng.',
   note:'Tớ mang diều qua cây bàng. Bạn tớ ở ngôi nhà có mái cùng màu với lá cây.',place:1,roof:2,end:'Hai bạn rủ nhau ra đồng thả diều.'},
  {who:'Mực',clues:['mái đỏ','cây bàng'],
   distractors:[['trả vở', 'là việc Mực làm'], ['cho bạn', 'cho biết người nhận']],
   note:'Tớ tìm nhà mái đỏ. Để trả vở cho bạn, tớ còn phải đi qua cây bàng nữa.',place:1,roof:1,end:'Bạn nhận vở và cùng Mực vẽ tranh.'},
  {who:'Mây',clues:['ao sen','màu quả cà chua chín đỏ'],
   distractors:[['diều rách', 'là vật cần sửa'], ['bác thợ', 'là người sửa diều']],
   hint:'Mây so màu ngói với một quả chín. Tìm từ tả màu của quả ấy.',
   note:'Tớ mang diều rách theo lối qua ao sen. Nhà bác thợ lợp ngói màu quả cà chua chín đỏ.',place:2,roof:1,end:'Bác thay nan tre rồi vá cánh diều.'},
  {who:'Vừng',clues:['mái xanh','cây bàng'],
   distractors:[['Bát chè', 'là món quà'], ['Cây nào', 'là câu hỏi, chưa nêu tên cây']],
   note:'Bát chè này dành cho nhà mái xanh. Cây nào chỉ lối nhỉ? À, cây bàng ông trồng!',place:1,roof:2,end:'Vừng chia chè cho các bạn dưới tán bàng.'},
  {who:'Mầm',clues:['ao sen','mái xanh'],
   distractors:[['đổi hạt giống', 'là việc Mầm làm'], ['Đừng đi', 'chưa cho biết nên đi lối nào']],
   hint:'Đọc từ “Đừng”. Lối nào Mầm muốn tránh? Còn lại lối nào?',
   note:'Đừng đi qua cây bàng nhé! Hãy men theo ao sen tới nhà mái xanh để đổi hạt giống.',place:2,roof:2,end:'Mầm đổi được hạt bí để trồng bên giàn.'}
 ]
};

// A second telling of each visit. Keep the missing detail out of the opening line.
export const dialogues=[
 {line:'Bà chờ tớ ở nhà mái đỏ sau cây bàng. Tớ mang hạt tới gieo.',need:'ready'},
 {line:'Tớ mang súp qua chỗ hoa sen nở trên mặt nước.',need:'roof',reply:'Ông ở nhà lợp ngói đỏ.'},
 {line:'Tớ đem sách trả cho cô ở nhà mái xanh.',need:'place',reply:'Đi men theo ao sen nhé!'},
 {line:'Tớ đem diều đến nhà bạn. Đi qua cây bàng nhé!',need:'roof',reply:'Mái nhà cùng màu với lá cây.'},
 {line:'Tớ trả vở cho bạn ở nhà mái đỏ.',need:'place',reply:'Đừng đi qua ao sen. Đi lối cây bàng nhé!'},
 {line:'Bác thợ vá diều ở nhà mái đỏ bên ao sen.',need:'ready'},
 {line:'Tớ mang chè qua cây bàng ông trồng.',need:'roof',reply:'Tìm nhà mái xanh nhé!'},
 {line:'Tớ đến nhà mái xanh để đổi hạt bí.',need:'place',reply:'Lối có hoa sen nở trên mặt nước đấy.'}
];
