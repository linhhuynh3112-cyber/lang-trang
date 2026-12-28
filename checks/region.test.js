import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,RACES,TERRAINS,BUILDINGS} from '../dist/world.js';
import {usable,encodeSave,decodeSave} from '../dist/store.js';
import {beginStory} from '../dist/story-rules.js';
import {visitingVillage} from '../dist/neighbours.js';
import {rivals,turnWeek,weekKey,weekDue,table,ourRank,ourPoints,rivalPoints,news,chase,villageLevel,finishRace,racePays,raceQuestions,rivalTimes,challenger,strokes,hourOfWeek,ago} from '../dist/region.js';

const at=(d,h=10)=>new Date(2026,11,d,h,30),monday=at(28);
const game=(seed=82)=>{const s=newGame('earth','valley','human','female',seed);s.story=beginStory();turnWeek(s,monday);return s;};
test('bảy làng có đủ hồ sơ và khác nhau',()=>{
 assert.equal(rivals.length,7);assert.equal(new Set(rivals.map(r=>r.name)).size,7);
 for(const r of rivals){assert.ok(RACES[r.race]&&TERRAINS[r.terrain]&&BUILDINGS[r.landmark]);assert.ok(['math','vi','en'].includes(r.subject)&&r.greeting.length<130);}
});
test('điểm các làng chỉ tăng theo giờ, ngủ ban đêm, và luôn giống nhau ở cùng một giờ',()=>{
 const s=game();for(let i=0;i<7;i++){let last=0;for(let h=0;h<=168;h++){const n=rivalPoints(s,i,h);assert.ok(n>=last);if(h%24>0&&h%24<6)assert.equal(n,last);last=n;}assert.ok(last>60);}
 assert.deepEqual(table(s,at(30)),table(structuredClone(s),at(30)));
});
test('bé chơi đều thì đứng giữa bảng, cố thêm thì lên đầu, nghỉ thì vẫn không mất gì',()=>{
 const ranks={it:[],deu:[],hon:[]};
 for(let seed=1;seed<=120;seed++)for(const [k,n] of [['it',5],['deu',15],['hon',21]]){const s=game(seed);s.counts.math+=n;ranks[k].push(table(s,at(28),168).find(r=>r.team===-1).rank);}
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
 assert.ok(mean(ranks.it)>6.5);assert.ok(mean(ranks.deu)>2.4&&mean(ranks.deu)<5,String(mean(ranks.deu)));assert.ok(mean(ranks.hon)<1.6,String(mean(ranks.hon)));
});
test('sang tuần mới: trao cờ một lần, tuần nghỉ không có quà và không bị phạt, đồng hồ lùi không mở lại',()=>{
 const s=game();s.counts.math+=40;const purse={...s.wallet},next=new Date(2027,0,4,9);
 const r=turnWeek(s,next);assert.equal(r.rank,1);assert.equal(s.region.flags.vang,1);assert.equal(s.wallet.vi,purse.vi+20);assert.equal(ourPoints(s),0);assert.ok(s.region.pace>150);
 assert.equal(turnWeek(s,next),null);assert.equal(weekDue(s,at(30)),false);assert.ok(usable(s));
 const before={...s.wallet};assert.equal(turnWeek(s,new Date(2027,0,18,9)),null);assert.deepEqual(s.wallet,before);assert.ok(s.region.pace>=90);
});
test('tin làng có thật trong tuần, mới nhất trước, không kể chuyện tương lai',()=>{
 const s=game();let all=0,over=0;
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
