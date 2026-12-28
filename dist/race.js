// A boat race on the river against one of the neighbouring villages. Every right answer
// is a stroke. The other boat keeps its own pace, or waits for the child in a calm race.
import {rivals,raceQuestions,rivalTimes,calmStroke,strokes} from './region.js';
import {head,K,R,Y,B,P,W,G} from './ink.js';
import {preferences} from './preferences.js';
import {soundButton,toggleChimes} from './festival-art.js';
import {icon} from './icons.js';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// A long village boat: carved head, five rowers, a flag at the stern.
export function longboat(colour,ours){
 const rower=(x,i)=>`<g class="rower" style="--n:${i}"><path d="M${x-13} 52q0-30 14-30t14 30z" fill="${colour}"/><circle cx="${x+2}" cy="12" r="11" fill="#f3c79a"/><path d="M${x-14} 6 ${x+2}-10l16 16q-16 6-32 0z" fill="#f3e2ad"/><path class="oar" d="M${x+6} 36 ${x+34} 86" stroke-width="6"/></g>`;
 const bow=ours?`<g transform="translate(318 -44) scale(.24)">${head}</g>`:`<path d="M330 40q18-52 52-50 26 2 24 24-20-4-26 6 10 4 8 14-34-2-34 22z" fill="${Y}"/><circle cx="380" cy="4" r="4" fill="${K}"/><path d="M364-10q-4-14 6-20m8 20q4-10 14-10" />`;
 return `<svg class="longboat" viewBox="-10 -50 450 150" aria-hidden="true" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M26 44V-30" /><path class="stern-flag" d="M26-30h52l-12 13 12 13H26z" fill="${colour}"/>${[86,132,178,224,270].map(rower).join('')}${bow}<path d="M4 34q22 18 60 18h220q46 0 62-22l22 8q-18 46-74 46H76Q24 84 4 34z" fill="${ours?R:W}"/><path d="M42 66h262" stroke="${Y}"/>${[90,140,190,240].map(x=>`<circle cx="${x}" cy="66" r="4" fill="${P}" stroke-width="3"/>`).join('')}</svg>`;
}
const bank=`<svg class="race-bank" viewBox="0 0 1200 120" preserveAspectRatio="xMinYMax slice" aria-hidden="true" stroke="${K}" stroke-width="4" stroke-linejoin="round" fill="none"><path d="M0 120V74q60-18 120-6t120-4 120 4 120-6 120 6 120-4 120 4 120-6 120 6 120 0v52z" fill="#a9b56a"/>${[0,1,2,3,4,5].map(i=>`<g transform="translate(${i*200+40} 72)"><path d="M0 0q4-40 0-66m0 26q18-6 26-22M0-20q-18-6-26-22M0-50q12-4 18-16" stroke="${G}" stroke-width="7"/><path d="M80 2V-22h44V2z" fill="${P}"/><path d="M70-18q14-4 16-22h32q2 18 16 22z" fill="${i%2?R:'#7a5236'}"/><path d="M96 2v-14h12V2" fill="${B}"/></g>`).join('')}</svg>`;
const btn=(k,t,c='')=>`<button type="button" data-race="${k}" class="${c}">${t}</button>`;
export function openRace({team,seed,ease=0,pays,audio,finish}){
 const foe=rivals[team],qs=raceQuestions(team,seed),times=rivalTimes(team,qs,ease,seed);
 let gentle=preferences.getItem('lang-dua-thong-tha')==='on',view='ready',at=0,mine=0,theirs=0,clock=0,last=0,tries=0,note='',tone='',picked=-1,frame=0,missed=[],out=null,saving=false;
 const el=document.createElement('dialog');el.className='race';el.setAttribute('aria-label','Đua thuyền với '+foe.name);
 const totals=times.map((_,i)=>times.slice(0,i+1).reduce((a,b)=>a+b,0));
 const pose=()=>{
  const lane=(n)=>`translateX(calc(${Math.min(1,n/strokes)} * (100vw - var(--boat) - 16px)))`;
  const a=el.querySelector('.boat.ours'),b=el.querySelector('.boat.foe');if(a){a.style.transform=lane(mine);b.style.transform=lane(theirs);}
  const t=el.querySelector('.race-lead');if(t){const d=mine-theirs,line=Math.abs(d)<.34?'Hai thuyền ngang nhau':d>0?'Em đang dẫn':foe.name+' đang dẫn';if(t.textContent!==line)t.textContent=line;}
 };
 const river=()=>`<div class="race-water" role="img" aria-label="Thuyền em được ${mine} trên ${strokes} nhịp chèo"><div class="race-sky">${bank}</div><i class="race-goal" aria-hidden="true"></i><div class="boat foe"><small>${esc(foe.name)}</small>${longboat(foe.colour)}</div><div class="boat ours"><small>Làng của em</small>${longboat('#1f5a6b',true)}</div></div>`;
 function draw(focus){
  const q=qs[at],top=`<header>${btn('exit',icon('close'),'fair-round')}<strong>${esc(foe.name)}</strong>${soundButton(audio)}</header>`;
  let body='';
  if(view==='ready')body=`<div class="race-card"><h2 tabindex="-1">${esc(foe.mayor)} thách đua thuyền!</h2><p>“${esc(foe.greeting)}”</p><p>Mỗi câu đúng là một nhịp chèo. Đủ ${strokes} nhịp là tới đích.</p>${pays?'<p><b>Thắng: +25 điểm phiên hội.</b> Về sau: +8 điểm.</p>':'<p>Hôm nay em đã nhận đủ điểm đua. Lượt này để luyện tay.</p>'}
   <label class="race-calm"><input type="checkbox" data-race-calm ${gentle?'checked':''}> <span>Đua thong thả: thuyền bạn đợi em trả lời rồi mới chèo</span></label><div class="race-go">${btn('start','Xuất phát','go')}</div></div>`;
  else if(view==='row')body=`<div class="race-card"><p class="race-lead" role="status"></p><h2 tabindex="-1">${q.passage?`<q>${esc(q.passage)}</q>`:''}${esc(q.prompt)}</h2><div class="race-options">${q.options.map((o,i)=>btn('pick-'+i,esc(o),picked===i?tone:'')).join('')}</div>${note?`<p class="race-note ${tone}" role="status">${esc(note)}</p>`:''}</div>`;
  else body=`<div class="race-card"><h2 tabindex="-1">${out.won?'Thuyền em về nhất!':esc(foe.name)+' về trước'}</h2><p>${out.won?esc(foe.mayor)+' chắp tay: thuyền làng em chèo đều thật!':'Suýt nữa thôi. Lần sau đội bạn sẽ chèo chậm hơn một chút.'}</p>
   ${out.points?`<p class="race-prize"><b>+${out.points} điểm phiên hội</b></p>`:''}${missed.length?`<details><summary>Xem lại ${missed.length} câu vấp</summary>${missed.map(x=>`<p><strong>${esc(x.prompt)}</strong><br>${esc(x.options[x.answer])}. ${esc(x.explain)}</p>`).join('')}</details>`:'<p>Cả sáu câu em đều đúng ngay!</p>'}<div class="race-go">${btn('exit','Về bản đồ vùng','go')}</div></div>`;
  el.innerHTML=top+river()+body;el.dataset.view=view;pose();
  if(focus)el.querySelector('h2')?.focus({preventScroll:true});
 }
 function tick(now){
  frame=0;if(view!=='row'||!el.open)return;
  // Time stands still in the background and while an answer is being shown.
  const dt=Math.min(.1,(now-last)/1000);last=now;
  if(!document.hidden&&tone!=='good'){clock+=dt;const i=totals.findIndex(t=>clock<t);theirs=i<0?strokes:i+(clock-(totals[i-1]||0))/times[i];pose();if(theirs>=strokes)return end(false);}
  frame=requestAnimationFrame(tick);
 }
 const run=()=>{if(gentle||frame||view!=='row')return;last=performance.now();frame=requestAnimationFrame(tick);};
 function end(won){
  if(view==='end'||saving)return;saving=true;cancelAnimationFrame(frame);frame=0;theirs=Math.min(theirs,won?strokes-.4:strokes);
  Promise.resolve(finish(won)).then(r=>{out={won,...(r||{points:0})};view='end';draw(true);audio.feedback(won?'festival':'tung1');});
 }
 function pick(i){
  if(view!=='row'||tone==='good')return;
  const q=qs[at],ok=i===q.answer;picked=i;
  if(ok){
   mine++;tone='good';note=tries?q.explain:'';if(tries)missed.push(q);
   if(gentle&&calmStroke(team,ease,Math.random()))theirs=Math.min(strokes,theirs+1);
   draw();audio.feedback('correct');
   setTimeout(()=>{if(view!=='row')return;if(mine>=strokes)return end(true);if(theirs>=strokes)return end(false);at++;tries=0;tone='';note='';picked=-1;draw(true);run();},tries?2100:1000);
  }else{
   tries++;tone='bad';note=q.hint||'Đọc lại đề rồi thử lần nữa nhé.';if(gentle&&calmStroke(team,ease,Math.random()))theirs=Math.min(strokes-.2,theirs+.5);
   draw();audio.feedback('wrong');el.querySelector('[data-race=pick-'+i+']')?.focus({preventScroll:true});
  }
 }
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.act==='chimes'){toggleChimes(audio);b.outerHTML=soundButton(audio);return;}
  const k=b.dataset.race;if(!k)return;
  if(k==='exit')el.close();
  else if(k==='start'){view='row';audio.feedback('tung3');draw(true);run();}
  else if(k.startsWith('pick-'))pick(+k.slice(5));
 };
 el.onchange=e=>{if(e.target.matches('[data-race-calm]')){gentle=e.target.checked;preferences.setItem('lang-dua-thong-tha',gentle?'on':'off');}};
 const back=()=>{last=performance.now();};document.addEventListener('visibilitychange',back);
 return new Promise(done=>{
  el.onclose=()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',back);view='closed';el.remove();done(out);};
  draw();document.body.append(el);el.showModal();el.querySelector('h2').focus({preventScroll:true});
 });
}
