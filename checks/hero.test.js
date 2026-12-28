import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,construct} from '../dist/world.js';
import {usable,encodeSave,decodeSave} from '../dist/store.js';
import {book,beginStory,noteStory} from '../dist/story-rules.js';
import {xp,levelOf,need,heroLevel,pointsLeft,learnCraft,craftValue,quicken,cleanName,nameHero,caseOpen,caseNow,settleCase,character,casesOf,grade10,crafts} from '../dist/hero.js';
import {cases,virtues} from '../dist/hero-cases.js';
import {heroPanel,casePanel} from '../dist/hero-view.js';
import {bonusRates,payReward} from '../dist/reward-bonus.js';
import {itemAt} from '../dist/adventure.js';
import {helpLimit,finishHelp} from '../dist/helping.js';
import {hasActor} from '../dist/cast-art.js';
import {buildProgress} from '../dist/village-work.js';

const game=()=>{const s=newGame('earth','valley','human','female',82);s.story=beginStory();return s;};
test('cấp tính từ việc đã làm: bắt đầu ở cấp 1, không bao giờ tụt khi sang chương',()=>{
 const s=game();assert.equal(heroLevel(s),1);assert.equal(need(1),40);
 assert.deepEqual(levelOf(39),{level:1,into:39,need:40});assert.deepEqual(levelOf(40),{level:2,into:0,need:55});assert.deepEqual(levelOf(95),{level:3,into:0,need:70});
 s.counts.math=4;assert.equal(xp(s),40);
 let last=0;for(let i=0;i<=book.length;i++){for(const done of i<book.length?[[],book[i].tasks.map(t=>t.id)]:[[]]){s.story={...s.story,at:i,done};assert.ok(xp(s)>=last);last=xp(s);}}
});
test('làng cũ vào thẳng cấp đã đạt và bản lưu cũ vẫn mở được',()=>{
 const s=newGame('earth','valley','human','male',9);s.counts={math:60,vi:40,en:30};delete s.story;assert.equal(s.hero,undefined);assert.ok(usable(s));
 noteStory(s);assert.ok(heroLevel(s)>=10);assert.ok(pointsLeft(s)>=9);
});
test('điểm nghề chỉ tiêu được một lần, đủ ba bậc, và có tác dụng thật',()=>{
 const s=game();assert.match(learnCraft(s,'tri'),/thêm điểm/);s.counts={math:100,vi:0,en:0};
 const free=pointsLeft(s);assert.equal(learnCraft(s,'tri'),undefined);assert.equal(pointsLeft(s),free-1);learnCraft(s,'tri');assert.equal(pointsLeft(s),free-3);
 assert.equal(craftValue(s,'tri'),4);assert.equal(bonusRates(s).math-bonusRates({...s,hero:undefined}).math,4);
 learnCraft(s,'nghia');assert.equal(helpLimit(s),4);assert.equal(learnCraft(s,'la'),'Không có nghề này.');
 s.counts.math=900;for(const c of crafts)for(let i=0;i<3;i++)learnCraft(s,c.id);
 for(const c of crafts)assert.match(learnCraft(s,c.id),/giỏi nhất/);assert.ok(pointsLeft(s)>=0);
 assert.deepEqual(decodeSave(encodeSave(s)).hero,s.hero);
});
test('tay thợ cả dựng sẵn một phần, lòng vì làng cho thêm việc phụ',()=>{
 const s=game();s.counts.math=900;for(let i=0;i<3;i++){learnCraft(s,'kheo');learnCraft(s,'nghia');}
 const b={level:1,startedAt:Date.now()};quicken(s,b);assert.ok(Math.abs(buildProgress(b)-.5)<.02);
 for(let i=0;i<6;i++)assert.ok(finishHelp(s,'earth:'+i+',1',[true,true,true]).prize);assert.match(finishHelp(s,'earth:9,1',[true,true,true]),/đủ 6 việc/);assert.ok(usable(s));
});
test('đồ mặc trên người cộng phần trăm, tháo ra thì hết',()=>{
 const s=game(),base=bonusRates(s),it=itemAt(s.seed,0);s.closet={batch:0,owned:[0],worn:[0,null,null]};
 assert.ok([1,2].includes(it.bonus[1]));assert.equal(bonusRates(s)[it.bonus[0]],base[it.bonus[0]]+it.bonus[1]);
 s.closet.worn=[null,null,null];assert.deepEqual(bonusRates(s),base);assert.ok(payReward(s,'math',12)>=12);
});
test('tên thị trưởng: chỉ chữ cái, gọn, không chèn được mã',()=>{
 assert.equal(cleanName('  Sóc   Nâu 123 '),'Sóc Nâu');assert.equal(cleanName('<b>Tí</b>'),'bTíb');assert.ok(cleanName('Nguyễn Hoàng Thảo Nguyên').length<=14);
 const s=game();assert.match(nameHero(s,'123'),/chữ cái/);nameHero(s,'Mèo Mun');assert.equal(s.hero.name,'Mèo Mun');assert.ok(usable(s));s.hero.name='<i>';assert.equal(usable(s),false);
});
test('24 việc làng, mỗi việc ba cách đều có kết, người kể có mặt',()=>{
 assert.equal(cases.length,24);assert.equal(new Set(cases.map(c=>c.id)).size,24);
 for(const c of cases){assert.ok(hasActor(c.who),c.who);assert.deepEqual(c.choices.map(x=>x.virtue),['nhan','tri','dung']);assert.ok(c.say.length<=150,c.id+' '+c.say.length);
  for(const x of c.choices){assert.ok(x.act.length<=70,x.act);assert.ok(x.then.length<=100,x.then);assert.match(x.then,/[.!]$/);}}
});
test('mỗi ngày một việc, không nhận hai lần, đủ ba việc thì có tính cách',()=>{
 const s=game(),first=caseNow(s);assert.ok(caseOpen(s,'2026-12-28'));
 const r=settleCase(s,first.id,0,'2026-12-28');assert.deepEqual(r.gift,{vi:5});assert.equal(caseOpen(s,'2026-12-28'),false);
 assert.match(settleCase(s,caseNow(s).id,0,'2026-12-28'),/yên/);assert.match(settleCase(s,first.id,0,'2026-12-29'),/xử xong/);assert.equal(character(s),null);
 settleCase(s,caseNow(s).id,0,'2026-12-29');settleCase(s,caseNow(s).id,1,'2026-12-30');
 assert.equal(character(s).name,virtues.nhan.trait);assert.equal(casesOf(s).n,3);assert.ok(usable(s));
 settleCase(s,caseNow(s).id,1,'2026-12-31');assert.equal(character(s).name,'Công tâm');
 s.hero.cases.n=9;assert.equal(usable(s),false);
});
test('trang thị trưởng và gốc đa vẽ được ở mọi lúc',()=>{
 const button=(a,t,c='',v='')=>`<button data-act="${a}" data-value="${v}">${t}</button>`,s=game();
 assert.match(heroPanel(s,button,'').body,/Thị trưởng tên gì/);nameHero(s,'Na');assert.match(heroPanel(s,button,'').body,/<h3>Na /);
 for(const c of cases){const r=settleCase(s,caseNow(s).id,2,'2027-01-'+String(1+cases.indexOf(c)).padStart(2,'0'));assert.ok(casePanel(s,button,{c,...r}).body.includes(c.title));}
 assert.deepEqual([0,2.5,10,300].map(grade10),[1,2,3,10]);assert.equal(construct(s,'path',99,99)===undefined,false);
});
