import {lesson,newSet} from './basket-lesson.js';

const triple=a=>Array.isArray(a)&&a.length===3;
const choice=n=>[-1,0,1].includes(n);
const natural=n=>Number.isSafeInteger(n)&&n>=0;
export function validRecords(t){
 if(t.balance===undefined)return true;
 const rows=t.balance;
 if(!Array.isArray(rows)||!rows.length||rows.length>lesson.limit)return false;
 return rows.every((r,i)=>{
  if(!r||!natural(r.round)||r.round!==t.round+i+1-rows.length||
     !triple(r.kg)||!r.kg.every(n=>natural(n)&&n>0&&n<=99))return false;
  const [a,b,c]=[...r.kg].sort((x,y)=>x-y);
  if(a+b!==c||!natural(r.tries)||![0,1,2,3].includes(r.help)||typeof r.done!=='boolean')return false;
  if(r.round===0){
   if(r.split!==null||r.guess!==null)return false;
  }else{
   if(!triple(r.split)||!r.split.every(k=>k===-1||k===1)||
      !r.split.includes(-1)||!r.split.includes(1))return false;
   if(r.guess===null){
    if(r.tries||r.help||t.slots.some(Boolean))return false;
   }else if(!choice(r.guess))return false;
  }
  return (!r.done||r.tries>0)&&r.done===(i<rows.length-1||t.stage!=='load');
 });
}
export function beginSet(t,seed){
 const rows=t.balance??=[];
 rows.push({...newSet(seed,t.round),round:t.round,guess:null,tries:0,help:0,done:false});
 if(rows.length>lesson.limit)rows.shift();
}
export const current=t=>t.balance?.at(-1);
export const pending=r=>!!r?.split&&r.guess===null;
const side=n=>n<0?'Trái':n>0?'Phải':'Cân bằng';
const sum=values=>values.reduce((a,b)=>a+b,0);
const tray=(r,k)=>r.kg.filter((_,i)=>r.split[i]===k);
export function prediction(r){
 const left=tray(r,-1),right=tray(r,1);
 const diff=sum(right)-sum(left);
 return {left:left.join(' + '),right:right.join(' + '),answer:Math.sign(diff),
  why:sum(left)+' kg '+(diff>0?' < ':diff<0?' > ':' = ')+sum(right)+' kg'};
}
export function clue(r,slots){
 if(r.help===1)return 'Nhìn trục xe. Khay nào hạ xuống thì nặng hơn. Em thử chuyển một giỏ nhé.';
 if(r.help===2){
  const total=k=>sum(r.kg.filter((_,i)=>slots[i]===k));
  return 'Trái '+total(-1)+' kg, phải '+total(1)+' kg. Cộng hai giỏ nhỏ rồi so với giỏ lớn nhất nhé.';
 }
 const [a,b,c]=[...r.kg].sort((x,y)=>x-y);
 return a+' + '+b+' = '+c+' kg. Đặt hai giỏ nhỏ cùng khay, giỏ '+c+' kg ở khay kia.';
}
export function explain(r){
 const [a,b,c]=[...r.kg].sort((x,y)=>x-y);
 const plan=r.split&&prediction(r);
 const vote=plan?(plan.answer===r.guess?'Em đoán đúng! ':'Em đoán “'+side(r.guess)+'”. ')+
  'Theo cách Mầm đề nghị, '+plan.why+'. ':'';
 return vote+
  'Vì sao hai giỏ lại cân một giỏ? '+a+' + '+b+' = '+c+' kg.';
}
export function forecast(r){
 const {left,right}=prediction(r);
 return '<p class="yard-goal">Nếu Mầm xếp thế này…</p>'+
  '<div class="basket-plan"><span>Trái<b>'+left+' kg</b></span><span>Phải<b>'+right+' kg</b></span></div>'+
  '<p>Em đoán bên nào nặng hơn?</p><div class="basket-vote">'+
  [-1,0,1].map(n=>'<button type="button" data-act="cart-do" data-guess="'+n+'">'+side(n)+'</button>').join('')+
  '</div><p class="yard-guide">Chọn một dự đoán rồi tự xếp xe cho cân.</p>';
}
function outcome(r){
 if(!r.done)return 'Đang xếp';
 if(r.help===3)return 'Đúng sau khi xem cách xếp';
 if(r.help)return 'Đúng sau gợi ý';
 return r.tries===1?'Đúng ngay khi thử xe':'Tự sửa đúng';
}
export function balanceReport(s){
 const rows=s.worlds?.earth?.cartTrip?.balance;
 const note='Riêng xe của Mầm · '+lesson.limit+' bộ gần nhất trên máy, ngoài bộ lọc và lịch ôn. Chỉ tính khi bấm thử với đủ ba giỏ. Lượt cũ thiếu nhật ký thì chưa rõ con có dùng gợi ý hay không.';
 const items=rows?[...rows].reverse().map(r=>{
  const p=r.split&&prediction(r);
  const guess=!p?'Lượt làm quen, không hỏi dự đoán':pending(r)?'Chưa dự đoán':
   'Đoán đầu tiên · '+side(r.guess)+' ('+(r.guess===p.answer?'đúng':'chưa đúng')+'). Trái '+p.left+' kg, phải '+p.right+' kg.';
  return '<li><strong>'+r.kg.join(' · ')+' kg — '+outcome(r)+'</strong><p>'+guess+'</p><small>'+
   r.tries+' lần thử · '+['Không mở gợi ý','Gợi ý 1 · Trục xe','Gợi ý 2 · So hai tổng','Gợi ý 3 · Xem cách xếp'][r.help]+'</small></li>';
 }).join(''):'';
 return '<details class="balance-report"><summary>Cân xe cùng Mầm'+(rows?' ('+rows.length+')':'')+'</summary>'+
  '<p>'+note+'</p>'+(items?'<ol>'+items+'</ol>':'<p>Chưa có dữ liệu cân xe.</p>')+
  '<p>Hỏi con vì sao hai giỏ cân một giỏ. Đúng khi bấm thử chưa cho biết con đã tự giải thích được hay chưa.</p></details>';
}
