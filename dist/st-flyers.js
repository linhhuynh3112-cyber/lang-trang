import {icon} from './icons.js';
import {choice,inOrder} from './station-rules.js';
// First steps past Movers. Grammar names are for the grown-up; children meet
// the pattern in a scene, rebuild it, then use it about themselves.
const wordsOf=s=>s.replace(/([.?!,])/g,'').split(' ');
const build=(d,vi,line,why)=>{const parts=wordsOf(line);return {...inOrder(d,'Put the words in order.',parts.map(text=>({text})),why,'Tìm từ mở đầu câu trước, rồi đến động từ.',{vi:'Xếp thành câu: '+vi,words:true}),accept:[line]};};
const type=(line,vi,answers,why,hint)=>({type:'input',prompt:line.replace('____','…'),vi,answers,explain:why,hint});
const talk=(prompt,vi,cues,model)=>({type:'speak',prompt,vi,cues,model,say:[['Teacher',prompt]],hint:'Dùng mẫu câu vừa luyện.',explain:'Dùng được mẫu câu mới rồi!'});
// pack: art, picks [passage, right, wrong[], why], lines [vi, sentence], blanks, speak
const pack=p=>d=>[
 ...d.some(p.picks,3).map(([line,right,wrong,why])=>choice(d,p.ask||'Choose the right words.',right,wrong,why,p.hint,{vi:p.vi,passage:line,art:p.art})),
 ...d.some(p.lines,2).map(([vi,line])=>build(d,vi,line,`Câu đúng: “${line}”`)),
 ...d.some(p.blanks,2).map(([line,answers,why])=>type(line,'Viết từ còn thiếu.',answers,why,p.hint)),
 talk(...p.speak)
];
const packs={
 plan:{vi:'Kế hoạch và dự đoán: be going to, will.',hint:'Đã có kế hoạch: am, is, are going to. Dự đoán tương lai xa: will.',picks:[
  ['Mum has bought the tickets. We ____ the museum tomorrow.','are going to visit',['visited','is going to visit','going to visit'],'Đã mua vé nên đây là kế hoạch: “are going to visit”.'],
  ['Look! That boy is running too fast. He ____!','is going to fall',['are going to fall','falls yesterday','going fall'],'Nhìn thấy dấu hiệu rõ ràng: “is going to fall”.'],
  ['In the future, robots ____ all the cooking.','will do',['did','will doing','does'],'Dự đoán về tương lai: “will” và động từ nguyên thể.'],
  ['____ you going to play tennis this afternoon?','Are',['Do','Is','Did'],'Câu hỏi với “you” bắt đầu bằng “Are”.']],
  lines:[['Chúng tớ sắp đi cắm trại.','We are going to go camping'],['Cậu định làm gì tối nay?','What are you going to do tonight'],['Ngày mai trời sẽ nắng.','It will be sunny tomorrow'],['Chị tớ định học nấu ăn.','My sister is going to learn to cook']],
  blanks:[['I ____ going to write a letter to my friend.',['am',"'m"],'“I” đi với “am”.'],['One day, people ____ live on another planet.',['will'],'Dự đoán về tương lai dùng “will”.'],['They are going ____ paint their bedroom.',['to'],'Mẫu câu là “going to” và động từ.']],
  speak:['What are you going to do this weekend?','Nói hai kế hoạch của em.',['I’m going to …','Then I’m going to …'],['I’m going to visit my grandmother.','Then I’m going to finish my homework.']]},
 while:{vi:'Việc đang diễn ra thì việc khác xảy đến: was, were + V-ing.',hint:'I, he, she, it dùng was. You, we, they dùng were. Động từ thêm -ing.',picks:[
  ['I ____ my teeth when I heard a strange noise.','was brushing',['were brushing','am brushing','was brush'],'Việc đang diễn ra khi nghe thấy tiếng động: “was brushing”.'],
  ['The pupils ____ when the head teacher came in.','were singing',['was singing','are singing','were sing'],'“The pupils” là nhiều người nên dùng “were singing”.'],
  ['What ____ you doing at six o’clock yesterday?','were',['was','are','did'],'Với “you” dùng “were”.'],
  ['It was raining when we ____ the cinema.','left',['leave','were leave','leaving'],'Việc xảy đến một lần dùng quá khứ đơn: “left”.']],
  lines:[['Bố đang nấu ăn thì điện thoại reo.','Dad was cooking when the phone rang'],['Chúng tớ đang bơi thì trời mưa.','We were swimming when it started to rain'],['Lúc đó cậu đang làm gì?','What were you doing then'],['Con mèo đang ngủ trên ghế.','The cat was sleeping on the chair']],
  blanks:[['She was ____ a book when the lights went out.',['reading'],'Sau “was” thêm -ing: “reading”.'],['We ____ playing chess when you called.',['were'],'“We” đi với “were”.'],['He ____ riding his bike when he saw the camel.',['was'],'“He” đi với “was”.']],
  speak:['What were you doing at eight o’clock yesterday evening?','Trả lời thật về em.',['I was …','My mum was …'],['I was reading a comic.','My mum was washing the plates.']]},
 ever:{vi:'Đã từng, vừa mới, chưa bao giờ: have, has + dạng thứ ba.',hint:'I, you, we, they dùng have. He, she, it dùng has.',picks:[
  ['____ you ever ridden a camel?','Have',['Did','Has','Are'],'Hỏi về trải nghiệm: “Have you ever …?”'],
  ['Emma has ____ her new camera. She can’t find it.','lost',['lose','losing','loses'],'“Lose, lost, lost”. Sau “has” dùng “lost”.'],
  ['We have ____ been to an island before.','never',['ever not','no','yet'],'“Never” nghĩa là chưa bao giờ.'],
  ['He has just ____ a letter to his cousin.','written',['wrote','write','writing'],'“Write, wrote, written”. Sau “has” dùng “written”.']],
  lines:[['Tớ chưa bao giờ nhìn thấy cá voi.','I have never seen a whale'],['Cậu đã làm xong bài tập chưa?','Have you finished your homework yet'],['Chị ấy vừa mới về nhà.','She has just come home'],['Chúng tớ đã đến Huế hai lần.','We have been to Hue twice']],
  blanks:[['My brother ____ already eaten all the biscuits.',['has'],'“My brother” đi với “has”.'],['Have you ever ____ to a castle?',['been'],'Hỏi trải nghiệm về nơi chốn: “been to”.'],['I have ____ my homework, so I can play now.',['finished','done'],'Sau “have” dùng dạng thứ ba: “finished” hoặc “done”.']],
  speak:['Have you ever seen a really big animal?','Kể một trải nghiệm. Chưa từng thì nói “I’ve never …”.',['Yes, I have. I saw …','No, I haven’t. I’ve never …'],['Yes, I have.','I saw an elephant at the zoo last year.']]},
 advice:{vi:'Lời khuyên và điều có thể: should, might, may, could.',hint:'Sau should, might, may, could là động từ nguyên thể, không có to.',picks:[
  ['My tooth hurts. – You ____ see a dentist.','should',['should to','are','might to'],'Lời khuyên dùng “should”, không có “to”.'],
  ['Where’s Oliver? – I’m not sure. He ____ be in the library.','might',['must not','is','mights'],'Chưa chắc nên dùng “might”.'],
  ['You ____ eat so many sweets. They’re bad for your teeth.','shouldn’t',['should','don’t should','shouldn’t to'],'Khuyên không nên làm: “shouldn’t”.'],
  ['What ____ we do this afternoon? – Let’s make a snowman!','shall',['are','did','have'],'Hỏi ý kiến cả nhóm: “What shall we do?”']],
  lines:[['Cậu nên uống nhiều nước hơn.','You should drink more water'],['Ngày mai trời có thể có tuyết.','It might snow tomorrow'],['Chúng mình có thể đi bằng tàu hoả.','We could go by train'],['Cậu không nên đi ngủ muộn.','You shouldn’t go to bed late']],
  blanks:[['You look ill. You ____ stay in bed.',['should','must'],'Lời khuyên dùng “should”.'],['I’m not sure, but I ____ go to the party.',['might','may','could'],'Chưa chắc nên dùng “might” hoặc “may”.'],['We should ____ our hands before dinner.',['wash'],'Sau “should” là động từ nguyên thể “wash”.']],
  speak:['Your friend is always tired at school. What should your friend do?','Cho bạn hai lời khuyên.',['You should …','You shouldn’t …'],['You should go to bed early.','You shouldn’t play computer games at night.']]},
 links:{vi:'Nối hai ý: if, when, before, after, where.',hint:'Đọc cả hai phần. Phần nào là điều kiện, thời gian hay nơi chốn?',picks:[
  ['____ you mix blue and yellow, you get green.','If',['Because','But','Or'],'Điều kiện luôn cho kết quả ấy: “If”.'],
  ['Brush your teeth ____ you go to bed.','before',['after','because','where'],'Đánh răng rồi mới đi ngủ: “before”.'],
  ['This is the place ____ I lost my gloves.','where',['who','when','if'],'Nói về nơi chốn: “where”.'],
  ['____ she finished her lunch, she washed the plate.','After',['Before','But','Where'],'Ăn xong rồi mới rửa: “After”.']],
  lines:[['Nếu trời lạnh thì tớ mặc áo khoác.','If it is cold I wear a coat'],['Tớ đọc sách trước khi đi ngủ.','I read a book before I go to bed'],['Đây là ngôi nhà nơi ông tớ sống.','This is the house where my grandpa lives'],['Khi chuông reo, chúng tớ vào lớp.','When the bell rings we go into class']],
  blanks:[['Plants die ____ they don’t get any water.',['if','when'],'Điều kiện: “if”.'],['Wash the fruit ____ you eat it.',['before'],'Rửa trước rồi mới ăn: “before”.'],['That’s the school ____ my mum works.',['where'],'Nơi chốn: “where”.']],
  speak:['What do you do if you feel sad?','Nói hai việc em làm.',['If I feel sad, I …','I also …'],['If I feel sad, I talk to my mum.','I also listen to music.']]},
 senses:{vi:'Trông, nghe, ngửi, nếm giống thứ gì; làm từ chất liệu gì.',hint:'Look, sound, smell, taste, feel đi với like. Chất liệu dùng made of.',picks:[
  ['Your new soap is lovely. It ____ flowers!','smells like',['smell like','sounds like','smells'],'Ngửi thấy: “smells like flowers”.'],
  ['This spoon is made ____ silver.','of',['by','with to','at'],'Nói về chất liệu: “made of”.'],
  ['Listen! That ____ an owl.','sounds like',['tastes like','sound like','looks'],'Nghe thấy: “sounds like”.'],
  ['The film made me ____. I cried at the end.','sad',['sadly','to sad','sadness'],'“Make somebody” đi với tính từ: “made me sad”.']],
  lines:[['Đám mây kia trông giống con rồng.','That cloud looks like a dragon'],['Cái hộp này làm bằng gỗ.','This box is made of wood'],['Món súp này có vị như gà.','This soup tastes like chicken'],['Âm nhạc làm tớ vui.','Music makes me happy']],
  blanks:[['This sweater is made ____ wool.',['of'],'Chất liệu: “made of wool”.'],['Your idea ____ great! Let’s do it.',['sounds'],'Nghe thấy hay: “sounds great”.'],['He looks ____ his father. They have the same nose.',['like'],'Trông giống ai: “look like”.']],
  speak:['Choose one thing near you. What does it look like and what is it made of?','Tả một đồ vật gần em.',['It looks like …','It’s made of …'],['It looks like a small box.','It’s made of plastic.']]}
};
// Flyers-stage vocabulary by topic: word, picture, clue.
const vocab=[
 ['castle','🏰','A king or queen might live in this very old building.'],['desert','🏜️','This place is very hot and dry, and there is a lot of sand.'],['museum','🏛️','You can see very old things in this building.'],['astronaut','👩‍🚀','This person flies into space.'],['pilot','👨‍✈️','This person flies a plane.'],['mechanic','👩‍🔧','This person repairs cars.'],
 ['scissors','✂️','You use these to cut paper.'],['envelope','✉️','You put a letter in this before you send it.'],['suitcase','🧳','You put your clothes in this when you go on holiday.'],['umbrella','☂️','This keeps you dry when it rains.'],['fork','🍴','You use this to put food in your mouth. It isn’t a spoon.'],['honey','🍯','This is sweet and yellow, and bees make it.'],
 ['camel','🐫','This animal can live in the desert without water for many days.'],['octopus','🐙','This sea animal has eight arms.'],['butterfly','🦋','This insect has big beautiful wings.'],['swan','🦢','This is a big white bird with a long neck.'],['eagle','🦅','This large bird can see very small animals from high in the sky.'],['key','🔑','You need this to open a locked door.']
];
function vocabulary(d){
 const six=d.some(vocab,6),pic=([text,art])=>({text,art});
 return [...six.slice(0,3).map(w=>choice(d,w[2],pic(w),d.some(vocab.filter(x=>x!==w),3).map(pic),`Đây là “${w[0]}”.`,'Tìm từ chỉ nơi chốn, con vật, người hay đồ dùng.',{vi:'Chọn tranh hợp với lời tả.'})),
  ...six.slice(3).map(w=>({type:'input',prompt:w[2],vi:`Từ này bắt đầu bằng “${w[0][0]}” và có ${w[0].length} chữ cái.`,answers:[w[0]],explain:`Từ cần viết là “${w[0]}”.`,hint:`Hai chữ cái đầu là “${w[0].slice(0,2)}”.`}))];
}
const st=(name,note,art,build)=>({name,note,art,build});
export const flyers={id:'flyers',title:'Cầu sang Flyers',kicker:'Bảy nhịp cầu đưa em từ A1 Movers sang mẫu câu của A2 Flyers.',look:'movers flyers',token:icon('medal'),tokenName:'huy hiệu',
 foot:'Nên đi cầu này khi em đã quen phần lớn Trạm Movers.',
 stages:[st('Kế hoạch ngày mai','going to, will','🗓️',pack(packs.plan)),st('Lúc ấy đang làm gì?','was và were + V-ing','⏰',pack(packs.while)),st('Em đã từng chưa?','have, has + dạng thứ ba','🌍',pack(packs.ever)),
  st('Lời khuyên cho bạn','should, might, could','💡',pack(packs.advice)),st('Nối hai ý','if, when, before, after, where','🔗',pack(packs.links)),st('Năm giác quan','look like, made of','👃',pack(packs.senses)),st('Từ mới Flyers','Nơi chốn, nghề, con vật, đồ dùng','🎒',vocabulary)]};
