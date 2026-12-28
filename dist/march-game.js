import {locals,games,troupe} from './fest-list.js';

// Four evenings in the child's own village. Each asks for the same three
// decisions with new numbers: fill the running time, name the closing time,
// share out the lanterns.
export const nights=[
 {name:'Trăng non',slots:2,gap:0,note:'Hai đoàn diễn liền nhau.'},
 {name:'Trăng lưỡi liềm',slots:3,gap:0,note:'Ba đoàn diễn liền nhau.'},
 {name:'Trăng khuyết',slots:3,gap:5,note:'Ba đoàn, nghỉ 5 phút giữa hai đoàn.'},
 {name:'Trăng rằm',slots:4,gap:5,note:'Bốn đoàn, nghỉ 5 phút giữa hai đoàn.'}
];
export const rounds=1000;
const free=locals.map(t=>t.id);
function random(seed){
 let n=seed>>>0;
 return max=>{
  n=n+0x6D2B79F5>>>0;
  let t=Math.imul(n^n>>>15,1|n);t^=t+Math.imul(t^t>>>7,61|t);
  return ((t^t>>>14)>>>0)%max;
 };
}
function shuffle(list,pick){
 const out=list.slice();
 for(let i=out.length-1;i>0;i--){const j=pick(i+1);[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
export const minutes=(ids,gap)=>ids.reduce((n,id)=>n+troupe(id).minutes,0)+gap*Math.max(0,ids.length-1);
export function choices(pool,slots,gap,target){
 const found=[];
 (function walk(at,chosen){
  if(chosen.length===slots){if(minutes(chosen,gap)===target)found.push(chosen);return;}
  for(let i=at;i<pool.length;i++)walk(i+1,[...chosen,pool[i]]);
 })(0,[]);
 return found;
}
// The six on offer mix neighbours with friends met at other games, so earlier
// wins keep changing what can appear in the procession.
export function evening(night,round,unlocked,seed=0){
 const {slots,gap}=nights[night],pick=random(seed*31+round*977+night*7919+17);
 const guests=shuffle(games.map(g=>g.id).filter(id=>unlocked.includes(id)),pick).slice(0,4);
 const pool=shuffle([...guests,...shuffle(free,pick)].slice(0,6),pick);
 const target=minutes(shuffle(pool,pick).slice(0,slots),gap);
 const start=18*60+30+5*pick(13);
 // Always leave a remainder worth noticing, except now and then.
 const lamps=slots*(12+pick(19))+pick(slots);
 return {night,round,pool,target,start,lamps,picks:[],step:0,digits:['',''],shown:false};
}
export function closing(s){
 const t=s.start+s.target;
 return [Math.floor(t/60)%24,t%60];
}
export const shares=s=>[Math.floor(s.lamps/nights[s.night].slots),s.lamps%nights[s.night].slots];
export const clock=t=>Math.floor(t/60)+'\u00a0giờ\u00a0'+String(t%60).padStart(2,'0');

export function toggle(s,id){
 if(s.step||!s.pool.includes(id))return;
 const i=s.picks.indexOf(id);
 if(i>=0)s.picks.splice(i,1);
 else if(s.picks.length<nights[s.night].slots)s.picks.push(id);
}
export function check(s){
 const {slots,gap}=nights[s.night];
 if(s.step===0){
  if(s.picks.length<slots)return {ok:false,slot:0,why:'Còn '+(slots-s.picks.length)+' chỗ trống trong đoàn rước.'};
  const off=minutes(s.picks,gap)-s.target;
  return off?{ok:false,slot:0,why:(off>0?'Thừa ':'Thiếu ')+Math.abs(off)+' phút. Đổi một đoàn '+(off>0?'ngắn':'dài')+' hơn '+Math.abs(off)+' phút nhé.'}:{ok:true};
 }
 const want=s.step===1?closing(s):shares(s);
 const got=s.digits.map(d=>d===''?NaN:Number(d));
 const slot=want.findIndex((v,i)=>got[i]!==v);
 if(slot<0)return {ok:true};
 if(Number.isNaN(got[slot]))return {ok:false,slot,why:'Điền nốt ô còn trống nhé.'};
 if(s.step===1){
  if(slot===0)return {ok:false,slot,why:'Xem lại số giờ. Đủ 60 phút thì đổi thành 1 giờ.'};
  return {ok:false,slot,why:s.start%60+s.target===got[1]?'Phút phải nhỏ hơn 60. Đổi 60 phút thành 1 giờ.':'Số giờ đúng rồi. Cộng lại số phút nhé.'};
 }
 if(slot===0){
  const used=got[0]*slots;
  return {ok:false,slot,why:slots+' đoàn × '+got[0]+' = '+used+' đèn. '+(used>s.lamps?'Nhiều hơn số đèn đang có.':'Vẫn chia thêm được.')};
 }
 return {ok:false,slot,why:'Lấy '+s.lamps+' trừ '+want[0]*slots+' đèn đã chia.'};
}
export function advance(s){
 const r=check(s);
 if(r.ok){
  s.step++;s.digits=['',''];
 }
 return r;
}
export function hint(s){
 const {slots,gap}=nights[s.night];
 if(s.step===0){
  const left=s.target-minutes(s.picks,gap),missing=slots-s.picks.length;
  if(!missing)return 'Chạm một đoàn đã chọn để đổi.';
  // Spell out the subtraction only when one seat remains.
  const possible=choices(s.pool,slots,gap,s.target).some(c=>s.picks.every(id=>c.includes(id)));
  if(!possible)return 'Nhóm này chưa ghép đủ '+s.target+' phút. Bỏ một đoàn rồi thử lại.';
  if(missing===1&&s.picks.length)return 'Còn '+left+' phút'+(gap?', trong đó 5 phút nghỉ':'')+'. Tìm đoàn diễn '+(left-gap)+' phút.';
  return gap?'Có '+(slots-1)+' lần nghỉ, hết '+gap*(slots-1)+' phút. Các đoàn cần diễn '+(s.target-gap*(slots-1))+' phút.':'Các đoàn cần diễn tổng cộng '+s.target+' phút.';
 }
 if(s.step===1)return 'Cộng phút trước: '+s.start%60+' + '+s.target+' = '+(s.start%60+s.target)+' phút. Mỗi 60 phút là 1 giờ.';
 return 'Tính '+s.lamps+' : '+slots+'. Số dư phải nhỏ hơn '+slots+'.';
}
// Drafts live in the browser. Rebuild anything that no longer adds up.
export function restore(raw,night){
 let s;
 try{s=JSON.parse(raw);}catch{return null;}
 if(!s||s.night!==night||!Number.isInteger(s.round)||s.round<0||s.round>=rounds)return null;
 const {slots,gap}=nights[night];
 const known=a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(id=>typeof id==='string'&&troupe(id));
 if(!known(s.pool)||s.pool.length!==6||!known(s.picks)||s.picks.length>slots||!s.picks.every(id=>s.pool.includes(id)))return null;
 if(![0,1,2,3].includes(s.step)||!Number.isInteger(s.target)||!choices(s.pool,slots,gap,s.target).length)return null;
 if(s.step&&(s.picks.length!==slots||minutes(s.picks,gap)!==s.target))return null;
 if(!Number.isInteger(s.start)||s.start<18*60||s.start>20*60||!Number.isInteger(s.lamps)||s.lamps<slots||s.lamps>200)return null;
 if(!Array.isArray(s.digits)||s.digits.length!==2||!s.digits.every(d=>typeof d==='string'&&/^\d{0,3}$/.test(d)))return null;
 return {night,round:s.round,pool:s.pool,target:s.target,start:s.start,lamps:s.lamps,picks:s.picks,step:s.step,digits:s.digits,shown:s.step===3&&s.shown===true};
}
