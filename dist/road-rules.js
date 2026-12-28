// The road to Trạng: seven riddles, three exams, one young three-horned friend
// and a craft for the village. Pure rules over the save. Every step is stored
// once, so nothing on this road can be collected twice.
import {riddles} from './riddle-rules.js';
import {payReward} from './reward-bonus.js';
import {gameById} from './fest-list.js';
import {dayKey,freshDay} from './village-history.js';

export const exams=[
 {id:'huong',name:'Thi Hương',place:'trường thi của tỉnh',title:'Ông Cống',lessons:2,care:0,prize:10,final:'jugs',real:'Thi Hương là kỳ thi mở ở các địa phương. Đỗ rồi mới được đi thi tiếp ở kinh đô.'},
 {id:'hoi',name:'Thi Hội',place:'kinh đô',title:'Người trúng cách',lessons:5,care:2,prize:15,final:'ferry',real:'Thi Hội mở ở kinh đô, dành cho những người đã đỗ thi Hương.'},
 {id:'dinh',name:'Thi Đình',place:'sân điện của nhà vua',title:'Trạng nguyên',lessons:9,care:5,prize:20,final:'legs',real:'Thi Đình diễn ra ở sân điện, vua ra đề. Người đứng đầu có khoa được ban danh hiệu Trạng nguyên.'}
];
export const stops=[
 {id:'hole',kind:'riddle'},{id:'jugs',kind:'riddle'},{id:'huong',kind:'exam',n:0},
 {id:'orders',kind:'riddle'},{id:'boat',kind:'riddle'},{id:'hoi',kind:'exam',n:1},
 {id:'tones',kind:'riddle'},{id:'ferry',kind:'riddle'},{id:'legs',kind:'riddle'},{id:'dinh',kind:'exam',n:2},
 {id:'home',kind:'home'}
];
export const stopName=s=>s.kind==='riddle'?riddles[s.id].title:s.kind==='exam'?exams[s.n].name:'Vinh quy bái tổ';
const none={solved:[],passed:0,tries:0,home:false};
export const roadOf=s=>s.road||none;
const make=s=>s.road??={solved:[],passed:0,tries:0,home:false};
export const stopDone=(s,x)=>{const r=roadOf(s);return x.kind==='riddle'?r.solved.includes(x.id):x.kind==='exam'?r.passed>x.n:r.home;};
export const nextStop=s=>stops.find(x=>!stopDone(s,x))||null;
export const rank=s=>{const r=roadOf(s);return r.passed?exams[r.passed-1].title:'Học trò';};
// A star won for the first time in a maths, Vietnamese or English game counts as
// one lesson for the exams, and only there. seen remembers the best of each game,
// so playing an old star again adds nothing. The first look only sets the mark.
const counted=['math','vi','en'];
export function newStars(s,stars){
 const seen=s.starred?.seen,out={math:0,vi:0,en:0};
 if(!seen)return null;
 for(const [id,n] of Object.entries(stars)){const k=gameById[id]?.subject;if(counted.includes(k))out[k]+=Math.max(0,n-(seen[id]||0));}
 return out;
}
export const starsPending=(s,stars)=>!s.starred||Object.entries(stars).some(([id,n])=>gameById[id]&&n>(s.starred.seen[id]||0));
export function noteStars(s,stars,credit=true){
 const add=credit&&newStars(s,stars)||{math:0,vi:0,en:0},old=s.starred||{seen:{},math:0,vi:0,en:0},seen={...old.seen};
 for(const [id,n] of Object.entries(stars))if(gameById[id])seen[id]=Math.max(seen[id]||0,n);
 s.starred={seen,...Object.fromEntries(counted.map(k=>[k,old[k]+add[k]]))};
 return {add};
}
const studied=(s,k)=>(s.counts?.[k]||0)+(s.starred?.[k]||0);
// What is still missing before an exam opens. Lessons count from the whole save.
export function examNeeds(s,n){
 const e=exams[n],short=Object.fromEntries(['math','vi','en'].map(k=>[k,Math.max(0,e.lessons-studied(s,k))]));
 return {lessons:short,care:Math.max(0,e.care-(s.dino?.care||0)),ready:!Object.values(short).some(Boolean)&&(s.dino?.care||0)>=e.care};
}
export const nextExam=s=>{const n=roadOf(s).passed;return n<exams.length?{...examNeeds(s,n),n,name:exams[n].name}:null;};
export function solveRiddle(s,id){
 if(nextStop(s)?.id!==id||!Object.hasOwn(riddles,id))return 'Chặng này đã xong hoặc chưa tới lượt.';
 make(s).solved.push(id);
 if(id==='hole')s.dino={name:'',care:0,day:'',done:[]};
}
export function passExam(s,n,right,total){
 const next=nextStop(s);
 if(next?.kind!=='exam'||next.n!==n||!examNeeds(s,n).ready)return 'Kỳ thi này chưa mở.';
 if(!Number.isInteger(right)||!Number.isInteger(total)||total<1||right<0||right>total)return 'Chưa đọc được bài thi.';
 const r=make(s);r.tries++;
 if(right/total<.6)return {passed:false};
 r.passed=n+1;
 // Papers cover all three subjects, so each keeps its own reward.
 for(const k of ['math','vi','en'])s.wallet[k]+=exams[n].prize;
 return {passed:true,prize:Object.fromEntries(['math','vi','en'].map(k=>[k,exams[n].prize]))};
}
export function comeHome(s){
 if(nextStop(s)?.id!=='home')return 'Em cần đỗ thi Đình trước lễ vinh quy.';
 make(s).home=true;return {home:true};
}

