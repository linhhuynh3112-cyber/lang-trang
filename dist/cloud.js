import {openPrints} from './prints.js';
import {markets,order} from './cloud-grade4.js';
import {begin,restore,mass,move,packed} from './cloud-scale.js';
import {basket,picture} from './cloud-art.js';
import {preferences} from './preferences.js';

const cache=new Map();
const key=k=>'lang-cloud-v1-'+k;
const read=k=>cache.get(k)??preferences.getItem(key(k));
function write(k,value){
 preferences.setItem(key(k),value);
 if(preferences.getItem(key(k))===value)cache.delete(k);
 else cache.set(k,value);
}
const lit=i=>read('flag'+i)==='1';
const count=()=>markets.filter((_,i)=>lit(i)).length;
const icon=i=>`<svg aria-hidden="true" viewBox="-46 -52 92 81">${basket(i)}</svg>`;
export const cloudEntry=()=>icon(0)+`<span>Chợ Mây<small>Cân hàng, kéo cáp · ${count()}/4 cờ</small></span>`;
const button=(k,text,attrs='')=>`<button type="button" data-cm="${k}" ${attrs}>${text}</button>`;
const units=['1 yến','5 kg','1 kg'];
const tag=n=>n%10?n+' kg':n/10+' yến';
const list=w=>w.map((n,i)=>n+' × '+units[i]).join('   ·   ');
function controls(q,s){
 const {stage,w,digits,ids}=s;
 if(!stage)return `<div class="cm-row">${w.map((n,i)=>`<div><b>${units[i]} · ${n} quả</b><div class="cm-row">
 ${button('p'+i,'−','aria-label="Bớt '+units[i]+'"') }${button('a'+i,'+','aria-label="Thêm '+units[i]+'"')}</div></div>`).join('')}</div>`;
 if(stage===1)return `<div class="cm-digits">${[1,2,3,4,5,6,7,8,9,0].map(n=>button('d'+n,n)).join('')}</div>
 ${button('erase','Gỡ số cuối')}`;
 if(stage===2)return `<div class="cm-bags">${q.bags.map((n,i)=>button('b'+i,(ids.includes(i)?'✓ ':'')+String.fromCharCode(65+i)+' · '+tag(n),'aria-pressed="'+ids.includes(i)+'"')).join('')}</div>`;
 return `<div class="cm-row">${button('again','Đổi chuyến')+button('map','Xem cờ')+button('print','Bưu ảnh')}</div>`;
}
export function openCloud(audio,refresh){
 const box=document.createElement('dialog');
 box.className='cm';box.setAttribute('aria-label','Chợ Mây');
 document.body.append(box);
 let id,s,q,raw,note='',map=false;
 function load(i){
  id=i;raw=read('trip'+i);s=restore(raw,r=>order(i,r));q=order(i,s.round);
  note='';map=false;
 }
 function draw(focus,arriving=false){
  box.classList.toggle('cm-moving',arriving);
  const {w,stage,digits,ids}=s;
  const [name,goods,story,end]=markets[id];
  const diff=mass(w)-q.net-q.tare;
  const goal=q.tens===10?'1 tạ':q.tens+' yến';
  const title=['Cân cả sọt '+goods,'Riêng '+goods+' nặng bao nhiêu kg?','Gửi đúng '+goal+' '+goods,name+' nhận đủ '+goal][stage];
  const caption=[diff>0?'Quả cân nặng hơn':diff<0?'Sọt nặng hơn':'Hai đĩa cân bằng',list(w),
   'Hàng '+q.net+' kg · '+(ids.length?'Kiện '+ids.map(i=>String.fromCharCode(65+i)).join(' + '):'Chưa xếp kiện'),
   q.net+' + '+ids.map(i=>q.bags[i]).join(' + ')+' = '+packed(q,s)+' kg'][stage];
  const hint=['Thêm quả cân vào đĩa phải cho hai bên ngang nhau.',
   'Đổi về kg rồi trừ sọt rỗng. Gõ số hoặc chạm phím.',
   'Chạm để xếp hoặc gỡ từng kiện. 1 yến = 10 kg, 1 tạ = 100 kg.',
   'Đã treo '+count()+'/4 cờ. Mỗi bản nhận một cờ.'][stage];
  const board=`<main><section><small>${name} · Chuyến ${s.round+1}</small>
   <h2 tabindex="-1">${title}</h2><p>${stage===3?end:story}</p>
   ${picture(id,s,diff)}<strong>${caption}</strong></section>
   <section class="cm-panel"><b>${['Chọn quả cân','Sọt rỗng '+q.tare+' kg · Hàng '+(digits||'…')+' kg','Kiện trên cáp · '+ids.length+'/'+q.slots,'Cờ đã lên trên bản'][stage]}</b>
    <p role="status">${note||hint}</p>${controls(q,s)}
    ${stage===3?'':button('check',['Thử cân','Kiểm hàng','Kéo cáp'][stage])}</section></main>`;
  box.innerHTML=`<header>${button('exit','‹ Luyện tập')}<b>Chợ Mây</b>${button(map?'back':'map',map?'Quay lại':'Các bản')}</header>`+
   (map?`<section class="cm-map"><h2 tabindex="-1">Cờ trên núi · ${count()}/4</h2><div>${markets.map(([n,g],i)=>button('v'+i,icon(i)+n+'<br>'+(lit(i)?'⚑ Đã giao':g))).join('')}</div></section>`:board);
  const el=box.querySelector('[data-cm="'+focus+'"]')||box.querySelector('h2');
  el.focus({preventScroll:true});
  el.scrollIntoView({block:'nearest'});
 }
 function act(k){
  if(k==='print'){openPrints(audio,()=>draw('print'),id*2+s.round);return;}
  if(k==='exit'){box.close();return;}
  if(k==='map'||k==='back'){map=k==='map';draw();return;}
  if(k.startsWith('v')){load(+k.slice(1));draw();return;}
  if(read('trip'+id)!==raw){
   load(id);note='Thẻ khác vừa đổi chuyến hàng. Đã mở bước mới nhất.';draw();return;
  }
  const stage=s.stage;
  if(k==='again'){
   s=begin(1-s.round);q=order(id,s.round);note='';
  }else{
   note=move(q,s,k);
   if(!stage&&!note&&k!=='check'){
    const diff=mass(s.w)-q.net-q.tare;
    note=diff===0?'Hai đĩa ngang nhau. Chọn Thử cân.':diff>0?'Bên phải nặng hơn.':'Sọt vẫn nặng hơn.';
   }
  }
  if(stage!==3&&s.stage===3)write('flag'+id,'1');
  raw=JSON.stringify(s);write('trip'+id,raw);write('last',String(id));
  draw(stage===s.stage?k:null,stage===2&&s.stage===3);
  audio.feedback(s.stage===3?'festival':stage===s.stage?k==='check'?'wrong':'wood':'cheer');
 }
 box.onclick=e=>{const k=e.target.closest('button')?.dataset.cm;if(k)act(k);};
 box.onkeydown=e=>{
  if(map||s.stage!==1||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^[0-9]$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':'d'+e.key);
   box.querySelector('[data-cm=check]').focus({preventScroll:true});
  }
 };
 box.onclose=()=>{box.remove();refresh();};
 const last=read('last');load(/^[0-3]$/.test(last)?+last:0);
 box.showModal();draw();
}
export {count as cloudCount};
