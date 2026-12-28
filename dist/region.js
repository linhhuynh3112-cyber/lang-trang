// Eight villages along one river. Seven run themselves: they build, hold fairs, overtake
// each other and send boats to race at every hour. The contest itself keeps the child's
// time. On a day the child plays the others work a full day; on a day off they only tick
// over, so coming back never means facing a wall. The save keeps the child's week, the
// races already paid and the flags already won; the rest is worked out from the seed.
import {hash,random,SKILLS,generate} from './questions.js';
import {xp} from './hero.js';
import {dayKey,freshDay} from './village-history.js';
import {teams} from './neighbours.js';
import {payReward} from './reward-bonus.js';

export const rivals=[
 {...teams[0],craft:'giấy dó',subject:'vi',power:1.12,at:[640,150]},
 {...teams[1],craft:'mứt quýt',subject:'en',power:.92,at:[838,410]},
 {...teams[2],craft:'đèn lồng',subject:'math',power:1.02,at:[170,196]},
 {name:'Làng Gốm Nâu',mayor:'Bác Nung',race:'demon',gender:'male',terrain:'plain',colour:'#a3552f',landmark:'workshop',craft:'gốm men nâu',subject:'math',power:1.2,at:[430,96],greeting:'Lò nhà ta đỏ suốt đêm. Muốn thắng làng Gốm thì phải dậy sớm hơn lửa đấy!'},
 {name:'Làng Lụa Tằm',mayor:'Cô Thoi',race:'human',gender:'female',terrain:'valley',colour:'#b8517a',landmark:'house',craft:'lụa tơ tằm',subject:'vi',power:.84,at:[232,430],greeting:'Sợi tơ mảnh mà chẳng đứt, vì chúng mình kéo đều tay. Em vào xem khung cửi nhé!'},
 {name:'Làng Chài Sóng',mayor:'Ông Lưới',race:'human',gender:'male',terrain:'coast',colour:'#2f7f9b',landmark:'dock',craft:'nước mắm',subject:'en',power:.76,at:[668,476],greeting:'Biển lặng thì khâu lưới, biển êm thì ra khơi. Hôm nay êm đấy, đua một vòng không?'},
 {name:'Làng Rừng Thông',mayor:'Chị Sóc',race:'woodland',gender:'female',terrain:'plateau',colour:'#55803d',landmark:'greenhouse',craft:'mật ong',subject:'math',power:.98,at:[836,230],greeting:'Suỵt, nói khẽ thôi, bầy ong đang làm việc. Em nếm thử một giọt mật nhé!'}
];
export const homeAt=[452,318];
const HOUR=3600000,WEEK=168;
const pad=n=>String(n).padStart(2,'0');
export function weekStart(now=new Date()){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate());d.setDate(d.getDate()-(d.getDay()+6)%7);return d;}
export const weekKey=now=>dayKey(weekStart(now));
const dateOf=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);};
export const hourOfWeek=(now,week)=>Math.max(0,Math.min(WEEK,Math.floor((now-dateOf(week))/HOUR)));

