// The market stall: a small, honest model of money for a nine-year-old.
// Its xu never turn into vàng, năng lượng or điểm ngoại giao, and the other
// way round, so every village reward still comes from learning.
import {hash,random} from './question-bank.js';

export const wares={
 greens:{name:'Rau muống',unit:'bó',cost:2,price:3,keeps:false,note:'Trời nào cũng có người mua. Không bán hết thì héo.'},
 cakes:{name:'Bánh ú',unit:'chiếc',cost:3,price:5,keeps:false,note:'Bán khá đều. Để qua phiên thì hỏng.'},
 kites:{name:'Diều giấy',unit:'cánh',cost:4,price:8,keeps:true,sky:'sun',note:'Trời nắng rất đắt hàng, trời mưa hầu như ế. Cất lại được.'},
 hats:{name:'Áo tơi lá',unit:'chiếc',cost:4,price:8,keeps:true,sky:'rain',note:'Trời mưa rất đắt hàng, trời nắng hầu như ế. Cất lại được.'}
};
// Made by hand in the child's own craft village: a good price, but only a few
// pieces are ready for each session.
const byHand=(name,unit)=>({name,unit,cost:5,price:9,keeps:true,craft:true,note:'Hàng của làng nghề. Làm tay nên mỗi phiên chỉ có 4 món.'});
Object.assign(wares,{gom:byHand('Bát gốm','chiếc'),lua:byHand('Khăn lụa','chiếc'),tranh:byHand('Tranh Tết','tờ'),non:byHand('Nón lá','chiếc')});
export const kinds=Object.keys(wares);
export const kindsOf=s=>kinds.filter(k=>!wares[k].craft||s.worlds[s.origin].guild===k||stallOf(s).stock[k]>0);
export const most=(s,k)=>wares[k].craft?s.worlds[s.origin].guild===k?4:0:room(stallOf(s));
export const tags={low:{name:'Rẻ',step:-1,pull:1.5},fair:{name:'Vừa',step:0,pull:1},high:{name:'Cao',step:2,pull:.5}};
// Bought from the spending jar. "need" helps the stall work, "want" is for joy.
export const things={
 awning:{name:'Bạt che mưa',price:12,need:true,why:'Trời mưa khách vẫn đứng xem hàng được, nên sạp bán thêm được rau và bánh.'},
 basket:{name:'Thúng lót lá',price:10,need:true,why:'Rau, bánh còn thừa được bà con mua lại với giá 1 xu mỗi món.'},
 lantern:{name:'Đèn lồng cá chép',price:9,need:false,why:'Sạp đẹp hơn, nhưng không có đèn thì vẫn bán hàng được.'},
 cat:{name:'Mèo gỗ vẫy tay',price:14,need:false,why:'Chú mèo rất vui mắt, nhưng số hàng bán ra vẫn như cũ.'}
};
export const goals={
 bike:{name:'Xe đạp thồ',price:40,why:'Chở được nhiều hơn: mỗi món nhập tối đa 14 thay vì 10.'},
 drum:{name:'Trống hội cho đội múa lân',price:60,why:'Món lớn, phải để dành nhiều phiên mới mua được.'},
 boat:{name:'Thuyền nan',price:90,why:'Có thuyền, khách bên kia sông ghé sạp: mỗi món thêm 1 người mua.'}
};
export const works=[[8,'Ghế tre ở sân làng'],[20,'Chum nước mát cho khách qua đường'],[40,'Giá sách dùng chung']];
export const lessons={
 wage:['Tiền công','Em bỏ sức làm việc và nhận tiền công. Đó là một cách kiếm tiền.'],
 capital:['Vốn','Tiền bỏ ra để nhập hàng gọi là vốn. Bỏ vốn rồi mới có hàng bán.'],
 profit:['Lãi','Tiền thu nhiều hơn vốn thì có lãi. Lãi = tiền thu − vốn.'],
 loss:['Lỗ','Tiền thu ít hơn vốn thì bị lỗ. Phiên sau nhập ít lại hoặc đổi mặt hàng.'],
 spread:['Chia rủi ro','Nhập nhiều loại hàng thì một loại ế vẫn còn loại khác bán được.'],
 price:['Giá và khách','Bán rẻ thì nhiều người mua, mỗi món lời ít. Bán đắt thì ngược lại.'],
 save:['Để dành','Cất một phần tiền trước khi tiêu, em sẽ mua được món lớn.'],
 interest:['Tiền lãi gửi góp','Quỹ làng dùng tiền em gửi và trả thêm cho em một ít.'],
 need:['Cần và muốn','Món cần giúp việc chạy được. Món muốn làm em vui. Lo món cần trước.'],
 loan:['Vay và trả','Tiền vay phải trả lại, kèm thêm một ít. Chỉ vay khi biết mình trả được.'],
 reserve:['Quỹ dự phòng','Chuyện bất ngờ luôn có thể xảy ra. Có tiền để dành thì đỡ lo.'],
 share:['Sẻ chia','Mỗi người góp một ít, cả làng có thêm thứ dùng chung.']
};
export const wage=6,repair=6;
export const borrowings={10:11,20:22};
export const interestOn=n=>Math.min(10,Math.floor(n/10));
const lessonCount=s=>Object.values(s.counts).reduce((a,b)=>a+b,0);
export const fresh=s=>({base:lessonCount(s),sessions:0,spend:20,save:0,share:0,given:0,owe:0,owned:[],goals:[],stock:{},learned:[],open:null,log:[]});
export const stallOf=s=>s.stall||fresh(s);
// Two sessions to begin with, then one for every three lessons or one errand.
export const tickets=s=>{const m=stallOf(s);return Math.max(0,2+Math.floor(Math.max(0,lessonCount(s)-m.base)/3)+(s.helps?.total||0)-m.sessions);};
export const nextTicket=s=>3-Math.max(0,lessonCount(s)-stallOf(s).base)%3;
export const room=m=>m.goals.includes('bike')?14:10;
export function weather(s){
 const m=stallOf(s),d=random(hash(['sap',s.seed,m.sessions].join('|')));
 const sunny=[2,3,5,7,8][Math.floor(d()*5)];
 return {sunny,sky:d()*10<sunny?'sun':'rain',roll:Object.fromEntries(kinds.map(k=>[k,d()]))};
}
export function demand(s,k,tag){
 const m=stallOf(s),w=weather(s),g=wares[k];
 let n=g.sky?(g.sky===w.sky?7+Math.floor(w.roll[k]*3):Math.floor(w.roll[k]*2)):(g.craft?3:5)+Math.floor(w.roll[k]*4);
 if(!g.sky&&!g.craft&&w.sky==='rain'&&!m.owned.includes('awning'))n-=2;
 if(m.goals.includes('boat'))n++;
 return Math.max(0,Math.round(n*tags[tag].pull));
}
const note=(m,...ids)=>{const found=ids.filter(id=>!m.learned.includes(id));m.learned.push(...found);return found;};
const whole=n=>Number.isSafeInteger(n)&&n>=0;
const make=s=>s.stall??=fresh(s);
export const costOf=buy=>kinds.reduce((n,k)=>n+(buy[k]||0)*wares[k].cost,0);

