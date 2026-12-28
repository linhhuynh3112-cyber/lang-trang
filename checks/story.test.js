import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {newGame,BUILDINGS,found,checkEra} from '../dist/world.js';
import {encodeSave,decodeSave} from '../dist/store.js';
import {solveRiddle,passExam,comeHome,nextStop,careFor} from '../dist/road-rules.js';
import {periodIndex} from '../dist/human-history.js';
import {chapters as projects} from '../dist/town-projects.js';
import {SKILLS} from '../dist/questions.js';
import {openGames,todayPicks} from '../dist/fest-list.js';
import {book,beginStory,noteStory,storyOf,taskNow,tasksNow,canUse,doors,isOpen,sceneNow,tellScene,fairSize,nextDoors,doorNames,doorsBetween} from '../dist/story-rules.js';
import {scenes,stageHtml} from '../dist/story-stage.js';
import {actor,hasActor} from '../dist/cast-art.js';
import {spoken} from '../dist/voice-lines.js';
import {lines} from '../tools/giong/loi.mjs';
import {tunes} from '../dist/village-sound.js';
import {tuneOf} from '../dist/story-view.js';
import {initialTrip} from '../dist/cart-journey.js';
import {field} from '../dist/field.js';
import {fresh as freshStall} from '../dist/stall-rules.js';
import {cast,rings,chapters} from '../dist/story-book.js';

