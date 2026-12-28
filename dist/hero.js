// The mayor as a hero: a level, five strengths, five crafts to learn and a small court
// under the banyan tree. Experience is read from what the save already remembers, so an
// old village starts at the level it has earned and nothing can be counted twice.
import {dayKey,freshDay} from './village-history.js';
import {book,storyOf} from './story-rules.js';
import {roadOf} from './road-rules.js';
import {cases,virtues} from './hero-cases.js';

const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
const chaptersBefore=book.map((_,i)=>book.slice(0,i).reduce((n,c)=>n+c.tasks.length,0)).concat(book.reduce((n,c)=>n+c.tasks.length,0));
const heroOf=s=>s.hero||{};
export const casesOf=s=>heroOf(s).cases||{day:'',n:0,nhan:0,tri:0,dung:0};
const stars=s=>sum(s.starred?.seen);
const kept=s=>Object.values(s.journal||{}).filter(r=>r.done).length;
// What counts, how much each is worth, and the words for the child.
export const deeds=[
 ['Bài làm đúng',10,s=>sum(s.counts)],
 ['Nhiệm vụ trong truyện',15,s=>{const st=storyOf(s);return chaptersBefore[Math.min(st.at,book.length)]+st.done.length;}],
 ['Sao ở Đại hội',12,stars],
 ['Câu đố của Trạng Cóc',20,s=>roadOf(s).solved.length],
 ['Khoa thi đã đỗ',60,s=>roadOf(s).passed],
 ['Lần phụ cư dân',8,s=>s.helps?.total||0],
 ['Việc làng đã phân xử',15,s=>casesOf(s).n],
 ['Phiên bán hàng',12,s=>s.stall?.sessions||0],
 ['Lần chăm Ba sừng',5,s=>s.dino?.care||0],
 ['Đêm hội đã mở',15,s=>s.fest?.nights?.length||0],
 ['Kỷ vật nhận được',25,kept],
 ['Làng mới trên hành tinh khác',80,s=>Object.keys(s.worlds).length-1]
];
export const xp=s=>deeds.reduce((n,[,worth,count])=>n+worth*count(s),0);
// 40 points to the second level, then 15 more each time.
export const need=level=>40+15*(level-1);
export function levelOf(total){let level=1,left=total;while(left>=need(level)){left-=need(level);level++;}return {level,into:left,need:need(level)};}
export const heroLevel=s=>levelOf(xp(s)).level;

export const strengths=[
 {id:'tri',name:'Tính toán',from:'Bài Toán và sao Toán',of:s=>(s.counts.math||0)+(s.starred?.math||0)},
 {id:'van',name:'Chữ nghĩa',from:'Bài Tiếng Việt và sao Tiếng Việt',of:s=>(s.counts.vi||0)+(s.starred?.vi||0)},
 {id:'giao',name:'Giao thiệp',from:'Bài Tiếng Anh và sao Tiếng Anh',of:s=>(s.counts.en||0)+(s.starred?.en||0)},
 {id:'kheo',name:'Khéo tay',from:'Sao Đại hội, phiên chợ, đêm hội',of:s=>stars(s)+2*(s.stall?.sessions||0)+2*(s.fest?.nights?.length||0)+3*kept(s)},
 {id:'nghia',name:'Lòng dân',from:'Phụ cư dân, xử việc làng, chăm Ba sừng',of:s=>2*(s.helps?.total||0)+2*casesOf(s).n+(s.dino?.care||0)}
];
export const grade10=n=>Math.min(10,1+Math.floor(Math.sqrt(n/2.5)));
export const strengthOf=s=>strengths.map(x=>({...x,n:x.of(s),grade:grade10(x.of(s))}));