// The three-horn. It waits happily when nobody plays: no hunger, no loss.
export const growth=[{at:0,name:'Bé con'},{at:2,name:'Nhỡ'},{at:5,name:'Trưởng thành'}];
export function dinoStage(s){
 if(!s.dino)return null;
 if(!roadOf(s).solved.includes('jugs'))return 'egg';
 return ['baby','young','adult'][growth.filter(g=>s.dino.care>=g.at).length-1];
}
export const cares={feed:['math','Chia khẩu phần'],read:['vi','Đọc sổ chăm sóc'],train:['en','Tập lệnh tiếng Anh']};
export const caresToday=(s,day=dayKey(new Date()))=>!s.dino||freshDay(s.dino.day,day)?[]:s.dino.done;
export function careFor(s,kind,first,day=dayKey(new Date())){
 if(!Object.hasOwn(cares,kind)||!['baby','young','adult'].includes(dinoStage(s)))return 'Ba sừng chưa sẵn sàng.';
 const done=caresToday(s,day);
 if(done.includes(kind))return 'Hôm nay em đã làm việc này rồi. Mai ghé lại nhé.';
 const before=dinoStage(s),k=cares[kind][0];
 s.dino={...s.dino,day:freshDay(s.dino.day,day)?day:s.dino.day,done:[...done,kind],care:s.dino.care+1};
 return {prize:{[k]:payReward(s,k,first?3:1)},grew:dinoStage(s)!==before?dinoStage(s):null};
}
export function nameDino(s,name){
 const clean=String(name).normalize('NFC').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim().slice(0,14);
 if(!s.dino)return 'Em chưa có Ba sừng.';
 if(!clean)return 'Em viết tên bằng chữ nhé.';
 s.dino={...s.dino,name:clean};
}
export const dinoName=s=>s.dino?.name||'Ba sừng';

// One craft per village. It can change at any time, for free.
export const guilds={
 gom:{name:'Làng gốm',craft:'Gốm',ware:'Bát gốm',look:'Lò nung ở sân, chum vại xếp trước nhà.',fair:'Kiệu gốm men xanh'},
 lua:{name:'Làng lụa',craft:'Lụa',ware:'Khăn lụa',look:'Khung cửi ở sân, lụa phơi bay trước nhà.',fair:'Đoàn cờ lụa'},
 tranh:{name:'Làng tranh',craft:'Tranh',ware:'Tranh Tết',look:'Bàn in ở sân, tranh treo dây trước nhà.',fair:'Lân giấy điệp'},
 non:{name:'Làng nón',craft:'Nón',ware:'Nón lá',look:'Giàn nón ở sân, nón phơi trắng trước nhà.',fair:'Đoàn đèn nón lá'}
};
export function chooseGuild(s,id){
 if(!Object.hasOwn(guilds,id))return 'Em chọn lại nghề nhé.';
 s.worlds[s.active].guild=id;
}
export const guildOf=s=>s.worlds?.[s.origin]?.guild;

const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o),whole=n=>Number.isSafeInteger(n)&&n>=0;
export function validRoad(s){
 const r=s.road,d=s.dino,w=s.starred;
 if(w!==undefined&&(!plain(w)||!plain(w.seen)||!counted.every(k=>whole(w[k]))||!Object.entries(w.seen).every(([id,n])=>/^\w{1,24}$/.test(id)&&whole(n))))return false;
 if(r!==undefined){
  if(!plain(r)||!Array.isArray(r.solved)||!whole(r.passed)||r.passed>3||!whole(r.tries)||typeof r.home!=='boolean')return false;
  // Stops are only ever completed in order.
  const order=stops.filter(x=>x.kind==='riddle').map(x=>x.id);
  if(!r.solved.every((id,i)=>id===order[i])||r.home&&r.passed<3)return false;
  if(r.solved.length<[0,2,4,7][r.passed]||r.solved.length>[2,4,7,7][r.passed])return false;
 }
 if((d!==undefined)!==!!r?.solved.includes('hole'))return false;
 if(d!==undefined&&(!plain(d)||typeof d.name!=='string'||d.name.length>14||!whole(d.care)||typeof d.day!=='string'||!/^(\d{4}-\d{2}-\d{2})?$/.test(d.day)||
  !Array.isArray(d.done)||new Set(d.done).size!==d.done.length||!d.done.every(k=>typeof k==='string'&&Object.hasOwn(cares,k))))return false;
 return Object.values(s.worlds).every(v=>v.guild===undefined||typeof v.guild==='string'&&Object.hasOwn(guilds,v.guild));
}