export function borrow(s,n){
 const m=make(s);
 if(!borrowings[n])return 'Em chọn lại số tiền muốn vay nhé.';
 if(m.open)return 'Em tính xong phiên này đã nhé.';
 if(m.owe)return 'Em trả hết khoản vay cũ rồi mới vay tiếp được.';
 if(!tickets(s))return 'Chưa có phiên chợ để bán hàng thì chưa nên vay.';
 m.owe=borrowings[n];m.spend+=Number(n);note(m,'loan');
}
export function trade(s,buy,price){
 const m=make(s);
 if(m.open)return 'Phiên trước còn chờ em tính sổ.';
 if(!tickets(s))return 'Em học thêm vài câu để mở phiên chợ mới nhé.';
 if(!kinds.every(k=>whole(buy[k]||0)&&(buy[k]||0)<=most(s,k)&&Object.hasOwn(tags,price[k]||'fair')))return 'Em xem lại số hàng nhập nhé.';
 const cost=costOf(buy),have=k=>(m.stock[k]||0)+(buy[k]||0);
 if(!kinds.some(have))return 'Sạp chưa có hàng. Em nhập ít nhất một món nhé.';
 if(cost>m.spend)return 'Hũ tiêu chỉ còn '+m.spend+' xu, chưa đủ '+cost+' xu tiền hàng.';
 const {sky}=weather(s),rows=[];let take=0;
 for(const k of kinds){
  const n=have(k);if(!n)continue;
  const tag=price[k]||'fair',each=wares[k].price+tags[tag].step,want=demand(s,k,tag),sold=Math.min(n,want),left=n-sold;
  let scrap=0;
  if(wares[k].keeps)m.stock[k]=left;else if(m.owned.includes('basket'))scrap=left;
  take+=sold*each+scrap;
  rows.push({k,n,sold,each,left,want,scrap});
 }
 m.spend-=cost;m.sessions++;
 m.open={step:'count',sky,cost,take,rows};
 const news=note(m,'capital');
 if(rows.length>2)news.push(...note(m,'spread'));
 if(rows.some(r=>r.each!==wares[r.k].price))news.push(...note(m,'price'));
 return {sky,news};
}
// The child works the result out. A slip only asks for another try.
export function settle(s,sign,n){
 const m=s.stall;if(m?.open?.step!=='count')return 'Chưa có phiên nào cần tính.';
 const {cost,take}=m.open,gain=take-cost;
 if(sign!==Math.sign(gain)||Number(n)!==Math.abs(gain))return {correct:false,readOnly:true};
 if(gain)note(m,gain>0?'profit':'loss');
 m.log=[...m.log,gain].slice(-8);
 // Capital goes back to work first, then the loan is repaid, then profit is shared out.
 let cash=take;const paid=Math.min(m.owe,cash+m.spend);
 m.spend+=cash;m.spend-=paid;m.owe-=paid;
 const free=Math.max(0,Math.min(gain,m.spend));
 m.open={...m.open,step:'split',paid,free};
 if(!free)return finish(s,{save:0,share:0});
}
export function finish(s,{save,share}){
 const m=s.stall;if(m?.open?.step!=='split')return 'Chưa có tiền lãi để chia.';
 if(!whole(save)||!whole(share)||save+share>m.open.free)return 'Em chia lại cho vừa số tiền lãi nhé.';
 const earned=interestOn(m.save);
 m.spend-=save+share;m.save+=save+earned;m.share+=share;
 if(save)note(m,'save');if(earned)note(m,'interest');
 m.open={step:'done',earned,paid:m.open.paid,gain:m.open.take-m.open.cost,save,share,trouble:m.sessions%4===0};
}
export function closeSession(s,jar){
 const m=s.stall;if(m?.open?.step!=='done')return 'Phiên này đã đóng rồi.';
 if(m.open.trouble){
  const poor=m.save<repair&&m.spend<repair;
  if(!poor){
   if(!['save','spend'].includes(jar)||m[jar]<repair)return 'Hũ này chưa đủ '+repair+' xu.';
   m[jar]-=repair;
  }
  note(m,'reserve');
 }
 m.open=null;
}
export function move(s,from,to,n){
 const m=make(s);
 if(!['spend','save'].includes(from)||!['spend','save','share'].includes(to)||from===to||!whole(n)||!n||m[from]<n)return 'Hũ này chưa đủ tiền.';
 if(m.open)return 'Em tính xong phiên này đã nhé.';
 m[from]-=n;m[to]+=n;if(to==='save')note(m,'save');
}
export function buyThing(s,id,guess){
 const m=make(s),t=Object.hasOwn(things,id)&&things[id];
 if(!t||m.owned.includes(id))return 'Món này đã có ở sạp rồi.';
 if(guess!==t.need)return {correct:false,readOnly:true};
 if(m.spend<t.price)return 'Hũ tiêu còn thiếu '+(t.price-m.spend)+' xu.';
 m.spend-=t.price;m.owned.push(id);note(m,'need');
}
export function buyGoal(s,id){
 const m=make(s),t=Object.hasOwn(goals,id)&&goals[id];
 if(!t||m.goals.includes(id))return 'Em đã mua món này rồi.';
 if(m.save<t.price)return 'Hũ để dành còn thiếu '+(t.price-m.save)+' xu.';
 m.save-=t.price;m.goals.push(id);note(m,'save');
}
export function give(s){
 const m=make(s);if(!m.share)return 'Hũ sẻ chia đang trống.';
 m.given+=m.share;m.share=0;note(m,'share');
}
export const worksDone=m=>works.filter(([n])=>(m?.given||0)>=n).length;
export function payWage(s){const m=make(s);m.spend+=wage;note(m,'wage');}

