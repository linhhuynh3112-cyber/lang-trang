import {places,order} from './street-grade4.js';
import {street,seal,emblem} from './street-art.js';
import {count,move,packed,restore,sent} from './street-stock.js';
import {preferences} from './preferences.js';

const cache=new Map();
const key=k=>'lang-phoden-v1-'+k;
const get=k=>cache.get(k)??preferences.getItem(key(k));
function write(k,v){
 preferences.setItem(key(k),v);
 if(preferences.getItem(key(k))===v)cache.delete(k);
 else cache.set(k,v);
}
const lit=i=>get('light'+i)==='1';
const total=()=>places.filter((_,i)=>lit(i)).length;
export const streetEntry=()=>emblem+'<span>Phố đèn của Mây<small>Bó dây, giao đèn · '+total()+'/4 phố sáng</small></span>';
const btn=(k,label,attrs='')=>`<button type="button" data-pd="${k}" ${attrs}>${label}</button>`;
const feedback={box:'Mười dây thành một hòm, vẫn đủ 100 đèn.',tie:'Mười chiếc thành một dây. Nhớ thêm một chục!',open:'Một hòm đổi ra 10 dây.',split:'Một dây đổi ra 10 đèn lẻ.',backT:'Đã lấy lại một dây.',backU:'Đã lấy lại một đèn lẻ.'};

