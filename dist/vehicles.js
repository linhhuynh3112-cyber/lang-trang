// What people of each age and planet travel in, where it runs, and how it gives way.
// Everything here is worked out from the village each time. Nothing goes into the save.
import {key,terrainAt,inVillage} from './world.js';
import {roads} from './residents.js';

// tale marks the ones we made up. seat says somebody can climb aboard.
export const vehicles={
 cang:{name:'Cáng kéo',speed:.26,long:.62,fact:'Khi chưa có bánh xe, người ta buộc đồ lên hai cây sào rồi kéo lê trên đất.'},
 quet:{name:'Xe quệt trâu kéo',speed:.24,long:1,seat:1,fact:'Xe quệt không có bánh. Nó trượt trên bùn nên trâu kéo lúa ra khỏi ruộng rất tiện.'},
 bo:{name:'Xe bò bánh gỗ đặc',speed:.25,long:1,seat:1,fact:'Những bánh xe đầu tiên là miếng gỗ đặc ghép lại, có từ hơn năm nghìn năm trước.'},
 ngua:{name:'Xe ngựa bánh nan hoa',speed:.46,long:.95,seat:1,fact:'Bánh có nan hoa nhẹ hơn bánh gỗ đặc, nhờ vậy xe chạy nhanh hơn nhiều.'},
 cutkit:{name:'Xe cút kít',speed:.27,long:.62,fact:'Chỉ có một bánh. Bánh đỡ phần lớn sức nặng nên một người đẩy được cả đống hàng.'},
 kieu:{name:'Xe ngựa có mui',speed:.38,long:1.1,seat:1,fact:'Mui xe che nắng mưa cho khách và cho hàng đi chợ xa.'},
 dap:{name:'Xe đạp',speed:.42,long:.46,seat:1,fact:'Chân đạp làm xích quay, xích kéo bánh sau. Xe đạp không cần xăng, không nhả khói.'},
 oto:{name:'Xe hơi đời đầu',speed:.5,long:.62,seat:1,fact:'Chiếc xe chạy xăng của ông Karl Benz được cấp bằng sáng chế năm 1886 chỉ có ba bánh. Xe đời sau mới có bốn bánh.'},
 may:{name:'Xe máy',speed:.55,long:.46,seat:1,fact:'Ngồi xe máy là phải đội mũ bảo hiểm và cài quai, cả người lái lẫn người ngồi sau.'},
 xehoi:{name:'Xe hơi',speed:.58,long:.62,seat:1,fact:'Ngồi trên xe hơi phải thắt dây an toàn, kể cả khi đi rất gần.'},
 buyt:{name:'Xe buýt điện',speed:.42,long:.86,seat:1,fact:'Một xe buýt chở được vài chục người, nên đường bớt đông và không khí sạch hơn.'},
 tulai:{name:'Xe tự lái',speed:.5,long:.6,seat:1,tale:1,fact:'Xe nhìn đường bằng máy quay và cảm biến. Ở làng ta, xe còn biết nhường gà qua đường.'},
 giao:{name:'Máy bay giao hàng',speed:.6,long:.4,air:1,fact:'Bốn cánh quạt quay ngược chiều nhau từng đôi để máy bay không bị xoay tròn.'},
 luna:{name:'Xe Mặt Trăng',speed:.34,long:.7,seat:1,fact:'Năm 1971, người ta lái xe trên Mặt Trăng lần đầu. Bánh xe đan bằng lưới kim loại, không cần bơm hơi.'},
 nhay:{name:'Khoang nhảy',speed:.34,long:.5,seat:1,tale:1,hop:1,fact:'Sức hút trên Mặt Trăng chỉ bằng khoảng một phần sáu Trái Đất, nên nhún nhẹ là bay cao.'},
 sau:{name:'Rô-bốt sáu bánh',speed:.2,long:.6,fact:'Rô-bốt thám hiểm trên Sao Hỏa có sáu bánh. Mỗi bánh có động cơ riêng để leo qua đá.'},
 khoang:{name:'Xe khoang kín',speed:.34,long:.8,seat:1,tale:1,fact:'Không khí Sao Hỏa rất loãng, không thở được. Muốn đi xa phải ngồi trong khoang kín.'},
 truc:{name:'Trực thăng Sao Hỏa',speed:.5,long:.4,air:1,fact:'Năm 2021, trực thăng nhỏ Ingenuity bay lần đầu trên Sao Hỏa. Cánh phải quay thật nhanh vì không khí loãng.'},
 docmoc:{name:'Thuyền độc mộc',speed:.24,long:.9,water:1,seat:1,fact:'Cả chiếc thuyền làm từ một thân cây, đục rỗng ở giữa.'},
 cheo:{name:'Thuyền chèo',speed:.28,long:1,water:1,seat:1,fact:'Mái chèo đẩy nước về phía sau, nước đẩy thuyền đi về phía trước.'},
 buom:{name:'Thuyền buồm',speed:.36,long:1,water:1,seat:1,fact:'Buồm hứng gió để đẩy thuyền, người lái chỉ cần giữ hướng.'},
 hoinuoc:{name:'Tàu hơi nước',speed:.36,long:1.1,water:1,seat:1,fact:'Đốt than đun sôi nước, hơi nước đẩy máy làm guồng quay.'},
 cano:{name:'Ca nô',speed:.5,long:.8,water:1,seat:1,fact:'Lên ca nô phải mặc áo phao trước, rồi mới ngồi xuống.'},
 mattroi:{name:'Thuyền điện mặt trời',speed:.4,long:.95,water:1,seat:1,fact:'Tấm pin trên mái đổi ánh nắng thành điện để chạy máy.'}
};
const earth=[['cang'],['quet','cang'],['bo','quet'],['ngua','bo'],['kieu','cutkit'],['oto','dap','dap'],['buyt','may','xehoi','dap'],['tulai','dap','tulai']];
const rivers=['docmoc','docmoc','cheo','buom','buom','hoinuoc','cano','mattroi'];
export function fleetFor(planet,period){
 if(planet==='moon')return {road:['luna','nhay','luna'],air:[],water:'mattroi'};
 if(planet==='mars')return {road:['khoang','sau'],air:['truc'],water:'mattroi'};
 return {road:earth[period],air:period===7?['giao']:[],water:rivers[period]};
}
export const travelIn=(planet,period)=>{const f=fleetFor(planet,period);return [...new Set([...f.road,...f.air,f.water])].map(k=>vehicles[k].name);};