// Luck of one village: for the week, for each day, and whether it starts early or late.
const plans=new Map();
function luckOf(seed,week,i){
 const id=[seed,week,i].join('|');if(plans.has(id))return plans.get(id);
 const rng=random(hash(id+'|vung')),out={luck:.78+rng()*.44,days:Array.from({length:7},()=>({good:.75+rng()*.5,early:.6+rng()*.9}))};
 if(plans.size>120)plans.clear();plans.set(id,out);return out;
}
export const idleShare=.05;
const part=(n,a,b)=>Math.max(0,Math.min(1,(n-a)/(b-a)));
// A usual week has region.often/10 playing days. The others have work for just as many:
// play fewer days and they work fewer, play more and the extra day is all your own.
export function rivalPoints(s,i,hour){
 const {week,pace,often,on}=s.region,{luck,days}=luckOf(s.seed,week,i),day=pace*rivals[i].power*luck/(often/10);let sum=0,played=0;
 for(let d=0;d<7&&d*24<hour;d++){
  const h=Math.min(24,hour-d*24),from=on[d];let share=idleShare*part(from<0?h:Math.min(h,from),6,22);
  if(from>=0){share+=Math.max(0,Math.min(1,often/10-played))*part(h,from,Math.max(22,from+1))**days[d].early;played++;}
  sum+=day*days[d].good*share;
 }
 return Math.floor(sum);
}
export const ourPoints=s=>s.region?Math.max(0,xp(s)-s.region.base)+s.region.extra+s.region.wind:0;
// Called with the save before and after anything the child does. The first points of a day
// wake the other villages. From the lower half a tail wind adds half again, up to the middle.
export function notePlay(before,after,now=new Date()){
 const r=after.region;if(!r||!before.region||weekDue(after,now)||r.week!==before.region.week)return;
 const won=xp(after)-xp(before);if(won<=0&&r.extra<=before.region.extra)return;
 const d=Math.floor(hourOfWeek(now,r.week)/24);if(d<7&&r.on[d]<0)r.on[d]=now.getHours();
 if(won<=0)return;
 const others=table(after,now).filter(x=>x.team>=0),middle=others[3].points,mine=ourPoints(after)-won;
 if(mine<middle)r.wind+=Math.min(Math.ceil(won/2),Math.max(0,middle-mine-won));
}
export function table(s,now=new Date(),hour=hourOfWeek(now,s.region.week)){
 const rows=rivals.map((r,i)=>({team:i,name:r.name,points:rivalPoints(s,i,hour)}));rows.push({team:-1,name:'Làng của em',points:ourPoints(s)});
 // On equal points the child's village stands first.
 rows.sort((a,b)=>b.points-a.points||a.team-b.team);
 return rows.map((r,i)=>({...r,rank:i+1}));
}
export const ourRank=(s,now)=>table(s,now).find(r=>r.team===-1).rank;
export const flagPrize=rank=>[0,20,14,10][rank]||5;
const flags=['','vang','bac','dong'];
// A new Monday closes the old week, hangs up its flag and measures the next one by the
// child's own pace. A clock moved back never opens a second prize.
export const weekDue=(s,now=new Date())=>!s.region||freshDay(s.region.week,weekKey(now));
export function turnWeek(s,now=new Date()){
 if(!weekDue(s,now))return null;
 const week=weekKey(now),old=s.region;
 if(!old){s.region={week,since:dayKey(now),base:xp(s),extra:0,wind:0,on:Array(7).fill(-1),often:40,pace:150,ease:0,wins:0,flags:{vang:0,bac:0,dong:0},race:{day:'',done:[]}};return null;}
 const points=ourPoints(s),rank=table(s,now,WEEK).find(r=>r.team===-1).rank;let result=null;
 if(points>0){
  const gift=flagPrize(rank);for(const k of ['math','vi','en'])s.wallet[k]+=gift;
  if(flags[rank])old.flags[flags[rank]]++;
  result={rank,points,gift,flag:flags[rank]||'',week:old.week};
 }
 // Every week away halves what the others expect of the child, not only the first one.
 const away=Math.max(0,Math.round((dateOf(week)-dateOf(old.week))/86400000/7)-1),days=old.on.filter(h=>h>=0).length,own=points-old.wind;
 const pace=(old.pace+own)/2*.5**away,often=days?Math.round((old.often+days*10)/2):old.often;
 Object.assign(old,{week,base:xp(s),extra:0,wind:0,on:Array(7).fill(-1),often:Math.max(10,Math.min(70,often)),pace:Math.max(90,Math.min(900,Math.round(pace)))});
 return result;
}
// Villages grow with the days since the child first saw them.
export const daysKnown=(s,now=new Date())=>s.region?Math.max(0,Math.round((dateOf(dayKey(now))-dateOf(s.region.since))/86400000)):0;
export const villageLevel=(s,i,now=new Date())=>Math.min(12,2+Math.floor(hash(s.seed+'|cap|'+i)%3+daysKnown(s,now)*rivals[i].power/6));

const seasonsNow=m=>m<=2?'Tết':m<=4?'mùa hoa gạo':m<=8?'mùa sen':m<=10?'mùa cốm':'mùa gặt';
const tales=[
 r=>`${r.mayor} mở mẻ ${r.craft} mới, cả bến sông thơm lừng.`,
 r=>`${r.name} vừa dựng xong một nếp nhà bên bờ sông.`,
 r=>`Trẻ con ${r.name} đang tập trống cho hội tuần này.`,
 r=>`${r.name} chở ${r.craft} sang chợ phiên, bán hết trước giờ trưa.`,
 r=>`Trâu của ${r.name} đi lạc, may có đàn cò dẫn về.`,
 r=>`${r.mayor} dán câu đố trước đình, chưa ai giải được.`,
 r=>`${r.name} đào thêm một con mương, ruộng xanh hẳn lên.`,
 r=>`Đêm qua ${r.name} hát chèo tới khuya.`,
 r=>`${r.name} sửa lại cây cầu tre sau trận mưa.`,
 r=>`Đội thuyền ${r.name} tập chèo từ tinh mơ.`,
 (r,m)=>`${r.name} chuẩn bị đón ${seasonsNow(m)}, treo cờ khắp ngõ.`,
 r=>`Khách phương xa ghé ${r.name} xin học làm ${r.craft}.`
];
// The last day and a half, newest first. Overtaking is read from the same points.
export function news(s,now=new Date(),most=8){
 const out=[],end=hourOfWeek(now,s.region.week),start=dateOf(s.region.week).getTime(),m=now.getMonth()+1;
 for(let h=Math.max(0,end-36);h<=end;h++){
  const at=start+h*HOUR,hour=h%24;if(hour<6||hour>21)continue;
  const rng=random(hash([s.seed,s.region.week,h,'tin'].join('|')));
  if(rng()<.42){const i=Math.floor(rng()*rivals.length),k=Math.floor(rng()*tales.length),minute=Math.floor(rng()*60),when=at+minute*60000;if(when<=now)out.push({at:when,team:i,text:tales[k](rivals[i],m),kind:'chuyen'});}
  if(h>0){const a=table(s,now,h-1).filter(r=>r.team>=0),b=table(s,now,h).filter(r=>r.team>=0),up=b.find((r,i)=>i<3&&a.findIndex(x=>x.team===r.team)>i);if(up&&at<=now){const over=b[b.indexOf(up)+1];out.push({at,team:up.team,text:`${up.name} vượt ${over.name}.`,kind:'vuot'});}}
 }
 return out.sort((a,b)=>b.at-a.at).slice(0,most);
}
export function ago(at,now=new Date()){const n=Math.max(0,Math.round((now-at)/60000));return n<2?'vừa xong':n<60?n+' phút trước':n<1440?Math.floor(n/60)+' giờ trước':'hôm qua';}
// Who is just ahead, and by how much: the one line that makes a child want another go.
export function chase(s,now=new Date()){
 const rows=table(s,now),i=rows.findIndex(r=>r.team===-1),mine=rows[i].points,up=rows[i-1],down=rows[i+1];
 if(!mine)return 'Các làng đang chờ em. Làm một bài là có điểm đầu tiên.';
 return up?`Còn ${up.points-mine+1} điểm nữa là vượt ${up.name}.`:`Đang dẫn đầu, hơn ${down.name} ${mine-down.points} điểm.`;
}