// One point a level. A craft costs one, then two, then three points.
export const crafts=[
 {id:'tri',name:'Bàn tính gỗ',subject:'math',steps:[2,4,7],say:n=>'+'+n+'% vàng khi trả lời đúng'},
 {id:'van',name:'Bút lông thần',subject:'vi',steps:[2,4,7],say:n=>'+'+n+'% năng lượng khi trả lời đúng'},
 {id:'giao',name:'Miệng có duyên',subject:'en',steps:[2,4,7],say:n=>'+'+n+'% ngoại giao khi trả lời đúng'},
 {id:'kheo',name:'Tay thợ cả',steps:[20,35,50],say:n=>'Nhà mới dựng xong sẵn '+n+'%'},
 {id:'nghia',name:'Lòng vì làng',steps:[1,2,3],say:n=>'Mỗi ngày phụ thêm '+n+' việc'}
];
export const craftStep=(s,id)=>heroOf(s).skills?.[id]||0;
export const craftValue=(s,id)=>{const n=craftStep(s,id);return n?crafts.find(c=>c.id===id).steps[n-1]:0;};
const spent=s=>crafts.reduce((n,c)=>{const k=craftStep(s,c.id);return n+k*(k+1)/2;},0);
export const pointsLeft=s=>heroLevel(s)-1-spent(s);
export const nextCost=(s,id)=>{const k=craftStep(s,id);return k<3?k+1:0;};
export const canLearn=(s,id)=>{const c=nextCost(s,id);return c>0&&pointsLeft(s)>=c;};
export function learnCraft(s,id){
 if(!crafts.some(c=>c.id===id))return 'Không có nghề này.';
 if(!nextCost(s,id))return 'Em đã giỏi nhất nghề này rồi.';
 if(!canLearn(s,id))return 'Em cần thêm điểm. Lên cấp để có điểm nhé.';
 const h=s.hero??={};(h.skills??={})[id]=craftStep(s,id)+1;
}
// A skilled hand has part of the frame ready before the work begins.
export function quicken(s,b){
 const share=craftValue(s,'kheo');if(share&&Number.isFinite(b?.startedAt))b.startedAt=Math.max(0,b.startedAt-Math.round(1000*(30+10*b.level)*share/100));
}
export const cleanName=v=>String(v??'').normalize('NFC').replace(/[^\p{L}\p{M} ]/gu,'').replace(/\s+/g,' ').trim().slice(0,14).trim();
export function nameHero(s,name){const n=cleanName(name);if(!n)return 'Em gõ ít nhất một chữ cái nhé.';(s.hero??={}).name=n;}
export const heroName=s=>heroOf(s).name||'';

// One matter a day comes to the banyan tree. No answer is wrong; each shows a side of
// the mayor, and the village remembers which.
export const caseOpen=(s,day=dayKey(new Date()))=>{const c=casesOf(s);return !c.n||freshDay(c.day,day);};
export const caseNow=s=>cases[casesOf(s).n%cases.length];
export function settleCase(s,id,pick,day=dayKey(new Date())){
 const c=caseNow(s),choice=c.choices[pick];
 if(!caseOpen(s,day))return 'Hôm nay dưới gốc đa đã yên rồi. Mai có việc mới.';
 if(c.id!==id||!choice)return 'Việc này đã xử xong.';
 const old=casesOf(s);
 (s.hero??={}).cases={...old,day,n:old.n+1,[choice.virtue]:old[choice.virtue]+1};
 const gift={nhan:'vi',tri:'math',dung:'en'}[choice.virtue];s.wallet[gift]+=5;
 return {choice,gift:{[gift]:5}};
}
export function character(s){
 const c=casesOf(s);if(c.n<3)return null;
 const top=Math.max(c.nhan,c.tri,c.dung),who=Object.keys(virtues).filter(k=>c[k]===top);
 return who.length>1?{id:'cong',name:'Công tâm'}:{id:who[0],name:virtues[who[0]].trait};
}
export const heroCalls=s=>pointsLeft(s)>0&&crafts.some(c=>canLearn(s,c.id));
export function validHero(s){
 const h=s.hero;if(h===undefined)return true;
 const count=n=>Number.isSafeInteger(n)&&n>=0;
 if(!h||typeof h!=='object'||Array.isArray(h))return false;
 if(h.name!==undefined&&(typeof h.name!=='string'||!h.name||h.name!==cleanName(h.name)))return false;
 if(h.skills!==undefined&&(!h.skills||typeof h.skills!=='object'||Array.isArray(h.skills)||!Object.entries(h.skills).every(([k,n])=>crafts.some(c=>c.id===k)&&Number.isInteger(n)&&n>=1&&n<=3)))return false;
 const c=h.cases;
 return c===undefined||!!c&&typeof c==='object'&&/^\d{4}-\d{2}-\d{2}$/.test(c.day)&&[c.n,c.nhan,c.tri,c.dung].every(count)&&c.nhan+c.tri+c.dung===c.n;
}
