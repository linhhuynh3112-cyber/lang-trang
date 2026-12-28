import {hamlets,area,fence,season,begin,restore,valid,fits} from './paddy-grade4.js';
import {sky,medal} from './paddy-art.js';
import {preferences} from './preferences.js';

const memory=new Map();
const key=k=>'lang-ruong-v1-'+k;
const get=k=>memory.get(k)??preferences.getItem(key(k));
function put(k,v){
 preferences.setItem(key(k),v);
 if(preferences.getItem(key(k))===v)memory.delete(k);
 else memory.set(k,v);
}
const won=i=>get('mark'+i)==='1';
export const harvest=()=>hamlets.filter((_,i)=>won(i)).length;
const button=(k,label,attrs='')=>`<button data-rc="${k}" ${attrs}>${label}</button>`;

function board(q,[x,y]){
 const [a,b]=q.start;
 return `<div class="rc-map" aria-hidden="true">
  <div class="rc-origin" style="width:${100*a/9}%;height:${100*b/6}%"></div>
  <div class="rc-crop" style="width:${100*x/9}%;height:${100*y/6}%"></div>
  ${Array.from({length:54},(_,i)=>i%9<x&&Math.floor(i/9)<y?
   '<i style="grid-column:'+(i%9+1)+';grid-row:'+(6-Math.floor(i/9))+'"></i>':'').join('')}
 </div>`;
}
export function openPaddy(port,audio,refresh,source='Chợ nổi'){
 const box=document.createElement('dialog');
 box.className='rc';box.setAttribute('aria-label','Ruộng cò bay');
 document.body.append(box);
 let id,s,raw,note,map;
 function load(i){
  id=i;raw=get('plot'+id);s=restore(id,raw);
  note='';map=false;draw();
 }
 function shift(k){
  const [x,y]=s.plot,d=k.endsWith('up')?1:-1;
  return k.startsWith('x')?[x+d,y-(s.step?0:d)]:[x,y+d];
 }
 function axes(q){
  return (s.step?['x','y']:['x']).map((axis,i)=>{
   const label=s.step?['Ngang','Dọc'][i]:'Ngang';
   const action=(suffix,text,alt)=>{
    const k=axis+suffix;
    return button(k,text,'aria-label="'+alt+'"'+(valid(q,shift(k),s.step)?'':' disabled'));
   };
   return '<div class="rc-axis">'+action('down',s.step?'−':'− ngang',s.step?'Giảm cạnh '+label:'Bớt ngang, tăng dọc')+
    '<b>'+label+' '+s.plot[i]+' m</b>'+action('up',s.step?'+':'+ ngang',s.step?'Tăng cạnh '+label:'Tăng ngang, bớt dọc')+'</div>';
  }).join('');
 }
 function field(){
  const q=season(id,s.round);
  const [name,need,end]=hamlets[id],step=s.step,[x,y]=s.plot;
  const left=q.bamboo-fence(s.plot),done=step===3;
  const task=[
   'Giữ '+q.bamboo+' m tre, quây đủ '+q.goal+' m² để ươm mạ.',
   'Nước lên! Giữ đúng '+q.tiles+' m² như ban đầu, dùng ít tre hơn.',
   'Còn mấy mét tre để '+need+'?',
   end
  ][step];
  const hint=['Bớt ngang 1 m thì dọc tự tăng 1 m. Mỗi ô là 1 m².',
   'Đổi từng cạnh. Mỗi ô đủ chỗ cho một khóm mạ.',
   'Lấy tre ban đầu trừ chu vi mới.',
   'Cùng '+q.tiles+' m², tiết kiệm '+left+' m tre. Đã giúp '+harvest()+'/4 xóm.'][step];
  return `<section class="rc-field">
   <div class="rc-goal"><small>${name} · ${['Giữ vòng tre','Cứu mạ','Chia tre','Mùa gặt'][step]}</small>
   <h2 tabindex="-1">${task}</h2></div>
   <div class="rc-scene ${done?'rc-gold':step?'rc-flood':''}">
    ${sky(id,done)}${board(q,s.plot)}
    <div class="rc-old">Bờ cũ · ${q.start.join(' m × ')} m · ${q.tiles} m² · ${q.bamboo} m tre</div>
   </div>
   <div class="rc-desk">
    <div class="rc-read" aria-live="polite"><b>${x} × ${y} = ${area(s.plot)} m²</b><b>(${x} + ${y}) × 2 = ${fence(s.plot)} m</b></div>
    <p role="status" tabindex="-1">${note||hint}</p>
    ${step<2?'<div class="rc-adjust">'+axes(q)+'</div><div>'+button('undo','Lùi',s.last?'':'disabled')+button('hint','Gợi ý')+button('test',step?'Cấy mạ':'Ươm mạ')+'</div>':
     done?'<div>'+button('again','Đổi mùa')+button('map','Thăm xóm')+'</div>':
     '<div>'+[1,2,3,4,5,6].map(n=>button('n'+n,n+' m')).join('')+'</div>'}
   </div></section>`;
 }
 function draw(focus){
  box.innerHTML=`<header>${button('exit','‹ '+source)}<b>Ruộng cò bay</b>${button(map?'back':'map',map?'Về ruộng':'Các xóm')}</header>
   ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   ${map?`<section class="rc-book"><h2 tabindex="-1">Đã giúp ${harvest()}/4 xóm</h2><div>
   ${hamlets.map(([name,need,end],i)=>button('v'+i,medal(i)+'<b>'+name+'</b><small>'+(won(i)?end:'Cần tre để '+need+'.')+'</small>',won(i)?'':'class="rc-empty"')).join('')}</div></section>`:field()}`;
  const target=focus&&box.querySelector('[data-rc="'+focus+'"]:enabled');
  (target||box.querySelector(note&&!map?'p':'h2')).focus({preventScroll:true});
 }
 box.onclick=e=>{
  const k=e.target.closest('button')?.dataset.rc;
  if(!k)return;
  if(k==='exit'){box.close();return;}
  if(k==='back'||k==='map'){map=k==='map';note='';draw();return;}
  if(k.startsWith('v')){load(+k.slice(1));return;}
  if(get('plot'+id)!==raw){
   load(id);note='Thẻ khác vừa đổi ruộng. Đã mở lượt mới nhất.';draw();return;
  }
  const q=season(id,s.round);
  const a=area(s.plot),left=q.bamboo-fence(s.plot);
  note='';
  let focus;
  if(k==='again')s=begin(id,(s.round+1)%4);
  else if(k==='hint'){
   note=s.step?'Tìm hai số có tích '+q.tiles+' và tổng nhỏ hơn '+q.bamboo/2+'.':'Thử cho hai cạnh gần bằng nhau hơn.';
   draw();return;
  }else if(k==='undo'){
   s.plot=s.last;s.last=null;note='Đã lùi một lần dời bờ.';
  }else if(k==='test'){
   if(!fits(q,s.plot,s.step)){
    const diff=a-(s.step?q.tiles:q.goal);
    note=diff?(diff>0?'Thừa ':'Thiếu ')+Math.abs(diff)+' ô. Thử dời bờ.':'Đủ ô nhưng chưa dư tre. Thử cặp cạnh khác.';
    audio.feedback('wrong');draw();return;
   }
   s.step++;s.last=null;audio.feedback('cheer');
  }else if(k.startsWith('n')){
   if(+k.slice(1)!==left){
    note='Vòng mới dùng '+fence(s.plot)+' m. Tính lại '+q.bamboo+' − '+fence(s.plot)+' nhé.';
    audio.feedback('wrong');draw();return;
   }
   s.step=3;put('mark'+id,'1');audio.feedback('festival');
  }else{
   const next=shift(k);
   if(!valid(q,next,s.step))return;
   s.last=s.plot;s.plot=next;focus=k;
   note='Ngang '+next[0]+' m, dọc '+next[1]+' m. '+area(next)+' ô, '+fence(next)+' m tre.';
   audio.feedback('wood');
  }
  raw=JSON.stringify(s);put('plot'+id,raw);put('last',String(id));draw(focus);
 };
 box.onclose=()=>{box.remove();refresh();};
 const last=get('last');
 box.showModal();load(/^[0-3]$/.test(last)?Number(last):port);
}
