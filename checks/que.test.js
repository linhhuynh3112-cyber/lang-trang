import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {newGame,makeVillage} from '../dist/world.js';
import {usable,encodeSave,decodeSave} from '../dist/store.js';
import {beginStory} from '../dist/story-rules.js';
import {cards,cardById,cardArt,groups,sayings} from '../dist/que-cards.js';
import {queOf,sayingNow,sayingsLeft,answerSaying,visitFeast} from '../dist/que.js';
import {quePanel,bandPanel,band,steps} from '../dist/que-view.js';
import {feasts} from '../dist/lich-am.js';
import {tuneFor,tunes} from '../dist/village-sound.js';
import {climate} from '../dist/climate.js';
const game=()=>{const s=newGame('earth','valley','human','female',82);s.story=beginStory();return s;};
const button=(a,t,c='',v='')=>`<button data-act="${a}" data-value="${v}">${t}</button>`;
test('Sổ quê đủ 36 tranh, sáu nhóm, lời gọn; 40 câu tục ngữ mỗi câu một chỗ trống',()=>{
 assert.equal(cards.length,36);for(const g of Object.keys(groups))assert.equal(cards.filter(c=>c.group===g).length,6,g);
 for(const c of cards){assert.ok(c.fact.length>=40&&c.fact.length<=135,c.id+' '+c.fact.length);const art=cardArt(c);assert.equal((art.match(/<g/g)||[]).length,(art.match(/<\/g>/g)||[]).length,c.id);assert.ok(!/undefined|NaN/.test(art),c.id);}
 assert.equal(sayings.length,40);for(const x of sayings){assert.equal(x.line.split('___').length,2);assert.equal(new Set(x.words).size,3);}
 for(const f of feasts)if(f.card)assert.ok(cardById[f.card],f.id);
});
test('mỗi ngày ba câu, đúng thì có tranh mới, không lặp cho tới khi hết 40 câu',()=>{
 const s=game(),seen=new Set(),rights=[0,0,0];let vi=s.wallet.vi;
 for(let d=1;d<=14;d++){const day='2027-03-'+String(d).padStart(2,'0');for(let i=0;i<3&&seen.size<40;i++){const x=sayingNow(s);assert.ok(!seen.has(x.line));seen.add(x.line);rights[x.right]++;assert.equal(answerSaying(s,x.n,(x.right+1)%3,day).correct,false);const r=answerSaying(s,x.n,x.right,day);assert.ok(r.correct);assert.equal(!!r.card,queOf(s).n<=36);}
  if(d<13){assert.equal(sayingsLeft(s,day),0);assert.match(answerSaying(s,sayingNow(s).n,sayingNow(s).right,day),/Mai/);}}
 assert.equal(seen.size,40);assert.equal(s.que.cards.length,36);assert.equal(s.wallet.vi,vi+=120);assert.ok(rights.every(n=>n>5),rights.join());
 assert.ok(usable(s));assert.deepEqual(decodeSave(encodeSave(s)).que,s.que);s.que.cards.push('la');assert.equal(usable(s),false);
});
test('vào hội nhận quà một lần, đúng ngày mới nhận',()=>{
 const s=game(),day=new Date(2027,1,6,9),gold=s.wallet.math;assert.match(visitFeast(s,'tet-2027',new Date(2026,11,28)),/chưa tới/);
 assert.equal(visitFeast(s,'tet-2027',day).card,'le-tet');assert.equal(s.wallet.math,gold+8);assert.match(visitFeast(s,'tet-2027',day),/đã nhận/);assert.ok(usable(s));
});
test('trang Chuyện quê và dàn nhạc vẽ được, nhạc cụ có tiếng',()=>{
 const s=game();for(const d of [new Date(2026,11,28),new Date(2027,1,6),new Date(2027,8,15)])assert.match(quePanel(s,button,{},d).body,/năm (Bính Ngọ|Đinh Mùi)/);
 for(const b of band){assert.ok(existsSync('dist/assets/am/nhaccu/'+b.id+'.mp3'));assert.equal((bandPanel(button,{inst:b.id}).body.match(/data-note/g)||[]).length,steps.length);}
 for(const p of ['earth','moon','mars'])for(let h=0;h<4;h++)for(const f of ['','tet','den'])assert.ok(tunes[tuneFor(p,h,f)]);
});
test('làng đồng bằng không có tuyết, mùa đông có mưa phùn; làng trên cao vẫn có thể có tuyết',()=>{
 const seen={plain:new Set(),plateau:new Set()};
 for(const t of Object.keys(seen)){const v=makeVillage('earth',t,5);for(let i=0;i<600;i++)seen[t].add(climate(v,1.8e9+i*300).label);}
 const has=(t,w)=>[...seen[t]].some(l=>l.includes(w));assert.ok(!has('plain','Tuyết')&&has('plain','Mưa phùn')&&has('plateau','Tuyết'));
});
