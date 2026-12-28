import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {games,locals,troupe,todayPicks,maxStars,subjectNames} from '../dist/fest-list.js';
import {readStars,writeStars,giftsDue,claimGifts,finishNight,validFest,nightPrize} from '../dist/fest-ledger.js';
import {nights,evening,choices,minutes,toggle,advance,check,closing,shares,hint,restore} from '../dist/march-game.js';
import {ring,poleSpot,places,stepAside} from '../dist/march-route.js';
import {festMesh,festSpots} from '../dist/march-mesh.js';
import {Mesh} from '../dist/world-geometry.js';
import {newGame,terrainAt,makeVillage,TERRAINS} from '../dist/world.js';
import {encodeSave,decodeSave,usable} from '../dist/store.js';
import {FrameBudget} from '../dist/frame-budget.js';

const box=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};
const make=()=>newGame('earth','valley','human','female',82);

test('mỗi trò có mã riêng, ảnh thật và một đoàn rước riêng',()=>{
 const ids=[...games,...locals].map(g=>g.id);
 assert.equal(new Set(ids).size,ids.length);
 for(const g of games){
  assert.ok(existsSync('dist/assets/fest/'+g.id+'.webp'),g.id);
  assert.ok(Object.hasOwn(subjectNames,g.subject)&&g.max>0);
 }
 for(const id of ids)assert.ok(troupe(id).minutes>4);
 assert.equal(new Set(ids.map(id=>troupe(id).name)).size,ids.length);
 assert.equal(maxStars,games.reduce((n,g)=>n+g.max,0));
});
test('gợi ý mỗi ngày có một trò mỗi môn, giữ nguyên trong ngày và tránh trò đã đủ sao',()=>{
 const full=Object.fromEntries(games.filter(g=>g.id!=='mural'&&g.subject==='vi').map(g=>[g.id,g.max]));
 for(let d=1;d<29;d++){
  const day='2026-12-'+d,picks=todayPicks(full,day);
  assert.deepEqual(picks.map(g=>g.subject).slice(0,3),['math','vi','en']);
  assert.ok(picks.length===4&&['khoa','cong','sudia'].includes(picks[3].subject));
  // The second term comes first while anything there is unfinished.
  assert.ok(picks.every(g=>g.term===2));
  assert.equal(picks[1].id,'mural');
  assert.deepEqual(todayPicks(full,day),picks);
 }
 assert.ok(new Set(Array.from({length:20},(_,i)=>todayPicks({},'d'+i)[0].id)).size>3);
 assert.equal(new Set(Array.from({length:40},(_,i)=>todayPicks({},'d'+i)[3].subject)).size,3);
});
test('sổ sao bỏ dữ liệu hỏng và không vượt số sao của trò',()=>{
 const store=box();
 writeStars({river:9,tre:-1,lac:'3',ghost:2,market:2},store);
 assert.deepEqual(readStars(store),{river:4,market:2});
 store.setItem('lang-dai-hoi-v1','{');assert.deepEqual(readStars(store),{});
});
test('quà đúng tài nguyên của môn, nhận một lần cho mỗi mốc và nằm trong bản lưu',()=>{
 const s=make(),before={...s.wallet},stars={river:1,puppet:8,market:3};
 assert.deepEqual(claimGifts(s,stars).gifts,{math:4,vi:12,en:4});
 assert.deepEqual(s.wallet,{math:before.math+4,vi:before.vi+12,en:before.en+4});
 assert.equal(typeof claimGifts(s,stars),'string');
 // Losing or replaying the browser stars cannot pay again.
 assert.deepEqual(giftsDue(s,{}),[]);assert.deepEqual(giftsDue(s,{river:3}),[]);
 assert.deepEqual(claimGifts(s,{...stars,river:4}).gifts,{math:8});
 const back=decodeSave(encodeSave(s));
 assert.deepEqual(back.fest,s.fest);assert.deepEqual(giftsDue(back,{...stars,river:4}),[]);
});
test('Khoa học, Công nghệ, Sử và Địa tặng hàng vào kho chung, không đổi thành vàng',()=>{
 const s=make(),before={...s.wallet};
 assert.deepEqual(claimGifts(s,{nature:1,craft:6,journey:2}).gifts,{khoa:2,cong:5,sudia:2});
 assert.deepEqual(s.wallet,before);
 assert.deepEqual(s.supplies,{food:2,books:2,craft:5});
 assert.ok(usable(s));assert.deepEqual(decodeSave(encodeSave(s)).supplies,s.supplies);
 assert.deepEqual(claimGifts(s,{nature:6,craft:6,journey:2}).gifts,{khoa:3});
 assert.equal(s.supplies.food,5);
});
test('đêm rước thưởng vàng lần đầu, lần sau chỉ đổi đội hình',()=>{
 const s=make(),gold=s.wallet.math;
 assert.equal(finishNight(s,2,['mam','trau','sao']).gold,nightPrize);
 assert.equal(finishNight(s,2,['co','chep','qua']).gold,0);
 assert.equal(s.wallet.math,gold+nightPrize);
 assert.deepEqual(s.fest,{lineup:['co','chep','qua'],nights:[2]});
 assert.ok(usable(s));
 for(const bad of [[9,['mam','trau']],[1,['mam','mam']],[1,['mam','constructor']],[1,['mam']]])assert.equal(typeof finishNight(s,...bad),'string');
});
test('bản lưu cũ vẫn mở được, dữ liệu hội sai bị từ chối',()=>{
 const s=make();
 assert.equal(s.fest,undefined);assert.ok(usable(s));assert.ok(validFest({}));
 for(const f of [null,[],{gifts:{river:3}},{gifts:{toString:1}},{gifts:[]},{nights:[4]},{nights:[1,1]},{lineup:['mam']},{lineup:['mam',{}]}]){
  assert.equal(validFest(f),false,JSON.stringify(f));
 }
});
test('mọi đêm hội đều giải được, có nhiều cách sai và không trùng đề liền nhau',()=>{
 for(const unlocked of [[],['river','market'],games.map(g=>g.id)])for(let n=0;n<4;n++){
  let previous;
  for(let round=0;round<120;round++){
   const s=evening(n,round,unlocked,82),{slots,gap}=nights[n];
   const all=choices(s.pool,slots,gap,s.target);
   assert.equal(new Set(s.pool).size,6);assert.ok(all.length>0);
   assert.ok(s.pool.every(id=>troupe(id)&&(unlocked.includes(id)||locals.some(l=>l.id===id))));
   for(const id of all[0])toggle(s,id);
   assert.ok(advance(s).ok);
   const [h,m]=closing(s);
   assert.equal(h*60+m,s.start+s.target);assert.ok(m<60&&h<24);
   s.digits=[String(h),String(m)];assert.ok(advance(s).ok);
   const [each,left]=shares(s);
   assert.equal(each*slots+left,s.lamps);assert.ok(left<slots);
   s.digits=[String(each),String(left)];assert.ok(advance(s).ok);assert.equal(s.step,3);
   assert.deepEqual(restore(JSON.stringify(s),n),s);
   const now=s.pool.join()+s.target;assert.notEqual(now,previous);previous=now;
  }
 }
});
test('lời nhắc nói đúng chỗ sai mà chưa cho đáp án',()=>{
 const s=evening(2,0,[],82),{slots,gap}=nights[2];
 assert.match(check(s).why,/3 chỗ trống/);
 const right=choices(s.pool,slots,gap,s.target)[0];
 const wrong=s.pool.flatMap((a,i)=>s.pool.slice(i+1).flatMap((b,j)=>s.pool.slice(i+j+2).map(c=>[a,b,c]))).find(c=>minutes(c,gap)!==s.target);
 wrong.forEach(id=>toggle(s,id));
 const off=minutes(wrong,gap)-s.target;
 assert.ok(check(s).why.startsWith((off>0?'Thừa ':'Thiếu ')+Math.abs(off)));
 s.pool.forEach(id=>{if(s.picks.length<slots)toggle(s,id);});
 wrong.forEach(id=>toggle(s,id));right.forEach(id=>toggle(s,id));advance(s);
 const [h,m]=closing(s);
 s.digits=[String(h-1),String(m+60)];assert.equal(check(s).slot,0);
 s.digits=[String(h),''];assert.match(check(s).why,/còn trống/);
 assert.ok(!hint(s).includes(h+' giờ'));
});
test('nháp bị sửa tay không mở được',()=>{
 const s=evening(1,3,[],5),bad=(change)=>restore(JSON.stringify({...s,...change}),1);
 assert.ok(restore(JSON.stringify(s),1));
 for(const change of [{target:s.target+1000},{pool:['mam']},{step:2},{picks:['river']},{round:-1},{digits:['x','']},{lamps:1},{start:5}])assert.equal(bad(change),null);
 assert.equal(restore(JSON.stringify(s),2),null);assert.equal(restore('{',1),null);
});
test('đường rước bằng phẳng, tránh nhà và nước ở mọi địa hình, khép kín đều',()=>{
 let wide=0,total=0;
 for(const terrain of Object.keys(TERRAINS))for(let seed=1;seed<26;seed++){
  const v=makeVillage('earth',terrain,seed),r=ring(v);
  total++;wide+=r.wide;
  assert.ok(poleSpot(v));
  for(let d=0;d<r.length;d+=.1){
   const a=r.at(d),b=r.at(d+.1);
   assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.13);
   assert.ok(Math.abs(Math.hypot(a.dx,a.dy)-1)<1e-6);
   if(!r.wide)continue;
   const x=Math.round(a.x),y=Math.round(a.y),t=terrainAt(v,x,y),h=v.buildings[x+','+y];
   assert.equal(t.height,r.height);assert.ok(!t.wet);assert.ok(!h||['path','plaza'].includes(h.type));
  }
  assert.equal(new Set(places(r,4,0).map(d=>d.toFixed(3))).size,4);
 }
 assert.ok(wide/total>.9,wide+'/'+total);
});
test('mọi đoàn dựng được mô hình, đứng yên khi giảm chuyển động',()=>{
 const v=make().worlds.earth;
 for(const reduce of [true,false])for(const {id} of [...locals,...games]){
  const mesh=new Mesh(),s={v,reduce,routeSig:'a',weather:{hour:3},tile:(x,y)=>terrainAt(v,x,y),fest:{games:['math','vi','en','math','math','vi','en','vi','en'],nights:4,troupes:[troupe(id),troupe('mam')]}};
  let people=0;
  festMesh(mesh,s,4,p=>{people++;assert.ok(Number.isFinite(p.x+p.y+p.phase));});
  assert.ok(mesh.used>4000&&mesh.vertices.every(Number.isFinite),id);assert.ok(people>1);
  s.weather.hour=0;assert.equal(festSpots(s,4),null);
  s.mamFocus={};const quiet=new Mesh();festMesh(quiet,s,4,()=>assert.fail());assert.equal(quiet.used,0);
 }
});
test('cư dân lùi khỏi đường rước nhưng người ở xa giữ nguyên',()=>{
 const r=ring(make().worlds.earth),q=r.at(2),far={x:q.x+5,y:q.y+5},near={x:q.x+.01,y:q.y};
 const [a,b]=stepAside([far,near],r,[2]);
 assert.equal(a,far);assert.ok(Math.hypot(b.x-q.x,b.y-q.y)>.5);
 assert.deepEqual(stepAside([far,near],r,[2],true),[far]);
});
test('bản đồ giảm nhịp khi không ai chạm và trở lại ngay khi có thao tác',()=>{
 const b=new FrameBudget('auto');
 b.record(0,1);assert.equal(b.rest(0),false);assert.ok(b.due(25));
 assert.equal(b.rest(12001),true);b.record(12001,1);
 assert.equal(b.due(12001+30),false);assert.ok(b.due(12001+42));
 for(let t=12043;t<16000;t+=42)b.record(t,1);
 assert.equal(b.scale,1);
 b.touch(16000);assert.equal(b.rest(16001),false);assert.ok(b.due(16003+25));
});
