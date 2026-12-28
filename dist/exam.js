// Exam papers and the three-horn's daily jobs. Built from the second-term
// games plus one thing this child has stumbled on before.
import {choice,dice} from './station-rules.js';
import {hash} from './question-bank.js';
import {bakery,stall,census} from './st-math.js';
import {train4} from './st-vi.js';
import {nature} from './st-khoa.js';
import {journey} from './st-sudia.js';
import {jobs} from './helping.js';
import {generate,SKILLS} from './questions.js';

const parts={math:'Toán pháp',vi:'Văn bài',en:'Tiếp sứ thần · Tiếng Anh',khoa:'Cách trí · Khoa học',sudia:'Sử và Địa',old:'Điều em từng vấp'};
const papers=[
 [['math',stall,6],['vi',train4,0],['math',stall,3],['en'],['vi',train4,1],['en']],
 [['math',bakery,4],['vi',train4,2],['math',census,1],['en'],['vi',train4,3],['math',bakery,2],['en']],
 [['math',bakery,5],['vi',train4,6],['khoa',nature,5],['en'],['math',bakery,6],['sudia',journey,null],['vi',train4,5],['en']]
];
function stumbled(s,d,seed){
 const log=Object.entries(s.practiceLog||{}).filter(([id,r])=>r.outcome!=='first'&&SKILLS[r.subject]?.some(k=>k.id===id));
 for(const [id,r] of d.shuffle(log)){
  const q=generate(r.subject,seed,r.serial+7,1,id);
  if(q.options?.length>2&&q.options.includes(q.answer))return {...choice(d,q.prompt,q.answer,q.options.filter(o=>o!==q.answer),q.explain,q.hint,q.passage?{passage:q.passage}:{}),part:parts.old};
 }
 return null;
}
export function paper(s,n){
 const seed=hash(['thi',s.seed,n,s.road?.tries||0].join('|')),d=dice(seed);
 const talk=d.shuffle(Object.values(jobs)).flatMap(j=>d.some(j.en,1));
 const steps=papers[n].map(([k,game,i])=>{
  if(k==='en')return {...talk.pop()(d),part:parts.en};
  const stage=game.stages[i??d.n(0,game.stages.length-1)];
  return {...d.p(stage.build(d).filter(x=>!x.say&&x.type!=='speak'&&x.type!=='write')),part:parts[k]};
 });
 const old=stumbled(s,d,seed);
 return old?[...steps,old]:steps;
}