// ---- Boat races -----------------------------------------------------------------
export const strokes=6,paidRaces=3;
export const challenger=(s,now=new Date())=>hash([s.seed,dayKey(now),'thach'].join('|'))%rivals.length;
export const racesToday=(s,day=dayKey(new Date()))=>{const r=s.region?.race;return !r||freshDay(r.day,day)?[]:r.done;};
export const racePays=(s,i,day)=>{const done=racesToday(s,day);return !done.includes(i)&&done.length<paidRaces;};
export function raceQuestions(i,seed){
 const rng=random(seed),list=SKILLS[rivals[i].subject],bag=list.slice(),out=[];
 while(out.length<strokes){
  if(!bag.length)bag.push(...list);
  const skill=bag.splice(Math.floor(rng()*bag.length),1)[0].id,q=generate(rivals[i].subject,Math.floor(rng()*1e6),Math.floor(rng()*1e4),2,skill,'standard');
  if(q.options.length<2)continue;
  out.push({skill,prompt:q.prompt,passage:q.passage||'',options:q.options,answer:q.options.indexOf(q.answer),explain:q.explain,hint:q.hint});
 }
 return out;
}
// Seconds the other boat needs for each stroke: longer questions give everybody longer.
export function rivalTimes(i,questions,ease=0,seed=1){
 const rng=random(hash(seed+'|cheo')),slow=1-ease*.07;
 return questions.map(q=>(17/rivals[i].power+(q.prompt.length+q.passage.length)*.07+q.options.join('').length*.03)*slow*(.85+rng()*.3));
}
// In a calm race the other boat rows only after the child has answered.
export const calmStroke=(i,ease,roll)=>roll<Math.min(.95,.62*rivals[i].power+ease*.04);
export function finishRace(s,i,won,day=dayKey(new Date())){
 if(!s.region||!rivals[i])return 'Chưa mở phiên hội.';
 const pays=racePays(s,i,day),r=s.region,prize={};
 r.ease=Math.max(-4,Math.min(5,r.ease+(won?1:-1)));
 if(won)r.wins++;
 if(pays){
  r.race={day:freshDay(r.race.day,day)?day:r.race.day,done:[...racesToday(s,day),i]};
  r.extra+=won?25:8;if(won)prize[rivals[i].subject]=payReward(s,rivals[i].subject,10);
 }
 return {pays,points:pays?won?25:8:0,prize};
}
export function validRegion(s){
 const r=s.region;if(r===undefined)return true;
 const n=(v,a=0,b=1e9)=>Number.isSafeInteger(v)&&v>=a&&v<=b,day=/^\d{4}-\d{2}-\d{2}$/;
 return !!r&&typeof r==='object'&&!Array.isArray(r)&&day.test(r.week)&&day.test(r.since)&&n(r.base)&&n(r.extra)&&n(r.wind)&&n(r.often,10,70)&&Array.isArray(r.on)&&r.on.length===7&&r.on.every(h=>n(h,-1,23))&&n(r.pace,1,2000)&&n(r.ease,-4,5)&&n(r.wins)&&
  !!r.flags&&['vang','bac','dong'].every(k=>n(r.flags[k]))&&!!r.race&&(r.race.day===''||day.test(r.race.day))&&Array.isArray(r.race.done)&&r.race.done.length<=paidRaces&&new Set(r.race.done).size===r.race.done.length&&r.race.done.every(i=>n(i,0,rivals.length-1));
}