function warehouse(p){
 return '<div class="pd-stock">'+['Hòm','Dây','Lẻ'].map((name,i)=>
  `<div><b>${name} · ${p[i]}</b><div aria-hidden="true">${'<i></i>'.repeat(p[i])}</div><small>${[100,10,1][i]} đèn</small></div>`).join('')+'</div>';
}
function answers(q,step,round){
 const correct=q.a+q.b-(step?q.need:0);
 const choices=[correct-10,correct+10];
 choices.splice((q.index+step+round)%3,0,correct);
 return choices.map(n=>btn('n'+n,n+' đèn')).join('');
}
export function openStreet(audio,refresh){
 const box=document.createElement('dialog');
 box.className='pd';box.setAttribute('aria-label','Phố đèn của Mây');
 document.body.append(box);
 let id,s,q,raw,note,map;
 function load(i){
  id=i;raw=get('street'+i);
  let round=0;
  try{const n=JSON.parse(raw)?.round;if(Number.isInteger(n)&&n>=0&&n<8)round=n;}catch{}
  q=order(i,round);s={...restore(q,raw),round};
  note='';map=false;draw();
 }
 function controls(){
  const {p,step,last}=s;
  if(step===3)return btn('again','Đổi chuyến')+btn('map','Thăm phố');
  if(step===2||(!step&&packed(p)))return answers(q,step,s.round)+(last?btn('undo','Lùi'):'');
  const undo=btn('undo','Lùi',last?'':'disabled');
  const swaps=btn('box','Đóng hòm')+btn('tie','Bó dây');
  if(!step)return swaps+undo;
  return `<div>${btn('open','Mở hòm')+btn('split','Tháo dây')+swaps}</div>
   <div>${btn('backT','− dây')+btn('tens','+ dây')+btn('backU','− lẻ')+btn('units','+ lẻ')}</div>
   <div>${undo+btn('send','Giao xe')}</div>`;
 }
 function play(){
  const [name,story,end]=places[id],{step,p}=s,done=step===3;
  const caption=[story,'Đưa lên xe đúng '+q.need+' đèn.','Xe chở '+q.need+' đèn. Kho còn mấy đèn?',end][step];
  const hint=[packed(p)?'Đã gói gọn. Hai chuyến có tất cả bao nhiêu đèn?':'Bó 10 đèn lẻ thành 1 dây. Đóng 10 dây thành 1 hòm.',
   'Xếp dây và đèn lẻ. Thiếu thì mở hòm hoặc tháo dây.',
   'Lấy tổng hai chuyến trừ số đèn trên xe.',
   'Đã thắp sáng '+total()+'/4 phố. Gặp bạn mới hoặc đổi số đèn nhé.'][step];
  const cargo=step===1?'Xe · '+p[3]+' dây và '+p[4]+' lẻ = '+sent(p)+' đèn':
    step===0?'Sáng '+q.a+' đèn · Chiều '+q.b+' đèn':(q.a+q.b)+' − '+q.need+' = '+(done?count(p):'?')+' đèn';
  return `<section class="pd-play">
   <div class="pd-scene ${done?'pd-lit':''}">
    <div class="pd-task"><small>${name} · ${['Gom đèn','Xếp xe','Kiểm kho','Đêm hội'][step]}</small><h2 tabindex="-1">${caption}</h2></div>
    ${street(id,done,p)}
    <div class="pd-cargo">${cargo}</div>
    ${warehouse(p)}
   </div>
   <div class="pd-panel"><strong>${['Gói kho theo từng hàng','Xe cần '+q.need+' đèn','Tính phần còn lại','Phố đã lên đèn'][step]}</strong>
    <p tabindex="-1" role="status">${note||hint}</p>
    <div class="pd-controls">${controls()}</div>
   </div></section>`;
 }
 function draw(focus){
  box.innerHTML=`<header>${btn('exit','‹ Bài học')}<b>Phố đèn của Mây</b>${btn(map?'back':'map',map?'Về kho':'Các phố')}</header>
   ${cache.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   ${map?`<section class="pd-book"><h2 tabindex="-1">${total()}/4 phố sáng</h2><div>
    ${places.map(([name,story,end],i)=>btn('v'+i,seal(i)+'<b>'+name+'</b><small>'+(lit(i)?end:story)+'</small>',lit(i)?'':'class="pd-dim"')).join('')}</div></section>`:play()}`;
  const target=focus&&box.querySelector('[data-pd="'+focus+'"]:enabled');
  (target||box.querySelector(note&&!map?'p':'h2')).focus({preventScroll:true});
 }
 box.onclick=e=>{
  const k=e.target.closest('button')?.dataset.pd;
  if(!k)return;
  if(k==='exit'){box.close();return;}
  if(k==='back'||k==='map'){map=k==='map';note='';draw();return;}
  if(k.startsWith('v')){load(+k.slice(1));return;}
  if(get('street'+id)!==raw){
   load(id);note='Thẻ khác vừa đổi kho. Đã mở lượt mới nhất.';draw();return;
  }
  note='';
  let focus;
  const retry=msg=>{note=msg;audio.feedback('wood');draw();};
  if(k==='again'){
   const round=(s.round+1)%8;
   q=order(id,round);s={...restore(q,null),round};
  }else if(k==='undo'){
   s.p=s.last;s.last=null;note='Đã lùi một bước.';
  }else if(k==='send'){
   const diff=sent(s.p)-q.need;
   if(diff)return retry('Xe '+(diff>0?'thừa ':'thiếu ')+Math.abs(diff)+' đèn. Chỉnh riêng dây hoặc đèn lẻ.');
   s.step=2;s.last=null;audio.feedback('cheer');
  }else if(k.startsWith('n')){
   const delta=+k.slice(1)-count(s.p);
   if(delta)return retry((delta<0?'Thiếu':'Thừa')+' một chục. '+(s.step?'Khi tháo dây, bớt một dây và thêm 10 đèn lẻ.':'Khi bó 10 đèn lẻ, nhớ tính thêm một dây.'));
   s.step++;s.last=null;
   if(s.step===3)write('light'+id,'1');
   audio.feedback(s.step===3?'festival':'cheer');
  }else{
   const next=move(s.p,k);
   if(typeof next==='string')return retry(next);
   s.last=s.p;s.p=next;focus=k;
   note=feedback[k]||'Xe đã có '+sent(next)+' đèn.';
   if(!s.step&&packed(next)){note+=' Tổng cộng mấy đèn?';focus=null;}
   audio.feedback('wood');
  }
  raw=JSON.stringify(s);write('street'+id,raw);write('last',String(id));draw(focus);
 };
 box.onclose=()=>{box.remove();refresh();};
 const last=get('last');
 box.showModal();load(/^[0-3]$/.test(last)?Number(last):0);
}
