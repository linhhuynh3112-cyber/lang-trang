import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {noticePlan,quiet,gap} from '../dist/notify-plan.js';
import {seal,from64,to64,newKeys,pass} from '../may-chu/src/push.js';
import {cleanSub,cleanTimes} from '../may-chu/src/index.js';

const at=(h,m=0)=>new Date(2026,11,28,h,m).getTime();
const game=()=>{const s=newGame('earth','valley','human','female',82);for(const b of Object.values(s.worlds.earth.buildings))delete b.startedAt;return s;};
test('daily invitations thin out and then stop',()=>{
 const p=noticePlan(game(),{daily:true,hour:18},at(10));
 assert.deepEqual(p.map(n=>[new Date(n.at).getDate(),new Date(n.at).getHours(),n.kind]),[[29,18,'hoc0'],[30,18,'hoc1'],[1,18,'hoc2'],[4,18,'hoc3']]);
 for(const n of p)assert.ok(n.title&&n.body.length<100&&['dino','road'].includes(n.open));
 assert.equal(new Date(noticePlan(game(),{daily:true,hour:3},at(10))[0].at).getHours(),18);
});
test('village work rings once, not at night and not twice in a row',()=>{
 const s=game(),v=s.worlds.earth,b=Object.values(v.buildings)[0],now=at(15);
 b.startedAt=now;v.crop={at:now};
 const [n,...rest]=noticePlan(s,{village:true},now);
 assert.equal(rest.length,0);assert.equal(n.at,now+120e3);assert.match(n.body,/đã xây xong\. Luống rau/);
 assert.equal(noticePlan(s,{village:true},now,n.at-gap+1).length,0);
 assert.equal(noticePlan(s,{village:false},now).length,0);
 b.startedAt=v.crop.at=at(21);assert.equal(noticePlan(s,{village:true},at(21)).length,0);
 assert.ok(quiet(at(20,30))&&quiet(at(6,29))&&!quiet(at(6,30))&&!quiet(at(20,29)));
 assert.deepEqual(noticePlan(null,{village:true,daily:true}),[]);
});
test('sealing matches the worked example in RFC 8291',async()=>{
 const pub='BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8',raw=from64(pub);
 const jwk={kty:'EC',crv:'P-256',x:to64(raw.slice(1,33)),y:to64(raw.slice(33))},EC={name:'ECDH',namedCurve:'P-256'};
 const pair={publicKey:await crypto.subtle.importKey('jwk',jwk,EC,true,[]),privateKey:await crypto.subtle.importKey('jwk',{...jwk,d:'yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw'},EC,true,['deriveBits'])};
 const out=await seal('When I grow up, I want to be a watermelon',{p256dh:'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4',auth:'BTBZMqHH6r4Tts7J_aSIgg'},pair,from64('DGv6ra1nlYgDCS1FRnbzlw'));
 assert.equal(to64(out),'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN');
});
test('the pass is signed for the right push service',async()=>{
 const keys=await newKeys(),[,t]=/t=([^,]+),/.exec(await pass('https://web.push.apple.com/abc',keys,'https://x.y',0)),[h,b,s]=t.split('.');
 assert.deepEqual(JSON.parse(atob(b)),{aud:'https://web.push.apple.com',exp:43200,sub:'https://x.y'});
 const key=await crypto.subtle.importKey('raw',from64(keys.pub),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
 assert.ok(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,from64(s),new TextEncoder().encode(h+'.'+b)));
});
test('the sender refuses strange addresses and times',()=>{
 const keys={p256dh:'B'.repeat(87),auth:'a'.repeat(22)},ok=e=>!!cleanSub({endpoint:e,keys});
 assert.ok(ok('https://fcm.googleapis.com/fcm/send/x'));assert.ok(ok('https://web.push.apple.com/Q'));
 for(const bad of ['http://fcm.googleapis.com/x','https://evil.com/','https://fcm.googleapis.com.evil.com/','https://evilpush.apple.com/','https://127.0.0.1/','https://fcm.googleapis.com:8080/','khong'])assert.ok(!ok(bad),bad);
 assert.equal(cleanSub(null),null);assert.equal(cleanSub({endpoint:'https://web.push.apple.com/Q',keys:{}}),null);
 const now=at(9);
 assert.deepEqual(cleanTimes([{at:now+1,kind:'lang',ten:'Bé'}],now),[{at:now+1,kind:'lang'}]);
 for(const bad of [[{at:now+9*864e5,kind:'lang'}],[{at:now,kind:'x'}],[{at:'1',kind:'lang'}],Array(7).fill({at:now,kind:'lang'}),{}])assert.equal(cleanTimes(bad,now),null);
});
test('the sender keeps, sends once and forgets',async t=>{
 const {DatabaseSync}=await import('node:sqlite'),{answer,sendDue}=await import('../may-chu/src/index.js');
 const db=new DatabaseSync(':memory:');
 const prepare=sql=>({sql,args:[],bind(...a){return {...this,args:a};},async first(){return db.prepare(this.sql).get(...this.args)??null;},async all(){return {results:db.prepare(this.sql).all(...this.args)};},async run(){return {meta:{changes:db.prepare(this.sql).run(...this.args).changes}};}});
 const env={DB:{prepare,batch:async l=>{for(const s of l)await s.run();}},GAME:'https://choi.vn',CONTACT:'https://choi.vn'};
 const phone=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
 const sub={endpoint:'https://fcm.googleapis.com/fcm/send/a',keys:{p256dh:to64(await crypto.subtle.exportKey('raw',phone.publicKey)),auth:to64(new Uint8Array(16))}};
 const knocks=[];let status=201;t.mock.method(globalThis,'fetch',async(u,o)=>{knocks.push([u,o]);return new Response(null,{status});});
 const post=(p,body,origin='https://choi.vn',now)=>answer(new Request('https://may.vn'+p,{method:'POST',headers:{origin},body:JSON.stringify(body)}),env,now).then(async r=>[r.status,await r.json()]);
 const now=at(9),row=()=>db.prepare('SELECT count(*) n FROM hen').get().n;
 const key=await answer(new Request('https://may.vn/khoa'),env).then(r=>r.json());assert.equal(from64(key.key).length,65);
 assert.equal((await post('/dat',{sub,nhac:[]},'https://la.vn',now))[0],403);
 assert.deepEqual(await post('/dat',{sub,nhac:[{at:now+6e4,kind:'lang'},{at:now+864e5,kind:'hoc0'}]},undefined,now),[200,{ok:true,so:2}]);
 await post('/dat',{sub,nhac:[{at:now+6e4,kind:'lang'},{at:now+864e5,kind:'hoc0'}]},undefined,now);assert.equal(row(),2);
 assert.equal(await sendDue(env,now),0);assert.equal(await sendDue(env,now+6e4),1);assert.equal(await sendDue(env,now+6e4),0);
 assert.equal(knocks.length,1);assert.equal(knocks[0][0],sub.endpoint);assert.match(knocks[0][1].headers.authorization,/^vapid t=/);assert.equal(row(),1);
 assert.equal((await post('/thu',{sub},undefined,now))[0],200);assert.equal((await post('/thu',{sub},undefined,now+3e4))[0],429);
 // A phone that removed the game leaves nothing behind.
 status=410;assert.equal(await sendDue(env,now+864e5),1);assert.equal(db.prepare('SELECT count(*) n FROM may').get().n,0);
 status=201;await post('/dat',{sub,nhac:[{at:now+6e4,kind:'lang'}]},undefined,now);await post('/xoa',{endpoint:sub.endpoint});assert.equal(row(),0);
 await post('/dat',{sub,nhac:[{at:now,kind:'lang'}]},undefined,now);const n=knocks.length;await sendDue(env,now+3*36e5);assert.equal(knocks.length,n);
});
test('bé đang trong truyện thì lời mời nhắc đúng chương',async()=>{
 const {beginStory}=await import('../dist/story-rules.js'),s=game();s.story=beginStory();
 const [n]=noticePlan(s,{daily:true,hour:18},at(10));assert.equal(n.title,'Chương 1 · Đốm lửa đầu tiên');assert.equal(n.open,'quest');
});
