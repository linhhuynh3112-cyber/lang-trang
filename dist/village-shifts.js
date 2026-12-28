import {key} from './world.js';

// Who is outside, and who has an errand. Everyone still lives, works and
// produces as before: this only decides what the map shows. Derived from the
// village clock, so a reload shows the same faces.
export const crowdLimit=(total,hour,sky)=>{
 if(hour===3)return Math.min(4,Math.floor(total/3));
 if(total<=8)return total;
 return Math.min(total,['rain','snow','dust'].includes(sky)?9:16);
};
const perSite=3,turn=75;
export function shifts(walkers,hour,second,sky){
 const people=walkers.filter(w=>w.id>=0),n=people.length,limit=crowdLimit(n,hour,sky),out=new Map();
 if(!n)return out;
 // Four neighbours swap places each turn, never the whole square at once.
 const start=(Math.floor(second/turn)*4+hour*5)%n,sites=new Map();
 if(hour===3){
  // The first household always sleeps. A few others enjoy the cool air.
  for(let i=0;out.size<limit&&i<n;i++){const w=people[n-1-i];if(w!==people[0])out.set(w.id,'night');}
  return out;
 }
 const order=people.map((_,i)=>people[(i+(limit<n?start:0))%n]);
 for(const w of order){
  if(out.size>=limit)break;
  const site=key(w.job.x,w.job.y),busy=sites.get(site)||0;
  // One in four carries goods between places. So does anyone whose
  // workplace already has three pairs of hands.
  const carry=out.size%4===3||busy>=(w.job.type==='plaza'?2:perSite);
  if(!carry)sites.set(site,busy+1);
  out.set(w.id,carry?'errand':'work');
 }
 return out;
}
const stopNames={house:'nhà bà con',garden:'vườn rau',greenhouse:'nhà kính',pond:'ao cá',school:'trường học',library:'thư viện',centre:'nhà thí nghiệm',workshop:'xưởng',station:'trạm',market:'chợ',dock:'bến thuyền',hall:'nhà làng',plaza:'sân chung'};
// The square already holds the hearth, the advisers and lunch, so goods go
// elsewhere. Pick up at work, call at another place, then come back.
export function errandStop(v,w,second){
 const sites=Object.values(v.buildings).filter(b=>b.type!=='plaza'&&stopNames[b.type]&&(b.x!==w.job.x||b.y!==w.job.y))
  .sort((a,b)=>Math.hypot(a.x-w.job.x,a.y-w.job.y)-Math.hypot(b.x-w.job.x,b.y-w.job.y)||a.x-b.x||a.y-b.y).slice(1,7);
 const leg=Math.floor((second+w.id*17)/34);
 if(!sites.length||leg%2)return {site:w.job,name:stopNames[w.job.type]||'nơi làm',back:true};
 const site=sites[(leg/2+w.id)%sites.length];
 return {site,name:stopNames[site.type]};
}

// Turn people who share a place towards each other. Pure presentation: feet
// and routes stay where the traffic code put them.
export function gather(actors,time){
 const free=actors.filter(p=>p.id>=0&&!p.walking&&!p.waiting&&p.opacity!==0),used=new Set();
 const face=(a,b)=>{a.dx=b.x-a.x;a.dy=b.y-a.y;};
 const near=(a,list,far)=>list.filter(b=>b!==a&&!used.has(b)).map(b=>[Math.hypot(a.x-b.x,a.y-b.y),b]).filter(([d])=>d>.2&&d<far).sort((m,n)=>m[0]-n[0])[0];
 for(const a of free.filter(p=>p.activity==='shuttle')){
  if(used.has(a))continue;
  used.add(a);
  const hit=near(a,free.filter(p=>p.activity==='shuttle'),1.9);
  const u=(time*.62+a.id*.31)%1;
  if(!hit){
   // Alone: keep it up on one foot.
   a.flight={reach:.42,u:u*2%1};a.kick=kickAt(u*2%1);continue;
  }
  const [reach,b]=hit;used.add(b);face(a,b);face(b,a);
  a.kick=kickAt(u);b.kick=kickAt((u+.5)%1);
  a.flight={reach,u:u<.5?u*2:2-u*2};
 }
 for(const need of ['meal','tea']){
  const list=free.filter(p=>p.activity===need&&!used.has(p));
  for(const a of list){
   if(used.has(a))continue;
   const table=[a,...list.filter(b=>b!==a&&!used.has(b)&&Math.hypot(a.x-b.x,a.y-b.y)<1.15)].slice(0,4);
   table.forEach(p=>used.add(p));
   if(table.length<2)continue;
   const c={x:table.reduce((n,p)=>n+p.x,0)/table.length,y:table.reduce((n,p)=>n+p.y,0)/table.length};
   table.forEach((p,i)=>{if(Math.hypot(c.x-p.x,c.y-p.y)>.05)face(p,c);p.host=i===0||table.length===2&&Math.hypot(a.x-p.x,a.y-p.y)>.8;});
  }
 }
}
const kickAt=u=>{const d=Math.min(u,1-u);return Math.max(0,1-d/.16);};
