// A1 Movers grammar, then a first step towards A2 Flyers. All sentences are our own.
const made=(prompt,answer,wrong,explain,hint,passage)=>({prompt,answer,wrong,explain,hint,passage});
const names=['Anna','Ben','Clare','Daisy','Jack','Lily','Paul','Peter','Sally','Vicky'];
const fill='Em hãy chọn từ hoặc cụm từ đúng để điền vào chỗ trống.';
// Every row: sentence with ____, answer, three wrong answers, why, second sentence for the harder task.
const row=(line,answer,wrong,why,context)=>({line,answer,wrong,why,context});
const sets={
 'en-relative':['Who, which, where trong câu',1,'Movers','Nhìn từ đứng ngay trước chỗ trống: người, đồ vật hay nơi chốn?',[
  row('The woman ____ drives our bus is very kind.','who',['which','where','what'],'“The woman” là người nên dùng “who”.','This is about a person.'),
  row('This is the park ____ we play football.','where',['who','which','what'],'“The park” là nơi chốn, ở đó các bạn chơi bóng, nên dùng “where”.','We play there every Saturday.'),
  row('A torch is a thing ____ helps you see at night.','which',['who','where','when'],'“A thing” là đồ vật nên dùng “which”.','It is small and it needs a battery.'),
  row('The boy ____ won the race is my cousin.','who',['which','where','what'],'“The boy” là người nên dùng “who”.','He runs every morning.'),
  row('A hospital is a place ____ doctors and nurses work.','where',['who','which','what'],'“A place” là nơi chốn nên dùng “where”.','People go there when they are ill.'),
  row('I like the kite ____ has a long red tail.','which',['who','where','when'],'“The kite” là đồ vật nên dùng “which”.','It is the biggest one in the sky.')]],
 'en-must':['Must, have to, had to',1,'Movers','Xem câu nói về hiện tại hay quá khứ, chủ ngữ là ai.',[
  row('You ____ be quiet in the library.','must',['must to','are','has to'],'Sau “must” là động từ nguyên thể, không có “to”.','Other people are reading.'),
  row('My sister ____ wear a uniform at her school.','has to',['have to','has','must to'],'“My sister” là một người nên dùng “has to”.','All the pupils there have the same clothes.'),
  row('We ____ go home early yesterday because it rained.','had to',['have to','must','has to'],'“Yesterday” là quá khứ nên dùng “had to”.','There was a big storm.'),
  row('I ____ clean my room before I can play.','have to',['has to','had','must to'],'Với “I” dùng “have to”.','My toys are on the floor.'),
  row('You ____ run near the swimming pool.','must not',['must','not must','do not'],'“Must not” nghĩa là không được phép làm.','The floor is wet and it is not safe.')]],
 'en-when':['At, on, in với thời gian',0,'Movers','Giờ dùng “at”, ngày dùng “on”, tháng, mùa, buổi dùng “in”.',[
  row('Our music lesson starts ____ ten o’clock.','at',['on','in','to'],'Trước giờ dùng “at”.','Please do not be late.'),
  row('We go swimming ____ Saturday.','on',['at','in','of'],'Trước tên ngày trong tuần dùng “on”.','The pool is near our house.'),
  row('My birthday is ____ March.','in',['on','at','to'],'Trước tên tháng dùng “in”.','I always have a party.'),
  row('Grandpa waters the plants ____ the morning.','in',['on','at','of'],'Ta nói “in the morning”.','Then he has his breakfast.'),
  row('The baby often wakes up ____ night.','at',['on','in','to'],'Ta nói “at night”.','Mum is very tired.')]],
 'en-adverb':['Trạng từ chỉ cách làm',1,'Movers','Từ cần điền tả cách làm việc, thường kết thúc bằng -ly.',[
  row('The tortoise walks very ____.','slowly',['slow','slower','slowest'],'“Slowly” tả cách đi. “Slow” dùng để tả đồ vật, con vật.','It takes a long time to cross the garden.'),
  row('Please close the door ____. The baby is sleeping.','quietly',['quiet','quieter','quietest'],'“Quietly” tả cách đóng cửa.','We must not wake her up.'),
  row('Daisy plays the piano very ____.','well',['good','better than','goodly'],'Trạng từ của “good” là “well”.','Everyone likes to listen.'),
  row('He carried the eggs ____.','carefully',['careful','more careful','carefuller'],'“Carefully” tả cách mang trứng.','He did not break any of them.'),
  row('The children laughed ____ at the clown.','loudly',['loud','louder','loudest'],'“Loudly” tả cách cười.','We could hear them in the street.')]],
 'en-joining':['And, but, or, because, so',1,'Movers','Hai phần của câu có quan hệ gì: thêm ý, trái ý, lựa chọn, lí do hay kết quả?',[
  row('I wore my coat ____ it was cold.','because',['so','but','or'],'Trời lạnh là lí do nên dùng “because”.','There was snow outside.'),
  row('It was raining, ____ we took an umbrella.','so',['because','but','or'],'Mang ô là kết quả của trời mưa nên dùng “so”.','We did not want to get wet.'),
  row('I like tea ____ I don’t like coffee.','but',['because','so','or'],'Hai ý trái nhau nên dùng “but”.','Coffee is too strong for me.'),
  row('Would you like soup ____ a sandwich?','or',['but','so','because'],'Chọn một trong hai nên dùng “or”.','You can only have one.'),
  row('We washed the car ____ cleaned the windows.','and',['but','or','because'],'Hai việc cùng được làm nên dùng “and”.','Dad was very happy.')]],
 'en-give':['Give me, show her, tell us',1,'Movers','Sau give, show, tell là người nhận, rồi mới đến vật.',[
  row('Can you give ____ that pencil, please?','me',['I','my','mine'],'Sau động từ dùng “me”, không dùng “I”.','I want to draw a picture.'),
  row('Grandma told ____ a funny story.','us',['we','our','ours'],'Sau động từ dùng “us”, không dùng “we”.','We all laughed.'),
  row('Ben showed ____ his new bike.','her',['she','hers','she is'],'Sau động từ dùng “her”, không dùng “she”.','Lily thought it was great.'),
  row('The teacher gave ____ some paper.','them',['they','their','theirs'],'Sau động từ dùng “them”, không dùng “they”.','The pupils wanted to make a poster.')]],
 'en-going-to':['Be going to · nền Flyers',2,'Flyers','Có đủ ba phần: am, is hoặc are, rồi going to, rồi động từ nguyên thể.',[
  row('We ____ visit our grandparents tomorrow.','are going to',['is going to','going to','are go to'],'“We” đi với “are going to”.','We have already got the tickets.'),
  row('Look at the black clouds! It ____ rain.','is going to',['are going to','going to','is go to'],'“It” đi với “is going to”.','Take your umbrella.'),
  row('I ____ make a cake for Mum’s birthday.','am going to',['is going to','going to','am go to'],'“I” đi với “am going to”.','I need some eggs and sugar.')]],
 'en-past-continuous':['Quá khứ tiếp diễn · nền Flyers',2,'Flyers','Was hoặc were, rồi động từ thêm -ing: việc đang diễn ra thì việc khác xảy đến.',[
  row('I ____ my homework when the phone rang.','was doing',['were doing','am doing','did doing'],'“I” đi với “was”, việc đang diễn ra lúc điện thoại reo.','It was my friend from school.'),
  row('They ____ in the garden when it started to rain.','were playing',['was playing','are playing','were play'],'“They” đi với “were”.','They ran inside quickly.'),
  row('She ____ a book when her brother came home.','was reading',['were reading','is reading','was read'],'“She” đi với “was”.','He opened the door very loudly.')]],
 'en-perfect':['Hiện tại hoàn thành · nền Flyers',2,'Flyers','Have hoặc has, rồi dạng thứ ba của động từ.',[
  row('I have never ____ an elephant.','seen',['saw','see','seeing'],'“See, saw, seen”. Sau “have” dùng “seen”.','I hope we can go to the zoo.'),
  row('She has just ____ her lunch.','eaten',['ate','eat','eating'],'“Eat, ate, eaten”. Sau “has” dùng “eaten”.','Her plate is empty now.'),
  row('Have you ever ____ to the mountains?','been',['went','go','be'],'Hỏi về trải nghiệm: “Have you ever been to …?”.','You can see snow there.'),
  row('He ____ already finished his picture.','has',['have','is','did'],'“He” đi với “has”.','He is going to show it to the class.')]],
 'en-should':['Should, might, will · nền Flyers',2,'Flyers','Lời khuyên dùng should, chưa chắc dùng might, dự đoán dùng will.',[
  row('You look tired. You ____ go to bed early.','should',['shouldn’t','should to','are'],'Đây là lời khuyên nên dùng “should”, sau đó là động từ nguyên thể.','You have school tomorrow.'),
  row('I’m not sure, but it ____ snow tonight.','might',['mights','must to','is'],'“I’m not sure” cho biết chưa chắc nên dùng “might”.','The sky is very grey.'),
  row('In a hundred years, people ____ live on the moon.','will',['were','did','was'],'“In a hundred years” là tương lai nên dùng “will”.','I would like to go there too.')]],
 'en-if':['Câu với if và when · nền Flyers',2,'Flyers','Nói về điều luôn đúng: cả hai phần đều ở hiện tại.',[
  row('If you heat ice, it ____ to water.','turns',['turned','turn','turning'],'Điều luôn đúng nên dùng hiện tại. “It” đi với “turns”.','You can try this in your kitchen with an adult.'),
  row('Plants die if they ____ get any water.','don’t',['didn’t','doesn’t','aren’t'],'“They” đi với “don’t” trong câu ở hiện tại.','Remember to water them.'),
  row('When it ____ dark, the street lights go on.','gets',['got','get','getting'],'“It” đi với “gets” trong câu ở hiện tại.','You can see them from my window.')]],
 'en-senses':['Look like, sound like, made of · nền Flyers',2,'Flyers','Nghĩ xem em nhìn, nghe, ngửi, nếm hay nói về chất liệu.',[
  row('This table is made ____ wood.','of',['with it','to','at'],'Nói về chất liệu: “made of wood”.','It is very strong.'),
  row('That cloud ____ a rabbit!','looks like',['look like','looks','is look like'],'Giống một con vật khi nhìn vào: “looks like a rabbit”.','Can you see its long ears?'),
  row('This soup ____ like chicken.','tastes',['taste','sounds','is taste'],'Món súp cảm nhận bằng cách nếm nên dùng “tastes like”.','Can I have some more, please?')]]
};
export const hk2En=Object.fromEntries(Object.entries(sets).map(([id,[name,rank,stage,hint,rows]])=>[id,[name,stage,rank,({p,hard})=>{
 const r=p(rows),who=p(names);
 const passage=hard?`${who} wrote two sentences.\n${r.line}\n${r.context}`:r.line;
 return made(hard?'Đọc cả hai câu rồi chọn cách điền đúng.':fill,r.answer,r.wrong,r.why,hint,passage);
}]]));