const plainObject=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const from=(a,set)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(id=>typeof id==='string'&&Object.hasOwn(set,id));
export function validStall(m){
 if(m===undefined)return true;
 if(!plainObject(m)||!['base','sessions','spend','save','share','given','owe'].every(k=>whole(m[k])))return false;
 if(!from(m.owned,things)||!from(m.goals,goals)||!from(m.learned,lessons)||!plainObject(m.stock))return false;
 if(!Object.entries(m.stock).every(([k,n])=>Object.hasOwn(wares,k)&&whole(n)))return false;
 if(!Array.isArray(m.log)||m.log.length>8||!m.log.every(Number.isSafeInteger))return false;
 const o=m.open;
 if(o===null)return true;
 if(!plainObject(o)||!['count','split','done'].includes(o.step))return false;
 if(o.step==='done')return ['earned','paid','save','share'].every(k=>whole(o[k]))&&Number.isSafeInteger(o.gain)&&typeof o.trouble==='boolean';
 return ['sun','rain'].includes(o.sky)&&whole(o.cost)&&whole(o.take)&&(o.step==='count'||whole(o.free)&&whole(o.paid)&&o.free<=m.spend)&&
  Array.isArray(o.rows)&&o.rows.length<=kinds.length&&o.rows.every(r=>plainObject(r)&&Object.hasOwn(wares,r.k)&&['n','sold','each','left','want','scrap'].every(k=>whole(r[k])));
}