const num=(prompt,n,explain,hint)=>({type:'input',prompt,answers:[String(n)],numeric:true,explain,hint,retry:'Chưa khớp. Em tính lại từng bước nhé.'});
const order=(d,prompt,sentence,vi)=>{const list=sentence.split(' '),mix=d.shuffle(list.map((_,i)=>i));if(mix.every((v,i)=>v===i))mix.reverse();return {type:'order',words:true,prompt,vi,items:mix.map(i=>({text:list[i]})),answer:list.map((_,i)=>mix.indexOf(i)),accept:[sentence],explain:sentence+'.',hint:'Lệnh bắt đầu bằng động từ.'};};
const books=[
 ['Sáng nay NAME bỏ nửa máng cỏ. Nó cứ dụi sừng vào gốc đa. Bác Tư soi thấy một cái dằm nhỏ kẹt cạnh sừng trái.','Vì sao NAME bỏ ăn?','Có cái dằm kẹt cạnh sừng',['Cỏ hôm nay bị ướt','Nó không thích bác Tư','Nó đã ăn no từ đêm qua'],'Trong sổ, bác Tư tìm thấy cái dằm ngay sau khi nó dụi sừng.'],
 ['Trời nồm, nền chuồng ướt. NAME không chịu nằm, đứng ngủ gật suốt trưa. Mầm rải thêm rơm khô, lát sau nó nằm xuống ngáy khò khò.','NAME cần gì để ngủ?','Một chỗ nằm khô ráo',['Một bữa ăn nữa','Một bạn chơi cùng','Một bài hát ru'],'Rải rơm khô xong thì nó nằm xuống ngủ ngay.'],
 ['Tiếng trống đình vang lên, NAME giật mình lùi ba bước. Mực gõ nhẹ rồi to dần. Đến lần thứ năm, NAME gật gù theo nhịp.','Mực đã giúp NAME bằng cách nào?','Cho nó làm quen từ nhỏ tới to',['Giấu cái trống đi','Dắt nó ra khỏi làng','Bịt tai nó lại'],'Mực gõ nhẹ trước rồi to dần để nó quen tiếng trống.'],
 ['Chiều nay NAME kéo cày hết bốn luống. Nó thở phì phò, lưỡi thè ra, nhìn mãi về phía ao.','NAME đang muốn gì nhất?','Uống nước và nghỉ',['Cày thêm bốn luống','Đi ngủ đêm','Đấu sừng với trâu'],'Thở phì phò và nhìn về phía ao cho biết nó khát và mệt.']
];
const care={
 feed:[
  (d,name)=>{const b=d.p([2,4]),k=2,a=d.n(1,b-1),c=d.n(1,b*k-a*k-1||1);return num(`Buổi sáng ${name} ăn ${a}/${b} giỏ dương xỉ, buổi chiều ăn ${c}/${b*k} giỏ. Cả ngày ăn …/${b*k} giỏ.`,a*k+c,`${a}/${b} = ${a*k}/${b*k}. ${a*k}/${b*k} + ${c}/${b*k} = ${a*k+c}/${b*k}.`,`Đổi ${a}/${b} ra mẫu số ${b*k}.`);},
  (d,name)=>{const b=d.p([4,6,8]),k=d.n(3,7),a=d.n(2,b-1);return num(`Khẩu phần của ${name} là ${b*k} kg lá mỗi ngày. Bữa sáng cho ăn ${a}/${b} khẩu phần. Cần mấy ki-lô-gam lá?`,a*k,`${b*k} : ${b} × ${a} = ${a*k} kg.`,`Chia ${b*k} thành ${b} phần bằng nhau.`);},
  (d,name)=>{const e=d.n(6,14),a=d.n(3,5),b=d.n(6,9);return num(`${a} ngày ${name} ăn hết ${a*e} kg lá. ${b} ngày như thế ăn hết mấy ki-lô-gam?`,b*e,`Một ngày ăn ${a*e} : ${a} = ${e} kg. ${b} ngày ăn ${e} × ${b} = ${b*e} kg.`,'Tìm số lá ăn trong một ngày trước.');},
  (d,name)=>{const m=d.n(20,40),t=d.n(1,4);return num(`Ba ngày ${name} ăn ${m-t} kg, ${m+t} kg và ${m} kg lá. Trung bình mỗi ngày ăn mấy ki-lô-gam?`,m,`(${m-t} + ${m+t} + ${m}) : 3 = ${m}.`,'Cộng ba số rồi chia cho 3.');}
 ],
 read:books.map(([text,ask,right,wrong,why])=>(d,name)=>choice(d,ask.replaceAll('NAME',name),right,wrong,why,'Đọc lại câu cuối của trang sổ.',{passage:text.replaceAll('NAME',name)})),
 train:[
  d=>order(d,'Xếp thành lệnh tiếng Anh.','Walk slowly to the river','Đi chậm rãi tới bờ sông.'),
  d=>order(d,'Xếp thành lệnh tiếng Anh.','Carry the basket to the market','Chở cái thúng tới chợ.'),
  d=>order(d,'Xếp thành lệnh tiếng Anh.','Wait here and be quiet','Đợi ở đây và giữ im lặng.'),
  d=>choice(d,'Khách nói: “Your dinosaur is ___ than my buffalo!”','bigger',['big','biggest','more big'],'So sánh hơn của big là bigger.','Câu có “than”.'),
  d=>choice(d,'Muốn nó dừng lại, em nói gì?','Stop, please!',['Run faster!','Turn left!','Come here!'],'Stop nghĩa là dừng lại.','Tìm từ nghĩa là dừng.')
 ]
};
export function careSteps(s,kind,name){
 const d=dice(hash(['cham',s.seed,s.dino.care,kind].join('|')));
 return d.some(care[kind],2).map(make=>make(d,name));
}
