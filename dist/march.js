import {icon} from './icons.js';
import {preferences} from './preferences.js';
import {troupe} from './fest-list.js';
import {nights,evening,rounds,toggle,advance,hint,restore,minutes,clock,shares,closing} from './march-game.js';
import {badge,cssColour} from './march-art.js';
import {nightPrize} from './fest-ledger.js';

const memory=new Map();
const btn=(k,label,extra='')=>`<button type="button" data-mg="${k}" ${extra}>${label}</button>`;
const steps=['Xếp đoàn','Giờ kết hội','Chia đèn'];
// seed keeps each village's draft apart. unlocked lists games with a star.
export function openMarch({audio,seed,unlocked,won,start,back}){
 const key=n=>'lang-dem-ruoc-v1-'+seed+'-'+n;
 const read=n=>memory.get(key(n))??preferences.getItem(key(n));
 const el=document.createElement('dialog');
 el.className='mg';el.setAttribute('aria-label','Đêm rước làng mình');
 document.body.append(el);
 let s=null,raw,note='',bad=false,slot=0,fresh=true,launched=false;
 function save(){
  raw=JSON.stringify(s);preferences.setItem(key(s.night),raw);
  if(preferences.getItem(key(s.night))===raw)memory.delete(key(s.night));else memory.set(key(s.night),raw);
 }
 function load(n,again=false){
  raw=read(n);
  const old=restore(raw,n);
  s=old&&!again&&!old.shown?old:evening(n,old?(old.round+1)%rounds:0,unlocked,seed);
  note='';bad=false;slot=0;fresh=true;save();draw();
 }
 function timeline(){
  const {gap,slots}=nights[s.night],total=minutes(s.picks,gap),scale=Math.max(s.target,total);
  const over=total>s.target;
  const bars=s.picks.map((id,i)=>{const t=troupe(id);
   return (i&&gap?`<i class="mg-rest" style="flex:${gap}"><span>${gap}</span></i>`:'')+`<b style="flex:${t.minutes};--c:${cssColour(t.colour)}">${badge(t)}<span>${t.minutes}</span></b>`;}).join('');
  return `<div class="mg-time${over?' over':total===s.target&&s.picks.length===slots?' full':''}" role="img" aria-label="Đã xếp ${total} trên ${s.target} phút">
   <div class="mg-track" style="width:${100*total/scale}%">${bars}</div><em style="left:${100*s.target/scale}%"></em></div>
   <div class="mg-scale"><span>0 phút</span><strong>${total} / ${s.target} phút</strong></div>`;
 }
 function pad(labels){
  return `<div class="mg-fields">${labels.map((l,i)=>btn('slot'+i,`<small>${l}</small><b>${s.digits[i]||'…'}</b>`,`aria-pressed="${slot===i}" class="${bad&&slot===i?'bad':''}"`)).join('')}</div>
   <div class="mg-keys">${[1,2,3,4,5,6,7,8,9,0].map(i=>btn('n'+i,i)).join('')}</div>`;
 }
 function body(){
  if(!s)return `<section class="mg-sky"><h2 tabindex="-1">Đêm rước làng mình</h2>
   <p>Em làm trưởng ban hội. Xếp đoàn, tính giờ, chia đèn rồi ngắm cả đoàn đi quanh sân làng em.</p></section>
   <div class="mg-moons">${nights.map((n,i)=>btn('night'+i,`<i class="mg-moon m${i}"></i><span><strong>${n.name}</strong><small>${n.note}</small></span><b>${won().includes(i)?'✓ Đã rước':'+'+nightPrize+' vàng'}</b>`)).join('')}</div>
   <p class="mg-tip">${unlocked.length?'Em đã mời được '+unlocked.length+' đoàn từ các trò chơi. Các đoàn đó sẽ luân phiên đến diễn.':'Sáu đoàn trong làng luôn sẵn sàng. Có sao ở trò chơi nào, em mời được thêm đoàn của trò đó.'}</p>`;
  const {slots,gap,name}=nights[s.night];
  const crumbs=`<ol class="mg-steps">${steps.map((t,i)=>`<li class="${i<s.step?'done':i===s.step?'now':''}"${i===s.step?' aria-current="step"':''}>${i<s.step?'✓ ':''}${t}</li>`).join('')}</ol>`;
  const parade=`<div class="mg-line">${s.picks.map(id=>`<span>${badge(troupe(id))}${troupe(id).name}</span>`).join('<i>→</i>')}</div>`;
  if(s.step===0)return crumbs+`<h2 tabindex="-1">Đêm ${name} dài đúng ${s.target} phút</h2>
   <p>Chọn ${slots} đoàn${gap?'. Giữa hai đoàn nghỉ '+gap+' phút':''}. Đoàn chọn trước đi trước.</p>${timeline()}
   <div class="mg-pool">${s.pool.map(id=>{const t=troupe(id),i=s.picks.indexOf(id);
    return btn('t-'+id,badge(t)+`<span>${t.name}</span><b>${t.minutes} phút</b>${i>=0?'<em>'+(i+1)+'</em>':''}`,`aria-pressed="${i>=0}"`);}).join('')}</div>`;
  if(s.step===1)return crumbs+`<h2 tabindex="-1">Khai hội lúc ${clock(s.start)}. Mấy giờ kết hội?</h2>${parade}
   <p>Cả đêm hội dài ${s.target} phút.</p>${pad(['Giờ','Phút'])}`;
  if(s.step===2)return crumbs+`<h2 tabindex="-1">Chia đều ${s.lamps} đèn cho ${slots} đoàn</h2>${parade}
   <p>Đèn còn dư sẽ treo lên cây nêu.</p>${pad(['Mỗi đoàn','Còn dư'])}`;
  const [each,left]=shares(s),[h,m]=closing(s);
  return `<section class="mg-sky"><h2 tabindex="-1">Đêm ${name} sẵn sàng!</h2>${parade}</section>
   <ul class="mg-sum"><li>${s.picks.map(id=>troupe(id).minutes).join(' + ')}${gap?' + '+gap*(slots-1)+' phút nghỉ':''} = <b>${s.target} phút</b></li>
   <li>${clock(s.start)} + ${s.target} phút = <b>${h}\u00a0giờ\u00a0${String(m).padStart(2,'0')}</b></li>
   <li>${s.lamps} : ${slots} = <b>${each}${left?' dư '+left:''}</b> đèn</li></ul>`;
 }
 function draw(focus){
  const playing=s&&s.step<3;
  el.innerHTML=`<header>${btn(s?'list':'exit',s?'‹ Bốn đêm':'‹ Đại hội')}<strong>${s?'Đêm '+nights[s.night].name:'Trưởng ban hội'}</strong><span>☾ ${won().length}/4</span></header>
   ${memory.size?'<small class="mg-warn">Máy chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mg-body">${body()}</div>
   ${s?`<footer>${playing?`<p role="status" tabindex="-1" class="${bad?'bad':''}">${note}</p><div>${btn('hint','Gợi ý','class="soft"')}${s.step?btn('del','Xóa','class="soft"'):''}${btn('go',s.step===2?'Xong!':'Kiểm tra','class="go"')}</div>`
    :`<div>${btn('again','Đề mới','class="soft"')}${btn('show',icon('lantern')+' Khai hội!','class="go"')}</div>`}</footer>`:''}`;
  (focus&&el.querySelector('[data-mg="'+focus+'"]')||(note&&el.querySelector('[role=status]'))||el.querySelector('h2')).focus({preventScroll:true});
 }
 function act(k){
  if(k==='exit'){el.close();return;}
  if(k==='list'){const n=s.night;s=null;note='';draw('night'+n);return;}
  if(k.startsWith('night')){load(+k.at(-1));return;}
  if(read(s.night)!==raw){load(s.night);note='Thẻ khác vừa đổi đêm hội. Đã mở bản mới.';draw();return;}
  if(k==='again'){load(s.night,true);return;}
  if(k==='show'){launched=true;s.shown=true;save();const {night,picks}=s,lamps=shares(s);el.close();start(night,picks.slice(),lamps);return;}
  note='';bad=false;
  let focus=k;
  if(k==='hint')note=hint(s);
  else if(k.startsWith('t-')){
   const before=s.picks.length,had=s.picks.includes(k.slice(2));
   toggle(s,k.slice(2));audio.feedback('wood');
   if(!had&&s.picks.length===before)note='Đoàn đã đủ. Chạm một đoàn đã chọn để đổi.';
  }else if(k.startsWith('slot')){slot=+k.at(-1);fresh=true;}
  else if(k==='del'){s.digits[slot]=s.digits[slot].slice(0,-1);fresh=false;}
  else if(k[0]==='n'){
   const v=fresh?'':s.digits[slot];
   if(v.length<3)s.digits[slot]=String(Number(v+k.slice(1)));
   fresh=false;
   // Two digits finish an hour. Move on without another tap.
   if(s.step===1&&slot===0&&s.digits[0].length===2){slot=1;fresh=true;}
  }else if(k==='go'){
   const r=advance(s);focus=null;
   bad=!r.ok;note=r.why||'';slot=r.ok?0:r.slot;fresh=true;
   audio.feedback(r.ok?(s.step===3?'festival':'cheer'):'oops');
  }
  save();draw(note?null:focus);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.mg;if(k)act(k);};
 el.onkeydown=e=>{
  if(!s||s.step<1||s.step>2||e.altKey||e.ctrlKey||e.metaKey)return;
  const k=/^\d$/.test(e.key)?'n'+e.key:e.key==='Backspace'?'del':null;
  if(k){e.preventDefault();act(k);el.querySelector('[data-mg=go]').focus({preventScroll:true});}
 };
 el.onclose=()=>{el.remove();if(!launched)back();};
 el.showModal();draw();
 return el;
}
