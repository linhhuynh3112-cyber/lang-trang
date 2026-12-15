// Original Grade 4 texts. Each purpose is also a distractor in every other scene.
import {hash,random} from './question-bank.js';

const exhibition=[
 ['Để tranh không bị ướt.',[
  ['Mưa hắt qua cửa sổ. Lan vội khép cửa bên dãy tranh.','Cửa đóng sẽ chặn những hạt mưa hắt vào tranh.'],
  ['Mấy giọt nước từ mái lá rơi xuống sát góc tranh. Lan dời giá tranh vào giữa phòng.','Giữa phòng cách xa chỗ mái dột nên nước sẽ không rơi vào tranh.']]],
 ['Để tranh không bị gió cuốn.',[
  ['Gió từ bờ đê thổi về làm các góc tranh lật lên. Lan kẹp cả bốn góc tranh vào bảng.','Kẹp chặt bốn góc giúp giữ tờ tranh trên bảng khi gió thổi.'],
  ['Một cơn gió làm tờ tranh trượt trên bàn. Lan đặt hai viên sỏi lên mép giấy.','Sức nặng của sỏi giữ tờ giấy lại khi gió thổi.']]],
 ['Để các em nhỏ nhìn rõ tranh.',[
  ['Mấy em lớp Một kiễng chân mà vẫn chỉ thấy mép dưới của tranh. Lan treo tranh xuống thấp hơn.','Các em phải kiễng chân vì tranh ở quá cao. Hạ tranh xuống giúp các em nhìn thấy cả bức.'],
  ['Các em mẫu giáo đứng sau các anh chị, chỉ thấy lưng áo. Lan mời các em lên hàng đầu.','Ở hàng đầu, các em không còn bị các anh chị đứng trước che mất tranh.']]],
 ['Để khách biết ai đã vẽ tranh.',[
  ['Hai vị khách muốn gặp người vẽ bức Đầm sen. Lan viết tên từng bạn lên thẻ rồi đặt bên tranh của bạn ấy.','Thẻ tên bên mỗi bức giúp khách tìm đúng người vẽ.'],
  ['Bác Hoa thích bức Chợ quê mà chẳng biết khen bạn nào. Lan mời các bạn kí tên vào góc tranh của mình.','Chữ kí trên mỗi bức cho bác Hoa biết tác giả là bạn nào.']]]
];

export function grade4Reading(q,seed,serial,places,people){
 const rng=random(hash('reading|'+seed+'|'+serial));
 const pick=list=>list[Math.floor(rng()*list.length)];
 const options=[...q.options],slot=options.indexOf(q.answer);
 if(q.difficulty!=='advanced'){
  const pool=places.filter(place=>place!==q.answer);
  for(let i=0;i<options.length;i++)if(i!==slot)options[i]=pool.splice(Math.floor(rng()*pool.length),1)[0];
  const who=pick(people),when=pick(['Sáng nay','Chiều qua','Hôm qua','Sau giờ học']);
  const goods=pick(['một hộp bút','một giỏ hoa','mấy chiếc đèn giấy','một tập tranh']);
  return {...q,options,prompt:`${who} đã mang đồ đến đâu?`,retry:'Em hãy tìm câu kể việc mang đồ rồi đánh dấu nơi bạn đến.',
   passage:`${when}, ${who} mang ${goods} đến ${q.answer}. Các bạn cảm ơn ${who} rồi cùng trang trí gian hàng.`,
   hint:'Đọc câu đầu. Từ ngữ nào sau chữ “đến” chỉ nơi bạn mang đồ tới?',
   explain:`“${goods}” là đồ vật. Cụm “đến ${q.answer}” cho biết nơi ${who} mang đồ tới.`};
 }
 const [answer,texts]=pick(exhibition),[scene,explain]=pick(texts);
 const pool=exhibition.map(([reason])=>reason).filter(reason=>reason!==answer);
 for(let i=0;i<options.length;i++)options[i]=i===slot?answer:pool.splice(Math.floor(rng()*pool.length),1)[0];
 return {...q,options,answer,explain,passage:'Lớp Lan bày tranh ở hội làng. '+scene,
  prompt:'Lan làm vậy để làm gì?',retry:'Em thử tìm một chi tiết trong đoạn ủng hộ đáp án vừa chọn.',
  hint:'Đọc lại điều xảy ra trước khi Lan hành động. Việc Lan làm giúp giải quyết điều gì?'};
}
