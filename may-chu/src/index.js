// The sender behind Làng Trạng's phone notices. It keeps an address to knock on and
// the hours to knock, nothing about the child, the village or the lessons.
import {newKeys,knock} from './push.js';

const kinds=/^(lang|hoc[0-3])$/,maxAhead=8*864e5;
// Only the push services of the browsers. Anything else would let a stranger
// make this server call addresses of their choice.
const homes=/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)+notify\.windows\.com)$/;
export function cleanSub(sub){
 try{
  const u=new URL(sub.endpoint);
  if(u.protocol!=='https:'||u.port||u.username||!homes.test(u.hostname)||sub.endpoint.length>1000)return null;
  const {p256dh,auth}=sub.keys;
  if(!/^[\w-]{87}=?$/.test(p256dh)||!/^[\w-]{22}={0,2}$/.test(auth))return null;
  return {endpoint:sub.endpoint,p256dh,auth};
 }catch{return null;}
}
export function cleanTimes(list,now=Date.now()){
 if(!Array.isArray(list)||list.length>6)return null;
 const out=[];
 for(const n of list){
  if(!kinds.test(n?.kind)||!Number.isSafeInteger(n.at)||n.at<now-6e4||n.at>now+maxAhead)return null;
  out.push({at:n.at,kind:n.kind});
 }
 return out;
}
async function ready(db){
 await db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS may (endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL, thu INTEGER NOT NULL DEFAULT 0)'),
  db.prepare('CREATE TABLE IF NOT EXISTS hen (endpoint TEXT NOT NULL, kind TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (endpoint, kind))'),
  db.prepare('CREATE INDEX IF NOT EXISTS hen_at ON hen (at)'),
  db.prepare('CREATE TABLE IF NOT EXISTS khoa (id INTEGER PRIMARY KEY CHECK (id=1), pub TEXT NOT NULL, key TEXT NOT NULL)')
 ]);
}
// The signing key is made once, on the first visit, and never leaves the database.
let known;
async function keysOf(db){
 if(known)return known;
 await ready(db);
 let row=await db.prepare('SELECT pub, key FROM khoa WHERE id=1').first();
 if(!row){
  const made=await newKeys();
  await db.prepare('INSERT OR IGNORE INTO khoa (id, pub, key) VALUES (1, ?, ?)').bind(made.pub,made.key).run();
  row=await db.prepare('SELECT pub, key FROM khoa WHERE id=1').first();
 }
 return known=row;
}
const forget=(db,endpoint)=>db.batch([db.prepare('DELETE FROM hen WHERE endpoint=?').bind(endpoint),db.prepare('DELETE FROM may WHERE endpoint=?').bind(endpoint)]);

export async function sendDue(env,now=Date.now()){
 const keys=await keysOf(env.DB);
 // Late by more than two hours is worse than never.
 await env.DB.prepare('DELETE FROM hen WHERE at<?').bind(now-72e5).run();
 // The free plan allows 50 calls a run. The rest go a minute later.
 const {results}=await env.DB.prepare('SELECT h.endpoint, h.kind, h.at, m.p256dh, m.auth FROM hen h JOIN may m ON m.endpoint=h.endpoint WHERE h.at<=? ORDER BY h.at LIMIT 35').bind(now).all();
 if(!results.length)return 0;
 // Taken off the list first, so a slow run can never ring a phone twice.
 await env.DB.batch(results.map(r=>env.DB.prepare('DELETE FROM hen WHERE endpoint=? AND kind=? AND at=?').bind(r.endpoint,r.kind,r.at)));
 const gone=[];
 await Promise.all(results.map(async r=>{try{const a=await knock(r,r.kind,keys,env.CONTACT);if([404,410].includes(a.status))gone.push(r.endpoint);else if(!a.ok)console.log('push',a.status,new URL(r.endpoint).hostname);}catch(e){console.log('push',e.message);}}));
 if(gone.length)await env.DB.batch(gone.flatMap(e=>[env.DB.prepare('DELETE FROM hen WHERE endpoint=?').bind(e),env.DB.prepare('DELETE FROM may WHERE endpoint=?').bind(e)]));
 return results.length;
}
export async function answer(request,env,now=Date.now()){
 const origin=request.headers.get('origin')||'',allowed=env.GAME.split(',').map(s=>s.trim()),path=new URL(request.url).pathname;
 const headers={'access-control-allow-origin':allowed.includes(origin)?origin:allowed[0],vary:'origin','cache-control':'no-store'};
 const say=(body,status=200)=>Response.json(body,{status,headers});
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{...headers,'access-control-allow-methods':'GET, POST','access-control-allow-headers':'content-type','access-control-max-age':'86400'}});
 if(request.method==='GET'&&path==='/')return say({ok:true,game:'Làng Trạng',san_sang:!!(await keysOf(env.DB)).pub});
 if(request.method==='GET'&&path==='/khoa')return say({key:(await keysOf(env.DB)).pub});
 if(request.method!=='POST'||!allowed.includes(origin))return say({error:'no'},request.method==='POST'?403:404);
 const raw=await request.text();
 let body;try{if(raw.length>4000)throw 0;body=JSON.parse(raw);}catch{return say({error:'body'},400);}
 const keys=await keysOf(env.DB);
 if(path==='/xoa'){if(typeof body?.endpoint==='string')await forget(env.DB,body.endpoint);return say({ok:true});}
 const sub=cleanSub(body?.sub);if(!sub)return say({error:'sub'},400);
 const keep=env.DB.prepare('INSERT INTO may (endpoint, p256dh, auth) VALUES (?, ?, ?) ON CONFLICT(endpoint) DO UPDATE SET p256dh=excluded.p256dh, auth=excluded.auth').bind(sub.endpoint,sub.p256dh,sub.auth);
 if(path==='/dat'){
  const times=cleanTimes(body.nhac,now);if(!times)return say({error:'times'},400);
  await env.DB.batch([keep,env.DB.prepare('DELETE FROM hen WHERE endpoint=?').bind(sub.endpoint),...times.map(t=>env.DB.prepare('INSERT OR REPLACE INTO hen (endpoint, kind, at) VALUES (?, ?, ?)').bind(sub.endpoint,t.kind,t.at))]);
  return say({ok:true,so:times.length});
 }
 if(path==='/thu'){
  await keep.run();
  // One trial a minute for each phone.
  const turn=await env.DB.prepare('UPDATE may SET thu=? WHERE endpoint=? AND thu<?').bind(now,sub.endpoint,now-6e4).run();
  if(!turn.meta.changes)return say({error:'wait'},429);
  const a=await knock(sub,'thu',keys,env.CONTACT);
  return say({ok:a.ok,status:a.status},a.ok?200:502);
 }
 return say({error:'no'},404);
}
export default {
 fetch:(request,env)=>answer(request,env).catch(e=>{console.log(e.stack);return Response.json({error:'server'},{status:500,headers:{'access-control-allow-origin':env.GAME.split(',')[0]}});}),
 scheduled:(event,env,ctx)=>ctx.waitUntil(sendDue(env))
};
