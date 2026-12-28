import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,RACES,TERRAINS,BUILDINGS} from '../dist/world.js';
import {usable,encodeSave,decodeSave} from '../dist/store.js';
import {beginStory} from '../dist/story-rules.js';
import {visitingVillage} from '../dist/neighbours.js';
import {rivals,turnWeek,weekKey,weekDue,table,ourRank,ourPoints,notePlay,idleShare,rivalPoints,news,chase,villageLevel,finishRace,racePays,raceQuestions,rivalTimes,challenger,strokes,hourOfWeek,ago} from '../dist/region.js';

const at=(d,h=10)=>new Date(2026,11,d,h,30),monday=at(28);
const game=(seed=82)=>{const s=newGame('earth','valley','human','female',seed);s.story=beginStory();turnWeek(s,monday);return s;};
test('bảy làng có đủ hồ sơ và khác nhau',()=>{
 assert.equal(rivals.length,7);assert.equal(new Set(rivals.map(r=>r.name)).size,7);
 for(const r of rivals){assert.ok(RACES[r.race]&&TERRAINS[r.terrain]&&BUILDINGS[r.landmark]);assert.ok(['math','vi','en'].includes(r.subject)&&r.greeting.length<130);}
});
// Plays out weeks: days is a list of [day of week, hour, lessons].
const when=(week,d,h)=>new Date(2026,11,28+7*week+d,h,30);
function play(s,week,days){for(const [d,h,n] of days){const now=when(week,d,h);turnWeek(s,now);const before=structuredClone(s);s.counts.math+=n;notePlay(before,s,now);}}
const rankAt=(s,now)=>table(s,now).find(r=>r.team===-1).rank,mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const settle=(seed,days,weeks=6)=>{const s=game(seed);for(let w=0;w<weeks;w++)play(s,w,days);turnWeek(s,when(weeks,0,1));return s;};
const seeds=Array.from({length:60},(_,i)=>i+1);
test('điểm các làng chỉ tăng, và giống nhau ở cùng một giờ',()=>{
 const s=game();play(s,0,[[1,9,3],[4,19,4]]);for(let i=0;i<7;i++){let last=0;for(let h=0;h<=168;h++){const n=rivalPoints(s,i,h);assert.ok(n>=last);last=n;}assert.ok(last>20);}
 assert.deepEqual(table(s,at(30)),table(structuredClone(s),at(30)));assert.deepEqual(s.region.on,[-1,9,-1,-1,19,-1,-1]);assert.ok(usable(s));
});
test('bé nghỉ thì các làng gần như đứng yên: sáu ngày nghỉ chưa bằng nửa ngày chơi',()=>{
 for(const seed of seeds){const s=settle(seed,[[0,17,4],[2,17,4],[4,17,4],[5,9,4]]),day=s.region.pace/(s.region.often/10);
  const away=Math.max(...table(s,when(6,6,0),144).filter(r=>r.team>=0).map(r=>r.points));assert.ok(away<=day*.6,away+' / '+day);assert.ok(idleShare<=.05);}
});
test('nhịp nào cũng có cửa: chơi đều, chỉ cuối tuần, hay ba buổi tối đều đứng khoảng giữa bảng',()=>{
 for(const days of [[[0,17,3],[1,17,3],[2,17,3],[3,17,3],[4,17,3]],[[5,9,8],[6,9,8]],[[1,20,5],[3,20,5],[5,20,5]]]){
  const end=[],back=[];
  for(const seed of seeds){const s=settle(seed,days);play(s,6,days);end.push(rankAt(s,when(6,6,23)));const t=settle(seed,days);play(t,6,[days[0]]);back.push(rankAt(t,when(6,days[0][0],days[0][1])));}
  assert.ok(mean(end)>2&&mean(end)<5,'cuối tuần '+mean(end));assert.ok(mean(back)<=2,'buổi đầu '+mean(back));
 }
});
test('nghỉ giữa tuần rồi quay lại: một buổi như thường lệ là lên nửa trên bảng',()=>{
 const got=seeds.map(seed=>{const s=settle(seed,[[0,17,4],[2,17,4],[4,17,4],[5,9,4]]);play(s,6,[[4,17,4]]);return rankAt(s,when(6,4,17));});assert.ok(Math.max(...got)<=4,String(got));
});
test('nghỉ cả tháng thì sức các làng giảm theo từng tuần nghỉ',()=>{
 const s=settle(7,[[0,17,8],[1,17,8],[2,17,8],[3,17,8],[4,17,8]]),pace=s.region.pace;assert.ok(pace>300);
 const purse={...s.wallet};turnWeek(s,when(10,2,9));assert.equal(s.region.pace,90);assert.deepEqual(s.wallet,purse);assert.ok(usable(s));
});
test('cố thêm vẫn đáng: chăm hơn mọi tuần thì lên đầu bảng, chơi ít hơn hẳn thì xuống dưới',()=>{
 const usual=[[0,17,4],[2,17,4],[4,17,4],[5,9,4]],end=days=>mean(seeds.map(seed=>{const s=settle(seed,usual);play(s,6,days);return rankAt(s,when(6,6,23));}));
 const more=end(usual.map(([d,h,n])=>[d,h,n+2])),extra=end([...usual,[1,17,4],[3,17,4]]),less=end(usual.map(([d,h])=>[d,h,1]));
 assert.ok(more<1.8,'mỗi buổi thêm '+more);assert.ok(extra<1.8,'thêm buổi '+extra);assert.ok(less>5,'ít hơn '+less);
});
test('gió xuôi chỉ thổi ở nửa dưới và dừng ở giữa bảng',()=>{
 let blown=0;for(const seed of seeds){const s=settle(seed,[[0,8,8],[1,8,8]]);play(s,6,[[0,8,1]]);const w=s.region.wind,late=when(6,0,21);const before=structuredClone(s);s.counts.math+=2;notePlay(before,s,late);if(s.region.wind>w){blown++;assert.ok(rankAt(s,late)>=4);}
  const lead=structuredClone(s);lead.counts.math+=60;notePlay(s,lead,late);const was=lead.region.wind,more=structuredClone(lead);more.counts.math+=5;notePlay(lead,more,late);assert.equal(more.region.wind,was);}
 assert.ok(blown>20,String(blown));
});
test('sang tuần mới: trao cờ một lần, tuần nghỉ không có quà và không bị phạt, đồng hồ lùi không mở lại',()=>{
 const s=game();s.counts.math+=40;const purse={...s.wallet},next=new Date(2027,0,4,9);
 const r=turnWeek(s,next);assert.equal(r.rank,1);assert.equal(s.region.flags.vang,1);assert.equal(s.wallet.vi,purse.vi+20);assert.equal(ourPoints(s),0);assert.ok(s.region.pace>150);
 assert.equal(turnWeek(s,next),null);assert.equal(weekDue(s,at(30)),false);assert.ok(usable(s));
 const before={...s.wallet};assert.equal(turnWeek(s,new Date(2027,0,18,9)),null);assert.deepEqual(s.wallet,before);assert.ok(s.region.pace>=90);
});
test('tin làng có thật trong tuần, mới nhất trước, không kể chuyện tương lai',()=>{
 const s=game();play(s,0,[[0,8,2],[1,8,2],[2,8,2],[3,8,2]]);let all=0,over=0;
 for(let d=28;d<=31;d++)for(const h of [7,12,20]){const now=at(d,h),list=news(s,now,20);all+=list.length;over+=list.filter(n=>n.kind==='vuot').length;
  for(let i=0;i<list.length;i++){assert.ok(list[i].at<=now);assert.ok(!i||list[i].at<=list[i-1].at);assert.ok(list[i].text.length<90&&!/undefined/.test(list[i].text));}}
 assert.ok(all>40&&over>0);assert.ok(chase(s,at(29)).length>10);assert.equal(ago(at(29,9),at(29,12)),'3 giờ trước');
});
test('làng bạn lớn dần theo ngày và nhà cửa mọc thêm',()=>{
 const s=game(),later=new Date(2027,2,1);assert.ok(villageLevel(s,3,later)>villageLevel(s,3,monday));assert.ok(villageLevel(s,3,new Date(2030,1,1))<=12);
 for(let i=0;i<7;i++){const a=Object.keys(visitingVillage(s,i,2,rivals[i]).buildings).length,b=Object.keys(visitingVillage(s,i,10,rivals[i]).buildings).length;assert.ok(b>a,i+' '+a+' '+b);}
});
test('đua thuyền: sáu câu rõ đáp án, thưởng một lần mỗi làng mỗi ngày, tối đa ba',()=>{
 for(let i=0;i<7;i++){const qs=raceQuestions(i,i*77+5);assert.equal(qs.length,strokes);assert.equal(new Set(qs.map(q=>q.skill)).size,strokes);for(const q of qs)assert.ok(q.answer>=0&&new Set(q.options).size===q.options.length&&q.prompt.length<=190);
  const t=rivalTimes(i,qs),slow=rivalTimes(i,qs,-4),fast=rivalTimes(i,qs,5);assert.ok(t.every((x,k)=>x>10&&x<60&&slow[k]>x&&fast[k]<x),t.join());}
 const s=game(),day='2026-12-28',gold=s.wallet.math;assert.ok(racePays(s,3,day));
 assert.equal(finishRace(s,3,true,day).points,25);assert.ok(s.wallet.math>gold);assert.equal(finishRace(s,3,true,day).points,0);assert.equal(ourPoints(s),25);
 assert.equal(finishRace(s,0,false,day).points,8);finishRace(s,1,true,day);assert.equal(finishRace(s,2,true,day).points,0);assert.ok(racePays(s,3,'2026-12-29'));
 assert.ok(usable(s));assert.deepEqual(decodeSave(encodeSave(s)).region,s.region);s.region.race.done=[0,0];assert.equal(usable(s),false);
 assert.ok(challenger(s,monday)<7);assert.equal(weekKey(new Date(2027,0,3)),'2026-12-28');assert.equal(hourOfWeek(at(29,0),'2026-12-28'),24);assert.ok(ourRank(s,monday)>=1);
});