const ways=[[1,0],[0,1],[-1,0],[0,-1]];
// The longest walk between two ends of a connected patch of plots.
function longest(cells,joined){
 const far=start=>{const prev=new Map([[start,null]]),queue=[start];for(const k of queue)for(const n of joined(k))if(cells.has(n)&&!prev.has(n)){prev.set(n,k);queue.push(n);}
  const path=[];for(let k=queue.at(-1);k;k=prev.get(k))path.push(k.split(',').map(Number));return {path,seen:prev};};
 const left=new Set(cells),runs=[];
 while(left.size){const a=far(left.values().next().value),b=far(key(...a.path[0]));for(const k of a.seen.keys())left.delete(k);if(b.path.length>1)runs.push(b.path);}
 return runs.sort((a,b)=>b.length-a.length);
}
// Out along the right-hand side, round the end, and back along the other.
export function laneLoop(path,side){
 const right=([a,b],[c,d])=>[-(d-b)*side,(c-a)*side],one=p=>p.map(([x,y],i)=>{const n=i?right(p[i-1],p[i]):null,m=i<p.length-1?right(p[i],p[i+1]):null;if(!n)return [x+m[0],y+m[1]];if(!m)return [x+n[0],y+n[1]];const straight=n[0]===m[0]&&n[1]===m[1];return straight?[x+n[0],y+n[1]]:[x+n[0]+m[0],y+n[1]+m[1]];});
 const cap=p=>{const [a,b]=p.slice(-2),d=[b[0]-a[0],b[1]-a[1]];return [[b[0]+d[0]*side,b[1]+d[1]*side]];},back=path.slice().reverse();
 let points=[...one(path),...cap(path),...one(back),...cap(back)];
 // Cut the corners twice, so nothing turns on the spot.
 for(let k=0;k<2;k++)points=points.flatMap((p,i)=>{const q=points[(i+1)%points.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),r=Math.min(.25,.16/(l||1));return [p.map((n,j)=>n+(q[j]-n)*r),p.map((n,j)=>q[j]+(n-q[j])*r)];});
 const lengths=[0];points.forEach((p,i)=>{const q=points[(i+1)%points.length];lengths.push(lengths[i]+Math.hypot(q[0]-p[0],q[1]-p[1]));});
 return {points,lengths,total:lengths.at(-1)};
}
export function alongLoop(loop,distance){
 const d=((distance%loop.total)+loop.total)%loop.total;let lo=0,hi=loop.points.length-1;
 while(lo<hi){const m=(lo+hi+1)>>1;if(loop.lengths[m]<=d)lo=m;else hi=m-1;}
 const a=loop.points[lo],b=loop.points[(lo+1)%loop.points.length],l=loop.lengths[lo+1]-loop.lengths[lo]||1,f=(d-loop.lengths[lo])/l;
 return {x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,dx:(b[0]-a[0])/l,dy:(b[1]-a[1])/l};
}
// Wheels keep to level street and off the square, the bridges and the doorsteps.
export function streetRuns(v){
 const net=roads(v),cells=new Set([...net.keys()].filter(k=>{const b=v.buildings[k];return !b||b.type==='path';})),high=k=>terrainAt(v,...k.split(',').map(Number)).height;
 return longest(cells,k=>[...net.get(k).keys()].filter(n=>cells.has(n)&&high(n)===high(k)));
}
export function riverRuns(v){
 const cells=new Set(),r=Math.min(v.radius+1,12);
 for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)if(terrainAt(v,x,y).wet&&!v.buildings[key(x,y)])cells.add(key(x,y));
 return longest(cells,k=>{const [x,y]=k.split(',').map(Number);return ways.map(([a,b])=>key(x+a,y+b));}).filter(p=>p.length>3);
}
export function makeFleet(v,period){
 const plan=fleetFor(v.planet,period),runs=streetRuns(v),list=[];
 const add=(kind,loop,at,extra={})=>list.push({id:-300-list.length,kind,loop,at:at*loop.total,wait:0,roll:0,...extra});
 // One vehicle for every five plots of street, never more than four.
 const streets=runs.slice(0,2).map(p=>({loop:laneLoop(p,.125),size:p.length})),room=Math.min(4,Math.ceil(streets.reduce((n,s)=>n+s.size,0)/5));
 const kinds=streets.length?plan.road.slice(0,room):[],lane=i=>i%2&&streets[1]?.size>2?1:0;
 kinds.forEach((kind,i)=>{const on=lane(i),mates=kinds.map((_,j)=>j).filter(j=>lane(j)===on);add(kind,streets[on].loop,(mates.indexOf(i)/mates.length+.32+on*.2)%1);});
 const river=riverRuns(v)[0];if(river)add(plan.water,laneLoop(river,.17),.3);
 for(const kind of plan.air){const hub=Object.values(v.buildings).find(b=>b.type==='plaza')||{x:0,y:0},ring=Array.from({length:28},(_,i)=>[hub.x+3.4*Math.cos(i*Math.PI/14),hub.y+2.6*Math.sin(i*Math.PI/14)]),lengths=[0];ring.forEach((p,i)=>{const q=ring[(i+1)%28];lengths.push(lengths[i]+Math.hypot(q[0]-p[0],q[1]-p[1]));});add(kind,{points:ring,lengths,total:lengths.at(-1)},.1);}
 for(const c of list)Object.assign(c,alongLoop(c.loop,c.at));
 return list;
}
// Move on by dt seconds. Vehicles brake for whoever is right in front, and after a short
// wait creep past, while people step aside for them.
export function driveFleet(fleet,dt,people=[]){
 for(const c of fleet){
  const kind=vehicles[c.kind],reach=kind.long/2+.24;let blocked=false;
  if(!kind.air)for(const p of [...people,...fleet]){
   if(p===c||p.opacity===0||vehicles[p.kind]?.air||!!vehicles[p.kind]?.water!==!!kind.water)continue;
   const ox=p.x-c.x,oy=p.y-c.y,ahead=ox*c.dx+oy*c.dy,beside=Math.abs(ox*c.dy-oy*c.dx),room=reach+(p.kind?vehicles[p.kind].long/2:0);
   if(ahead>.02&&ahead<room&&beside<.13){blocked=true;break;}
  }
  c.wait=blocked?c.wait+dt:Math.max(0,c.wait-dt*2);
  const target=kind.speed*(blocked?(c.wait>1.3?.35:0):1);c.pace=(c.pace??target)+(target-(c.pace??target))*Math.min(1,dt*4);
  const step=c.pace*dt;c.at=(c.at+step)%c.loop.total;c.roll+=step;Object.assign(c,alongLoop(c.loop,c.at));
 }
 return fleet;
}
