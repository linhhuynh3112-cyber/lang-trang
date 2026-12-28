import test from 'node:test';
import assert from 'node:assert/strict';
import {riddles,marks,toned} from '../dist/riddle-rules.js';
import {scenes} from '../dist/riddle-art.js';
import {dice} from '../dist/station-rules.js';

// Breadth-first search with the same taps a child has.
function solve(id,c,ops,limit=60000){
 const r=riddles[id],first=r.start(c),seen=new Set([JSON.stringify({...first,n:0,trips:0})]),queue=[[first,0]];
 for(let i=0;i<queue.length&&i<limit;i++){
  const [st,n]=queue[i];if(r.won(c,st))return n;
  for(const op of ops){const next=r.move(c,st,op).st,k=JSON.stringify({...next,n:0,trips:0});if(!seen.has(k)){seen.add(k);queue.push([next,n+1]);}}
 }
 return null;
}
const ops={
 hole:()=>['small','big','lift','pole','net','stone'],
 jugs:()=>['fill','empty','pour','pot'].flatMap(o=>[o+'-a',o+'-b']),
 ferry:c=>[...c.who.map(w=>'who-'+w),'row'],
 legs:c=>['dogs|1','dogs|-1','dogs|5','shout'],
 tones:()=>[...marks.map(m=>'mark-'+m[0]),'hang']
};
test('mọi câu đố đều giải được bằng thao tác, không câu nào giải ngay từ bước đầu',()=>{
 for(const [id,list] of Object.entries(ops))for(const hard of [false,true])for(let seed=0;seed<25;seed++){
  const c=riddles[id].make(dice(seed*91+3),hard),n=solve(id,c,list(c));
  assert.ok(n>=2&&n<60,[id,hard,seed,n,JSON.stringify(c)].join(' '));
 }
});
test('cân Ba sừng: phải vạch đúng, xếp đá khớp rồi mới cộng; đoán mò không qua',()=>{
 for(const hard of [false,true])for(let seed=0;seed<60;seed++){
  const r=riddles.boat,c=r.make(dice(seed),hard),go=list=>list.reduce((s,o)=>r.move(c,s,o).st,r.start(c));
  assert.ok(!r.won(c,go(['tell|'+c.weight])));assert.ok(!r.won(c,go(['lead','mark','tell|'+c.weight])));
  let left=c.weight;const load=c.stones.flatMap((kg,i)=>{const n=Math.min(9,Math.floor(left/kg));left-=n*kg;return Array(n).fill('stone|'+i+'|1');});
  assert.equal(left,0);
  assert.ok(!r.won(c,go(['lead','mark','lead',...load,'tell|'+(c.weight+10)])));
  assert.ok(r.won(c,go(['lead','mark','lead',...load,'tell|'+c.weight])));
 }
});
test('lệnh tiếng Anh: đúng khi bày đủ và để yên món có Don’t',()=>{
 for(const hard of [false,true])for(let seed=0;seed<80;seed++){
  const r=riddles.orders,c=r.make(dice(seed),hard),go=list=>list.reduce((s,o)=>r.move(c,s,o).st,r.start(c));
  const right=Object.entries(c.want).flatMap(([t,p])=>['toy-'+t,'place-'+p]);
  assert.equal(c.lines.length,c.toys.length);assert.equal(c.lines.filter(l=>l.startsWith('Don')).length,1);
  assert.ok(r.won(c,go([...right,'whistle'])));assert.ok(!r.won(c,go(['whistle'])));
  assert.ok(!r.won(c,go([...right,'toy-'+c.leave,'place-table','whistle'])));
 }
});
test('đổi dấu cho ra đúng chữ Việt, thao tác lạ không đổi gì, mọi cảnh vẽ được',()=>{
 assert.deepEqual(marks.map(m=>toned('ma',m[0])),['ma','mà','má','mả','mã','mạ']);assert.equal(toned('cu','tilde'),'cũ');assert.equal(toned('ve','tilde'),'vẽ');
 for(const [id,r] of Object.entries(riddles))for(const hard of [false,true])for(let seed=0;seed<12;seed++){
  const c=r.make(dice(seed),hard);let st=r.start(c);
  for(const op of ['','x-y','fill-z','toy-zz','place-zz','who-zz','stone|9|1','stone|0|7','dogs|x','mark-zz','__proto__'])assert.deepEqual(r.move(c,st,op).st,st,id+op);
  for(const text of [r.ask(c),r.moral(c),...r.hints,scenes[id](c,st,r.depth?.(c,st))])assert.doesNotMatch(text,/undefined|NaN|\[object/);
 }
});
