import test from 'node:test';
import assert from 'node:assert/strict';
import {dice,blank,fits,judge,solution,marked,passed,shields,plain,joined} from '../dist/station-rules.js';
import {readStation,change,stationStars} from '../dist/station-store.js';
import {movers,people} from '../dist/st-movers.js';
import {flyers} from '../dist/st-flyers.js';
import {bakery,stall,census} from '../dist/st-math.js';
import {train4} from '../dist/st-vi.js';
import {nature} from '../dist/st-khoa.js';
import {craft} from '../dist/st-cong.js';
import {journey} from '../dist/st-sudia.js';
import {gameById} from '../dist/fest-list.js';

const all=[movers,flyers,bakery,stall,census,train4,nature,craft,journey];
const box=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};
const every=(run,n=120)=>{for(const g of all)for(const [i,s] of g.stages.entries())for(let k=0;k<n;k++)s.build(dice(k*7919+i)).forEach((step,at)=>run(step,g,i,k,at));};

test('mỗi trò có đủ sao như Đại hội ghi, Movers đúng 5 phần nghe, 6 đọc viết, 4 nói',()=>{
 for(const g of all){assert.equal(g.stages.length,gameById[g.id].max,g.id);assert.equal(gameById[g.id].term,2);}
 assert.deepEqual(movers.groups.map(g=>g.to-g.from),[5,6,4]);
 assert.deepEqual(movers.groups.map(g=>g.to),[5,11,15]);
});
test('mọi bước đều có lời giải đúng, bước trống không được tính, dữ liệu dựng lại y nguyên',()=>{
 every((s,g,i,k)=>{
  const at=g.id+' '+i+' '+k+' '+s.prompt,v=solution(s);
  assert.ok(judge(s,v).ok,at+' '+judge(s,v).why);assert.ok(!judge(s,blank(s)).ok,at);
  assert.ok(fits(s,v)&&fits(s,blank(s)),at);
  assert.ok(s.prompt&&s.hint&&s.explain,at);assert.ok(!/undefined|NaN|\[object/.test(JSON.stringify(s)),at);
  for(const bad of [undefined,'x'.repeat(500),{a:1},[99],-1,99])assert.equal(fits(s,bad),false,at+JSON.stringify(bad));
 });
 for(const g of all)for(const [i,s] of g.stages.entries()){
  assert.deepEqual(JSON.stringify(s.build(dice(5+i))),JSON.stringify(s.build(dice(5+i))));
  assert.ok(new Set(Array.from({length:40},(_,k)=>JSON.stringify(s.build(dice(k))))).size>3,g.id+' '+s.name);
 }
});
test('câu chọn có các đáp án khác nhau và gợi ý không nói luôn đáp án',()=>{
 every((s,g,i)=>{
  if(s.type==='choice'){
   const texts=s.options.map(o=>o.text);
   assert.equal(new Set(texts).size,texts.length,s.prompt);assert.ok(texts.length>=3);
   assert.ok(!(s.hint.includes('“'+texts[s.answer]+'”')&&!texts.some((t,k)=>k!==s.answer&&s.hint.includes('“'+t+'”'))),s.prompt+' '+s.hint);
  }
  // Flyers hints state the whole grammar rule, so they name every form.
  if(g!==flyers&&s.type==='input'&&!s.numeric)assert.ok(!plain(s.hint).split(' ').includes(plain(s.answers[0])),g.id+' '+s.prompt+' '+s.hint);
  if(s.type==='sort'&&!s.scene)for(const x of s.items)assert.ok(x.bin===undefined||s.bins[x.bin]);
 });
});
test('phần Nghe nói đúng điều cần tìm và mỗi người trong tranh phân biệt được',()=>{
 for(let k=0;k<200;k++){
  const [s]=movers.stages[0].build(dice(k)),talk=s.say.map(l=>l[1]).join(' ');
  const named=s.items.filter(x=>x.bin!==undefined);
  assert.equal(named.length,5);assert.equal(new Set(named.map(x=>x.bin)).size,5);
  for(const x of s.items)assert.equal(talk.includes(x.text),x.bin!==undefined);
  for(const place of ['park','beach','farm','school']){
   const list=people(dice(k),6,place);
   assert.equal(new Set(list.map(o=>o.does)).size,6);assert.equal(new Set(list.map(o=>o.top)).size,6);
  }
  for(const f of movers.stages[1].build(dice(k))){
   const said=f.say.map(l=>l[1]).join(' ').toLowerCase();
   if(!f.numeric&&!f.answers[0].startsWith('Mr '))assert.ok(said.includes(f.answers[0].toLowerCase()),f.before);
  }
  const [c]=movers.stages[4].build(dice(k));
  assert.equal(Object.keys(c.want).length,4);
  for(const [i,colour] of Object.entries(c.want)){
   const thing=c.scene.spots[i].label.split(' ')[0];
   assert.ok(c.say.some((l,n)=>l[1].includes(thing)&&c.say.slice(n,n+3).some(m=>m[1].includes(colour))));
  }
  const [,spot]=movers.stages[11].build(dice(k)).slice(0,2);
  assert.equal(spot.answer.length,4);
 }
});
test('câu xếp từ đúng khi đổi chỗ hai từ giống nhau, sai một chữ được nhắc soát lại',()=>{
 const s={type:'order',words:true,prompt:'x',items:['to','We','go','want','to','stay'].map(text=>({text})),answer:[1,3,0,2,4,5],accept:['We want to go to stay']};
 assert.ok(judge(s,[1,3,4,2,0,5]).ok);assert.equal(joined(s,s.answer),'We want to go to stay');
 const w={type:'input',answers:['an hour']};
 assert.ok(judge(w,' An  hour. ').ok);assert.match(judge(w,'an houre').why,/Gần đúng/);assert.doesNotMatch(judge(w,'a day').why,/Gần đúng/);
});
test('viết tự do chỉ soát hình thức, nói và viết không tính điểm máy',()=>{
 const w=movers.stages[10].build(dice(2)).find(s=>s.type==='write');
 assert.match(judge(w,'the people are on a farm.').why,/viết hoa/);
 assert.match(judge(w,'The people are on a farm').why,/dấu chấm/);
 assert.match(judge(w,'Farm.').why,/ít nhất/);
 assert.equal(marked(w),false);assert.equal(marked({type:'speak'}),false);
 const five=Array(5).fill({type:'choice'});
 assert.equal(passed(five,[1,1,1,0,0]),false);assert.ok(passed(five,[1,1,1,1,0]));
 assert.equal(shields(five,[0,0,0,0,0]),1);assert.equal(shields(five,[1,1,1,1,1]),5);
});
test('đĩa cơm, chuồn chuồn và thanh phân số nhận cách làm khác, chỉ ra chỗ lệch',()=>{
 const plate=nature.stages[2].build(dice(3)).find(s=>s.type==='multi'),of=g=>plate.items.map((x,i)=>x.group===g?i:-1).filter(i=>i>=0);
 const good=[of(0)[1],of(1)[0],of(1)[2],of(2)[1],...of(3)];
 assert.ok(judge(plate,good).ok);assert.match(judge(plate,[...good,of(0)[0]]).why,/bột đường/);assert.match(judge(plate,good.filter(i=>!of(3).includes(i))).why,/rau/);
 const fly=craft.stages[5].build(dice(3)).find(s=>s.type==='balance');
 assert.notDeepEqual(fly.start,[0,0]);assert.match(judge(fly,[0,2]).why,/Đuôi/);assert.match(judge(fly,[-1,0]).why,/trái/);
 const cut=bakery.stages[2].build(dice(3))[0];
 assert.match(judge(cut,cut.bars.map(()=>cut.answer*2)).why,/ít phần hơn/);
});
test('số liệu của bếp phân số và trạm thống kê khớp với phép tính',()=>{
 for(let k=0;k<200;k++){
  for(const s of bakery.stages[4].build(dice(k)).slice(0,2)){const [a,b,c,e]=s.prompt.match(/\d+/g).map(Number);assert.ok(Math.abs(+s.answers[0]/e-a/b-c/e)<1e-9);}
  for(const s of bakery.stages[2].build(dice(k)).slice(0,2))for(const [,b] of s.bars)assert.equal(s.answer%b,0);
  const [c,q]=census.stages[2].build(dice(k));
  assert.equal(c.data.reduce((a,b)=>a+b),+c.prompt.match(/\d+/)[0]);assert.ok(c.data.every(n=>n>0&&n<=c.max));assert.ok(c.data.includes(+q.answers[0]));
  for(const s of census.stages[3].build(dice(k))){const v=s.prompt.match(/\d+/g).map(Number),n=v.shift();assert.ok(v.every(x=>x>0));assert.equal(v.reduce((a,b)=>a+b)/n,+s.answers[0]);}
 }
});
test('tiến độ gộp giữa hai thẻ, bỏ dữ liệu hỏng, không mất khiên cũ',()=>{
 const store=box();
 change('movers',s=>s.won.push(0),store);
 const stale=readStation('movers',store);
 change('movers',s=>s.won.push(3),store);
 change('movers',s=>{s.turns['0']=(s.turns['0']||0)+1;},store);
 assert.deepEqual(readStation('movers',store).won,[0,3]);assert.deepEqual(stale.won,[0]);
 assert.equal(stationStars('movers',15,store),2);
 store.setItem('lang-tram-movers-v1','{"won":[0,0,-1,"2",99,4],"turns":{"0":-1,"__proto__":2},"best":{"e0":9},"draft":{"stage":3}}');
 assert.deepEqual(readStation('movers',store).won,[0,4]);assert.equal(readStation('movers',store).draft,null);assert.deepEqual(readStation('movers',store).best,{});
 store.setItem('lang-tram-movers-v1','{');assert.deepEqual(readStation('movers',store).won,[]);
});
test('giọng đọc nói lần lượt từng lời, dừng ngay khi rời đi và báo khi máy không có giọng',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 const {say,hush,canVoice,englishVoices}=await import('../dist/voice.js');
 assert.equal(canVoice(),false);assert.equal(say([['Man','Hi']]),false);
 const spoken=[];let live;
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 globalThis.speechSynthesis={getVoices:()=>[{lang:'vi-VN'},{lang:'en-US',name:'us'},{lang:'en-GB',name:'uk'}],speak(u){spoken.push(u);live=u;},cancel(){live=null;}};
 try{
  assert.deepEqual(englishVoices().map(v=>v.name),['uk','us']);
  const seen=[];
  assert.ok(say([['Man','One.'],['Girl','Two.'],['Man','Three.']],{onLine:i=>seen.push(i)}));
  live.onend();t.mock.timers.tick(400);
  // The second voice never reports its end: the reader moves on by itself.
  t.mock.timers.tick(3400);t.mock.timers.tick(400);assert.deepEqual(spoken.map(u=>u.text).slice(0,3),['One.','Two.','Three.']);
  assert.notEqual(spoken[0].voice.name,spoken[1].voice.name);assert.equal(spoken[0].voice.name,spoken[2].voice.name);
  live.onend();t.mock.timers.tick(400);assert.deepEqual(seen,[0,1,2,-1]);
  say([['Man','Four.'],['Man','Five.']]);hush();t.mock.timers.tick(9000);
  assert.equal(spoken.at(-1).text,'Four.');
 }finally{delete globalThis.speechSynthesis;delete globalThis.SpeechSynthesisUtterance;}
});
