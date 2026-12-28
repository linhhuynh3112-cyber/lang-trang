import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,makeVillage} from '../dist/world.js';
import {decodeSave,encodeSave,usable} from '../dist/store.js';
import * as D from '../dist/road-rules.js';
import {paper,careSteps} from '../dist/exam.js';
import {judge,solution,blank} from '../dist/station-rules.js';
import {roadPanel,dinoPanel,guildPanel,roadCall,roadLead,lacking} from '../dist/road.js';
import {games,featured,openGames,comingGames,todayPicks,guests,troupe,maxStars} from '../dist/fest-list.js';
import {guestsOf} from '../dist/fest-guests.js';
import * as R from '../dist/stall-rules.js';
import {Mesh} from '../dist/world-geometry.js';
import {dinoSpot,dinoMesh,eggMesh} from '../dist/dino-mesh.js';
import {guildMesh,steles} from '../dist/guild-mesh.js';

const start=(seed=82)=>newGame('earth','valley','human','female',seed);
const button=(a,t,c='',v='')=>`<button data-act="${a}" data-value="${v}">${t}</button>`;
const roundTrip=s=>{assert.ok(usable(s));assert.equal(encodeSave(decodeSave(encodeSave(s))),encodeSave(s));};
const show=s=>{for(const p of [roadPanel(s,button),dinoPanel(s,button,''),guildPanel(s,button)])assert.doesNotMatch(p.body,/undefined|NaN|\[object/);};

test('đi trọn đường từ học trò tới vinh quy, đúng thứ tự, mỗi chặng một lần',()=>{
 const s=start(),before={...s.wallet};roundTrip(s);assert.equal(D.dinoStage(s),null);assert.equal(D.rank(s),'Học trò');
 let day=1;
 for(const x of D.stops){
  assert.equal(D.nextStop(s).id,x.id);show(s);roundTrip(s);assert.ok(roadCall(s).title);
  for(const y of D.stops)if(y!==x&&y.kind==='riddle')assert.equal(typeof D.solveRiddle(s,y.id),'string');
  if(x.kind==='riddle')assert.equal(D.solveRiddle(s,x.id),undefined);
  if(x.kind==='exam'){
   assert.equal(typeof D.passExam(s,x.n,5,5),'string');
   for(const k of ['math','vi','en'])s.counts[k]=D.exams[x.n].lessons;
   while(s.dino.care<D.exams[x.n].care)for(const k of Object.keys(D.cares))if(s.dino.care<D.exams[x.n].care)assert.ok(D.careFor(s,k,true,'2027-01-'+String(day).padStart(2,'0')).prize,day++&&k);
   assert.equal(D.passExam(s,x.n,2,5).passed,false);assert.equal(D.roadOf(s).passed,x.n);
   assert.equal(D.passExam(s,x.n,3,5).passed,true);
  }
  if(x.kind==='home')assert.ok(D.comeHome(s).home);
 }
 assert.equal(D.nextStop(s),null);assert.equal(D.rank(s),'Trạng nguyên');assert.equal(D.dinoStage(s),'adult');assert.equal(roadCall(s),null);
 for(const k of ['math','vi','en'])assert.ok(s.wallet[k]>=before[k]+45);
 assert.equal(typeof D.passExam(s,2,5,5),'string');assert.equal(typeof D.comeHome(s),'string');show(s);roundTrip(s);
});
test('chăm Ba sừng: mỗi việc một lần mỗi ngày, lùi đồng hồ không được thêm, nghỉ lâu không mất gì',()=>{
 const s=start();D.solveRiddle(s,'hole');assert.equal(D.dinoStage(s),'egg');assert.equal(typeof D.careFor(s,'feed',true),'string');
 D.solveRiddle(s,'jugs');assert.equal(D.dinoStage(s),'baby');
 assert.ok(D.careFor(s,'feed',true,'2027-01-05').prize.math>=3);assert.match(D.careFor(s,'feed',true,'2027-01-05'),/rồi/);assert.match(D.careFor(s,'feed',true,'2027-01-01'),/rồi/);
 assert.equal(D.careFor(s,'read',true,'2027-01-05').grew,'young');assert.equal(typeof D.careFor(s,'constructor',true),'string');
 assert.equal(D.caresToday(s,'2028-01-01').length,0);assert.equal(s.dino.care,2);
 D.nameDino(s,'  <b>Bông 2</b>  dài quá đi thôi ');assert.equal(s.dino.name,'bBông 2b dài q'.slice(0,14));assert.equal(typeof D.nameDino(s,'<>'),'string');roundTrip(s);
});
test('bản lưu sửa bậy phần đường, Ba sừng, nghề làng đều bị phát hiện',()=>{
 for(const edit of [s=>s.road.solved=['jugs'],s=>s.road.passed=3,s=>s.road.home=true,s=>s.road.tries=-1,s=>delete s.dino,s=>s.dino.care=-1,s=>s.dino.done=['x'],s=>s.dino.name='x'.repeat(40),s=>s.worlds.earth.guild='toString',s=>s.road=null]){
  const s=start();D.solveRiddle(s,'hole');assert.ok(usable(s));edit(s);assert.equal(usable(s),false,String(edit));
 }
});
test('đề thi và việc chăm giải được, đủ ba môn, có ôn điều từng vấp',()=>{
 for(let seed=1;seed<50;seed++){
  const s=start(seed);D.solveRiddle(s,'hole');D.solveRiddle(s,'jugs');
  if(seed%2)s.practiceLog={'m-fraction-sum':{subject:'math',serial:3,outcome:'retry'}};
  for(let n=0;n<3;n++){
   const steps=paper(s,n);assert.deepEqual(steps.map(x=>x.prompt),paper(s,n).map(x=>x.prompt));
   assert.equal(steps.some(x=>x.part==='Điều em từng vấp'),!!(seed%2));
   for(const part of ['Toán pháp','Văn bài','Tiếp sứ thần · Tiếng Anh'])assert.ok(steps.filter(x=>x.part===part).length>1);
   for(const x of steps){assert.ok(judge(x,solution(x)).ok,x.prompt);assert.ok(!judge(x,blank(x)).ok);assert.ok(!x.say);}
  }
  for(const k of Object.keys(D.cares)){s.dino.care=seed;const list=careSteps(s,k,'Bông');assert.equal(list.length,2);
   for(const x of list){assert.ok(judge(x,solution(x)).ok);assert.doesNotMatch(JSON.stringify(x),/undefined|NaN|NAME/);if(x.type==='input')assert.ok(+x.answers[0]>0&&x.explain.includes(x.answers[0]));}}
 }
});
test('tám trò đón bạn mới, sao mở dần, trò đã có sao không bao giờ mất',()=>{
 assert.equal(new Set(featured).size,8);assert.deepEqual(openGames({}).map(g=>g.id).sort(),[...featured].sort());
 assert.equal(comingGames({}).length,games.length-8);assert.equal(openGames({lion:3}).length,10);
 assert.ok(openGames({sluice:1}).some(g=>g.id==='sluice'));assert.equal(openGames({},true).length,games.length);
 assert.equal(openGames(Object.fromEntries(games.map(g=>[g.id,g.max]))).length,games.length);
 let stars={};for(let i=0;i<maxStars;i++){const g=openGames(stars).find(g=>(stars[g.id]||0)<g.max);assert.ok(g,'kẹt ở '+i);stars[g.id]=(stars[g.id]||0)+1;}
 for(let i=0;i<40;i++)assert.equal(todayPicks({},'2027-1-'+i,openGames({})).length,4);
});
test('nghề làng: hàng riêng ở sạp, đoàn rước riêng, đổi nghề vẫn bán nốt hàng cũ',()=>{
 const s=start();assert.equal(typeof D.chooseGuild(s,'x'),'string');assert.deepEqual(guestsOf(s),[]);
 s.stall=R.fresh(s);s.stall.spend=60;assert.equal(typeof R.trade(s,{gom:1},{}),'string');
 D.chooseGuild(s,'gom');assert.deepEqual(guestsOf(s),['gom']);assert.equal(typeof R.trade(s,{gom:5},{}),'string');
 assert.equal(typeof R.trade(s,{gom:4},{gom:'high'}),'object');roundTrip(s);
 s.stall.stock.gom=2;D.chooseGuild(s,'lua');assert.ok(R.kindsOf(s).includes('gom')&&R.kindsOf(s).includes('lua'));assert.equal(R.most(s,'gom'),0);roundTrip(s);
 for(const g of guests)assert.ok(troupe(g.id));
});
test('Ba sừng và đồ làng nghề nằm gọn trên đất, chỗ dạo tránh nhà và nước',()=>{
 const size=draw=>{const m=new Mesh();draw(m.part({},0,0,0,0));let r=0,low=9;for(let i=0;i<m.used;i+=7){assert.ok(Number.isFinite(m.buffer[i+2]));r=Math.max(r,Math.hypot(m.buffer[i],m.buffer[i+1]));low=Math.min(low,m.buffer[i+2]);}assert.ok(m.used/7<6000);return [r,low];};
 for(const stage of ['baby','young','adult'])for(let t=0;t<6;t++){const [r,low]=size(p=>dinoMesh(p,stage,{phase:t,walking:true,time:t,plough:stage==='adult'}));assert.ok(r<1.1&&low>-.01,stage+r+' '+low);}
 size(p=>eggMesh(p,3));
 for(const g of Object.keys(D.guilds))for(const type of ['house','plaza','market'])for(let x=-3;x<4;x++){const [r]=size(p=>guildMesh(p,{type,x,y:1,starter:true},g));assert.ok(r<.86,g+type+r);}
 size(p=>steles(p,3));
 for(let seed=1;seed<40;seed++){
  const v=makeVillage('earth',['valley','plateau','coast','plain'][seed%4],seed),scene={v,dino:'adult',routeSig:'a',weather:{hour:0}},p=dinoSpot(scene,seed*3);
  if(p)for(let t=0;t<30;t++){const q=dinoSpot(scene,t);assert.ok(!v.buildings[Math.round(q.x)+','+q.y]);assert.ok(Number.isFinite(q.angle));}
 }
});

test('một việc tiếp theo: thẻ bản đồ, sổ và trang luyện tập cùng một chặng',()=>{
 const s=start(),card=()=>[roadLead(s,button),roadLead(s,button,true)];
 for(const html of card()){assert.match(html,/Quả trứng dưới hố sâu/);assert.match(html,/data-act="road-lead" data-value="hole"/);assert.match(html,/Học trò/);}
 D.solveRiddle(s,'hole');D.solveRiddle(s,'jugs');
 assert.equal(roadCall(s).ask,'Còn 6 bài');s.counts.vi=2;s.counts.en=2;assert.equal(roadCall(s).ask,'Còn 2 bài Toán');
 for(const html of card()){assert.match(html,/Còn 2 bài Toán để thi Hương/);assert.doesNotMatch(html,/undefined|NaN/);}
 s.counts.math=2;assert.equal(roadCall(s).ask,'');for(const html of card())assert.match(html,/data-value="huong"/);
 D.passExam(s,0,6,6);D.solveRiddle(s,'orders');D.solveRiddle(s,'boat');D.nameDino(s,'Bông');
 assert.equal(roadCall(s).ask,'Còn 9 bài, chăm Bông 2 lần');assert.equal(D.nextExam(s).name,'Thi Hội');
 s.road={solved:['hole','jugs','orders','boat','tones','ferry','legs'],passed:3,tries:3,home:true};assert.equal(roadLead(s,button),'');assert.equal(D.nextExam(s),null);
});
test('sao mới tính một bài cho kỳ thi, sao cũ và chơi lại không tính, bài học của làng không đổi',()=>{
 const s=start(),before=structuredClone(s.counts),wallet={...s.wallet};
 assert.ok(D.starsPending(s,{}));assert.deepEqual(D.noteStars(s,{lion:3,puppet:1}).add,{math:0,vi:0,en:0});
 assert.equal(D.starsPending(s,{lion:3,puppet:1}),false);assert.equal(D.nextExam(s).lessons.math,2);
 assert.ok(D.starsPending(s,{lion:4}));assert.deepEqual(D.noteStars(s,{lion:4,puppet:1,movers:5,nature:2}).add,{math:1,vi:0,en:5});
 assert.deepEqual(D.nextExam(s).lessons,{math:1,vi:2,en:0});
 assert.deepEqual(D.noteStars(s,{lion:4,movers:5}).add,{math:0,vi:0,en:0});
 // A cleared browser shows fewer stars. Winning them again is not new.
 D.noteStars(s,{});assert.deepEqual(D.noteStars(s,{lion:4}).add,{math:0,vi:0,en:0});
 // Joining two devices only moves the mark.
 D.noteStars(s,{puppet:8},false);assert.equal(s.starred.vi,0);assert.equal(D.starsPending(s,{puppet:8}),false);
 assert.deepEqual(s.counts,before);assert.deepEqual(s.wallet,wallet);roundTrip(s);
 for(const edit of [s=>s.starred.math=-1,s=>s.starred.seen=[],s=>delete s.starred.en,s=>s.starred.seen={'<b>':1},s=>s.starred=1]){const c=structuredClone(s);edit(c);assert.equal(usable(c),false,String(edit));}
});