const fresh=()=>{const s=newGame('earth','valley','human','female',82);s.story=beginStory();return s;};
const settle=s=>{const news=noteStory(s);if(checkEra(s)){const more=noteStory(s);news.tasks.push(...more.tasks);news.chapters.push(...more.chapters);}return news;};
const learn=(s,n)=>{while(Object.values(s.counts).reduce((a,b)=>a+b)<n)s.counts[['math','vi','en'][s.serial++%3]]++;};
const put=(s,p,type,n=1,level=1)=>{for(let i=0;i<n;i++){const x=9,y=-9+Object.keys(s.worlds[p].buildings).length;s.worlds[p].buildings[x+','+y]={type,x,y,level,starter:false};}};
let day=1;
// Does what a task asks for through the game's own rules where they exist.
function act(s,t){
 if(t.stop){
  const x=nextStop(s);assert.equal(x.id,t.stop,t.id);
  if(x.kind==='riddle')return assert.equal(solveRiddle(s,x.id),undefined);
  if(x.kind==='home')return assert.ok(comeHome(s).home);
  for(const k of ['math','vi','en'])s.counts[k]=Math.max(s.counts[k],[2,5,9][x.n]);
  while(s.dino.care<[0,2,5][x.n])assert.ok(careFor(s,['feed','read','train'][s.dino.care%3],true,'2027-01-'+String(day++).padStart(2,'0')).prize);
  return assert.ok(passExam(s,x.n,6,6).passed);
 }
 if(t.era){
  const p=projects[t.era-1],v=s.worlds.earth;learn(s,p.lessons);(v.shipments??={})[t.era]={...p.loads};
  for(const k of ['math','vi','en'])for(const {id} of SKILLS[k].slice(0,p.skills)){s.progress[k][id]=2;(s.practiceExamples??={})[id]=true;}
  v.service={runs:9,served:{food:3,books:2,craft:1},last:'food'};return;
 }
 const n=t.to,v=s.worlds[s.active];
 ({hoc:()=>learn(s,n),sao:()=>s.starred={seen:{movers:n},math:0,vi:0,en:n},nha:()=>put(s,'earth','house'),cham:()=>careFor(s,'feed',true,'2027-01-01'),xe:()=>{v.cartTrip={...initialTrip(),delivered:true,stage:'arrived',dish:0};},
  ca:()=>{v.service={runs:1,served:{food:1,books:0,craft:0},last:'food'};},phu:()=>s.helps={day:'2027-01-01',done:[],total:n},sap:()=>s.stall={...freshStall(s),sessions:n},dau:()=>v.foundSites=[0,1,2].slice(0,n),nghe:()=>v.guild='gom',
  ruoc:()=>s.fest={nights:[0]},banh:()=>s.fieldwork={...field(s),cake:3},nang:()=>put(s,'earth','workshop',1,2),chuyen:()=>v.specialty='food',dung:()=>put(s,'earth',t.id==='dung2'?'hall':'market',n),
  vuon:()=>s.fieldwork={...field(s),cake:3,garden:4,beds:[0,1]},kyuc:()=>(s.history.done).push(6),dieu:()=>v.kite={step:3,ribbon:0},hat:()=>{s.seedIslands=['earth','moon','mars'].slice(0,+t.id.at(-1));s.seedStory=s.seedIslands.length;},tram:()=>put(s,'earth','station'),
  trang:()=>{s.wallet={math:999,vi:999,en:999};assert.equal(found(s,'moon','valley'),'');},hoa:()=>{if(n===1){assert.equal(found(s,'mars','valley'),'');}else put(s,'mars','house',3);},
  banlam:()=>Object.values(s.worlds).forEach(w=>w.specialty='food'),chung:()=>s.expeditions=1})[t.id==='trang3'?'':t.id.replace(/\d+$/,'')]?.()??(t.id==='trang3'&&put(s,'moon','house',3));
}
test('chơi trọn truyện từ đốm lửa tới tiếng trống, không kẹt ở đâu',()=>{
 const s=fresh(),opened=new Set(),scenes=[];let steps=0;
 const read=()=>{for(let x;x=sceneNow(s);){scenes.push(x.id);assert.equal(tellScene(s,x.id),undefined);}};
 read();
 while(storyOf(s).at<book.length){
  const t=taskNow(s);assert.ok(t,'chương '+storyOf(s).at);
  // The button of the task always leads to a part that is already open.
  assert.ok(canUse(s,t.go[0]),`${t.id} dẫn tới ${t.go[0]} khi còn khóa`);
  const before=structuredClone(s);act(s,t);const news=settle(s);
  assert.ok(news.tasks.some(x=>x.id===t.id),t.id+' phải xong');
  for(const d of doorsBetween(before,s)){assert.ok(!opened.has(d));opened.add(d);}
  read();assert.ok(decodeSave(encodeSave(s)),t.id);assert.ok(++steps<80);
 }
 assert.deepEqual([...opened].sort(),Object.keys(doors).sort());assert.deepEqual(scenes,book.flatMap(c=>['mo-'+c.id,'het-'+c.id]));
 assert.equal(s.era,3);assert.equal(taskNow(s),null);assert.equal(nextDoors(s).length,0);
 const w={...s.wallet};assert.deepEqual(settle(s).tasks,[]);assert.deepEqual(s.wallet,w);
});
test('lúc đầu chỉ có Luyện tập và Nhiệm vụ, rồi mở từng phần',()=>{
 const s=fresh(),dock=()=>['village','build','learn','quest','world'].filter(a=>canUse(s,a));
 assert.deepEqual(dock(),['learn','quest']);assert.ok(!canUse(s,'fest')&&!canUse(s,'adviser')&&!canUse(s,'cart-open'));
 assert.ok(canUse(s,'settings')&&canUse(s,'saves')&&canUse(s,'parent'));
 learn(s,1);settle(s);assert.ok(canUse(s,'road'));assert.deepEqual(dock(),['learn','quest']);
 solveRiddle(s,'hole');settle(s);assert.deepEqual(dock(),['build','learn','quest']);
 s.story.all=true;assert.ok(Object.keys(doors).every(d=>isOpen(s,d)));
});
test('học vượt trước thì làng chờ truyện, thời kỳ không nhảy cóc',()=>{
 const s=fresh();learn(s,40);settle(s);assert.equal(periodIndex(s),0);assert.equal(s.story.at,0);
 solveRiddle(s,'hole');put(s,'earth','house');settle(s);assert.equal(s.story.at,1);assert.equal(periodIndex(s),1);
 const p=projects[0];s.worlds.earth.shipments={1:{...p.loads}};s.worlds.earth.service={runs:1,served:{food:1}};for(const k of ['math','vi','en'])for(const {id} of SKILLS[k].slice(0,2)){s.progress[k][id]=2;(s.practiceExamples??={})[id]=true;}
 assert.equal(checkEra(s),false);s.story.all=true;assert.equal(checkEra(s),true);
});
test('quà mỗi nhiệm vụ chỉ trao một lần, kể cả qua tệp lưu',()=>{
 let s=fresh();learn(s,1);const w=s.wallet.math;assert.equal(settle(s).tasks.length,1);assert.equal(s.wallet.math,w+3);
 s=decodeSave(encodeSave(s));assert.equal(settle(s).tasks.length,0);assert.equal(s.wallet.math,w+3);
});
test('bản lưu cũ vào đúng chương, không mất phần nào và không nhận quà lùi',()=>{
 for(const [lessons,era,at] of [[0,0,0],[12,0,2],[26,0,4],[50,1,6],[130,2,8],[240,3,10]]){
  const s=newGame('earth','valley','human','female',82);learn(s,lessons);s.era=era;const w={...s.wallet};
  assert.ok(Object.keys(doors).every(d=>isOpen(s,d)));assert.equal(s.story,undefined);assert.equal(sceneNow(s),null);
  assert.deepEqual(settle(s).tasks,[]);assert.deepEqual(s.wallet,w);assert.equal(s.story.at,at,lessons+' bài');assert.equal(s.story.old,true);
  assert.equal(sceneNow(s),null);assert.ok(decodeSave(encodeSave(s)).story.old);assert.equal(fairSize(s),8);
 }
 // One that never met Trạng Cóc is still sent to him first.
 const s=newGame('earth','valley','human','female',82);learn(s,130);s.era=2;assert.equal(taskNow(s).stop,'hole');
});
test('truyện viết đủ: có hình, có người nói, câu vừa miệng',()=>{
 assert.equal(rings.length,8);assert.deepEqual(chapters.map(c=>c.ring).filter(r=>r!==undefined),[0,1,2,3,4,5,6,7]);
 const ids=new Set();
 for(const c of book){
  assert.ok(scenes[c.id],c.id);assert.ok(c.tasks.length>=2&&c.meaning);
  for(const part of ['open','close'])for(const [who,words] of c[part]){assert.ok(cast[who],who);assert.ok(words.length<=190,words);}
  for(const t of c.tasks){assert.ok(!ids.has(t.id),t.id);ids.add(t.id);assert.ok(t.title.length<=48,t.title);assert.ok(cast[t.who]);assert.ok(Math.max(...t.gift)<=20);}
 }
 const app=readFileSync('dist/app.js','utf8');
 for(const a of new Set(book.flatMap(c=>c.tasks.map(t=>t.go[0]))))assert.match(app,new RegExp(`[ {,]'?${a}'?:`),a);
 for(const d of Object.keys(doors))assert.ok(doorNames[d],d);
});
test('Đại hội mở ba trò, năm trò, rồi tám trò',()=>{
 assert.deepEqual(openGames({},false,3).map(g=>g.subject).sort(),['en','math','vi']);assert.equal(openGames({},false,5).length,5);assert.equal(openGames({}).length,8);
 assert.equal(todayPicks({},'x',openGames({},false,3)).length,3);
 assert.ok(openGames({river:2},false,3).some(g=>g.id==='river'));
});
test('truyện hỏng trong tệp bị từ chối',()=>{
 for(const bad of [{at:99,done:[],told:[],ready:false},{at:0,done:['<b>'],told:[],ready:false},{at:0,done:[],told:[1],ready:false},[],{at:0,done:[],told:[]}]){const s=fresh();s.story=bad;assert.throws(()=>decodeSave(encodeSave(s)));}
});

test('mỗi câu truyện có giọng thu đúng lời đang viết, có nhạc và có cảnh sống',()=>{
 for(const l of lines()){
  assert.equal(spoken[l.id]?.[0],l.text,'thu lại '+l.id);assert.match(spoken[l.id][1],/^[0-9]{6,}$/);
  assert.ok(existsSync('dist/assets/giong/'+l.id+'.mp3'),l.id);assert.ok(hasActor(l.who)||l.who==='ke',l.who);
 }
 assert.equal(Object.keys(spoken).length,lines().length);
 for(const t in tunes)assert.ok(existsSync('dist/assets/am/nhac/'+t+'.mp3'),t);
 for(const c of book)for(const part of ['open','close'])assert.ok(tunes[tuneOf(c.id,part)]);
 for(const id in scenes)for(const end of [false,true])assert.doesNotMatch(stageHtml(id,end),/undefined|NaN/);
 for(const w of ['coc','em','ba'])for(const k of [0,1,2,3])assert.match(actor(w),new RegExp(k||w!=='ba'?'class="m'+k:'logo|svg'));
});
