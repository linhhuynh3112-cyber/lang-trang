import {nextExam} from './road-rules.js';
import {lacking,inline} from './road.js';
import {games,subjectNames,todayPicks,maxStars,openGames,comingGames} from './fest-list.js';
import {preferences} from './preferences.js';
import {guestsOf} from './fest-guests.js';
import {totalStars,visited,giftsDue,nightPrize} from './fest-ledger.js';
import {countStars,play} from './fest-games.js';
import {openMarch} from './march.js';
import {soundButton,toggleChimes,motes} from './festival-art.js';
import {icon} from './icons.js';
import {court,beltsOf,allBelts,mostBelts} from './fest-courts.js';
import {beltInks,belts} from './station-duel.js';
import {openStation} from './station.js';
import {actor} from './cast-art.js';

const currency={khoa:['giỏ thực phẩm'],cong:['kiện dụng cụ'],sudia:['bộ học liệu'],math:['Vàng','coin'],vi:['Năng lượng','bolt'],en:['Điểm ngoại giao','flag']};
const btn=(k,label,extra='')=>`<button type="button" data-ft="${k}" ${extra}>${label}</button>`;
let lastTab='math',lastTop=0;
const allKey='lang-mo-het-tro-v1';
// village is null on the title screen: games open, gifts and the march wait
// until there is a village to carry them.
export function openFest({audio,scene,village,today}){
 const el=document.createElement('dialog');
 el.className='ft';el.setAttribute('aria-label','Đại hội làng');
 document.body.append(el);
 const held=scene&&[scene.paused,scene.eventsPaused];
 const rest=()=>{if(scene){scene.paused=true;scene.eventsPaused=true;}};
 rest();
 let stars=countStars(),tab=lastTab,launched=false,gained=null,courts=false;
 const row=n=>`<span class="kc-belts" role="img" aria-label="${n}/${belts.length} khăn">${belts.map((_,i)=>`<i class="${i<n?'on':''}" style="--c:${beltInks[i]}"></i>`).join('')}</span>`;
 const court1=g=>btn('san-'+g.id,`<img src="./assets/fest/${g.id}.webp" alt="" width="320" height="200" loading="lazy" decoding="async"><span class="ft-name">${g.name}</span><small>${g.skill}</small>${row(beltsOf(g.id))}`,`class="ft-card ${g.subject}"`);
 function card(g,big=false){
  const n=stars[g.id]||0,full=n>=g.max;
  return btn('play-'+g.id,`<img src="./assets/fest/${g.id}.webp" alt="" width="320" height="200" loading="lazy" decoding="async">
   <span class="ft-name">${g.name}</span><small>${big?subjectNames[g.subject]+' · ':''}${g.skill}</small>
   <span class="ft-stars${full?' full':''}">${full?icon('medal'):'★'} ${n}/${g.max}</span>`,`class="ft-card ${g.subject}${big?' big':''}"`);
 }
 function gifts(){
  if(!village)return '';
  if(gained)return `<div class="ft-gift got" role="status" tabindex="-1">Đã nhận ${Object.entries(gained).map(([k,n])=>'<b>+'+n+' '+currency[k][0]+'</b>').join(' · ')}. Em mang về xây làng nhé!</div>`;
  const due=giftsDue(village.state(),stars);
  if(!due.length)return '';
  const sum=due.reduce((a,x)=>(a[x.subject]=(a[x.subject]||0)+x.amount,a),{});
  return `<div class="ft-gift"><span>${icon('gift')} <strong>${due.length} phần quà</strong> từ các trò em đã có sao<small>${Object.entries(sum).map(([k,n])=>'+'+n+' '+currency[k][0]).join(' · ')}</small></span>${btn('claim','Nhận quà')}</div>`;
 }
 // Which stars bring the next exam closer.
 function road(){
  const s=village?.state(),need=s&&nextExam(s);
  if(!need||!Object.values(need.lessons).some(Boolean))return '';
  return `<p><b>${lacking(s,{...need,care:0})} để ${inline(need.name)}.</b> Mỗi sao mới ở trò Toán, Tiếng Việt, Tiếng Anh tính là một bài.</p>`;
 }
 function drawCourts(focus){
  const everything=preferences.getItem(allKey)==='1',open=openGames(stars,everything,village?.size??8);
  el.innerHTML=`${motes(10)}<header>${btn('hub','‹','class="fair-round" aria-label="Về Đại hội"')}<div><h2 tabindex="-1">Hội kéo co</h2><small>${allBelts()}/${mostBelts} khăn</small></div>${soundButton(audio)}</header>
   <div class="ft-scroll"><p class="kc-intro">Mỗi trò là một sân. Thắng Trạng Cóc ở sân nào, em được khăn của sân đó.</p>${Object.entries(subjectNames).map(([k,n])=>{const list=open.filter(g=>g.subject===k);return list.length?`<section><h3>${n}</h3><div class="ft-grid">${list.map(court1).join('')}</div></section>`:'';}).join('')}</div>`;
  const t=focus&&el.querySelector('[data-ft="'+focus+'"]')||el.querySelector('h2');t.focus({preventScroll:true});if(focus)t.scrollIntoView({block:'nearest'});
 }
 function draw(focus){
  if(courts)return drawCourts(focus);
  const total=totalStars(stars),count=visited(stars).length;
  const nights=village?.state().fest?.nights?.length||0;
  const everything=preferences.getItem(allKey)==='1',size=village?.size??8,open=openGames(stars,everything,size),picks=todayPicks(stars,today,open),coming=everything||size<8?[]:comingGames(stars);
  el.innerHTML=`${motes(10)}<header>${btn('exit',icon('close'),'class="fair-round" aria-label="Rời Đại hội"')}
   <div><h2 tabindex="-1">Đại hội làng</h2><small>${coming.length?`★ ${total} · còn ${3-total%3} sao mở trò mới`:`★ ${total}`} · ${count}/${open.length} trò</small></div>${soundButton(audio)}</header>
   <div class="ft-scroll">
   ${gifts()}<div class="ft-road">${road()}</div>
   ${village&&!village.march?'':`<section class="ft-march"><div><h3>Đêm rước làng mình</h3><p>${village?'Xếp đoàn, tính giờ rồi xem cả đoàn đi quanh sân làng em.':'Tạo làng trước, rồi mời các đoàn về rước quanh sân.'}</p>
    ${village?btn('march',nights?'Mở đêm rước · ☾ '+nights+'/4':'Làm trưởng ban hội','class="ft-go"'):''}</div></section>`}
   <section><h3>Hôm nay chơi gì?</h3><div class="ft-today">${picks.map(g=>card(g,true)).join('')}</div></section>
   <section>${btn('courts',`<span class="kc-mini">${actor('coc')}</span><span><strong>Hội kéo co với Trạng Cóc</strong><small>Đấu trí ở mọi trò. Em có ${allBelts()} khăn</small></span>`,'class="kc-card"')}</section>
   <section class="ft-all"><h3 id="ft-all">Trò đã mở</h3><div class="ft-tabs" role="tablist" aria-labelledby="ft-all">${Object.entries(subjectNames).filter(([k])=>size>7||open.some(g=>g.subject===k)).map(([k,n])=>btn('tab-'+k,n+' <i>'+open.filter(g=>g.subject===k).length+'</i>',`role="tab" aria-selected="${tab===k}"`)).join('')}</div>
   <div role="tabpanel">${[[2,'Học kì 2'],[1,'Ôn học kì 1']].map(([term,name])=>{const list=open.filter(g=>g.subject===tab&&(g.term||1)===term);return list.length?(tab==='math'||tab==='vi'?`<h4>${name}</h4>`:'')+`<div class="ft-grid">${(term===2?list.reverse():list).map(g=>card(g)).join('')}</div>`:'';}).join('')||'<p class="ft-soon">Môn này sẽ có trò khi em thêm sao.</p>'}</div>
   ${coming.length?`<div class="ft-coming"><div>${coming.slice(0,2).map(g=>`<span><img src="./assets/fest/${g.id}.webp" alt="" width="320" height="200" loading="lazy">${g.name}</span>`).join('')}</div><p>Thêm ${3-total%3} sao nữa là hai trò này mở. Còn ${coming.length} trò đang chờ em.</p>${btn('all','Bố mẹ, thầy cô: mở hết các trò')}</div>`:''}</section></div>`;
  const scroll=el.querySelector('.ft-scroll');scroll.scrollTop=lastTop;
  const target=focus&&el.querySelector('[data-ft="'+focus+'"]')||(gained&&el.querySelector('.got'))||el.querySelector('h2');
  target.focus({preventScroll:true});
  // Bring the card back into view after a game, not to the top of the list.
  if(focus)target.scrollIntoView({block:'nearest'});
 }
 function again(focus){
  rest();stars=countStars();gained=null;
  if(el.open)draw(focus);
  Promise.resolve(village?.refresh()).then(()=>{const box=el.querySelector('.ft-road');if(box)box.innerHTML=road();});
 }
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.act==='chimes'){toggleChimes(audio);b.outerHTML=soundButton(audio);el.querySelector('[data-act=chimes]').focus();return;}
  const k=b.dataset.ft;
  if(!k)return;
  lastTop=el.querySelector('.ft-scroll').scrollTop;
  if(k==='exit'){el.close();return;}
  if(k==='courts'||k==='hub'){courts=k==='courts';lastTop=0;draw(courts?'':'courts');return;}
  if(k.startsWith('san-')){openStation(court(k.slice(4)),audio,()=>again(k)).classList.add('from-fest');return;}
  if(k.startsWith('tab-')){tab=lastTab=k.slice(4);draw(k);return;}
  if(k==='all'){preferences.setItem(allKey,'1');draw('tab-'+tab);return;}
  if(k==='claim'){b.disabled=true;village.claim(stars,r=>{gained=r.gifts;audio.feedback('festival');lastTop=0;draw();},()=>draw());return;}
  if(k==='march'){
   const s=village.state();
   openMarch({audio,seed:s.seed,unlocked:[...guestsOf(s),...Object.keys(stars)],won:()=>village.state().fest?.nights||[],
    start(...args){launched=true;el.close();village.show(...args);},back:()=>again('march')});
   return;
  }
  if(k.startsWith('play-'))play(k.slice(5),audio,scene,()=>again(k));
 };
 el.onkeydown=e=>{
  if(!e.target.matches('[role=tab]')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const tabs=Object.keys(subjectNames),i=tabs.indexOf(tab);
  tab=lastTab=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];draw('tab-'+tab);
 };
 el.onclose=()=>{
  el.remove();
  if(scene)[scene.paused,scene.eventsPaused]=held;
  audio.sync();
  if(!launched)document.querySelector('[data-act=fest]')?.focus({preventScroll:true});
 };
 el.showModal();draw();
 return el;
}
export {nightPrize};
