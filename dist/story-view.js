// How the long story looks: the people who speak, the drum that lights up ring by
// ring, the scenes, and the page of tasks.
import {cast,rings,truths} from './story-book.js';
import {book,storyOf,tasksNow,taskNow,shortOf,nextDoors,doorNames,isOpen} from './story-rules.js';
import {actor,hasActor,mouthFor} from './cast-art.js';
import {stageHtml,startAir,camera} from './story-stage.js';
import {spoken} from './voice-lines.js';
import {icon} from './icons.js';

const K='#2b211c';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const faces=Object.fromEntries(Object.keys(cast).filter(hasActor).map(w=>[w,actor(w)]));
// The face of the drum. Eight rings, one for each age, then the star.
export function drumFace(lit,whole=false){
 const on='#ffd45e',off='#9a7c4c';
 const motif=[r=>`<path d="M0 ${-r-5}q6 6 0 11-6-5 0-11z"/>`,r=>`<ellipse cx="0" cy="${-r}" rx="3" ry="5.6"/>`,r=>`<circle cy="${-r}" r="4.6" fill="none" stroke-width="2.4"/><circle cy="${-r}" r="1.4"/>`,r=>`<path d="M-7 ${-r+2}q7 6 14 0l-3 4h-8z"/><path d="M0 ${-r+2}v-7l5 5z"/>`,r=>`<path d="M-7 ${-r+1}l7-7 7 7zM-4 ${-r+2}h8v4h-8z"/>`,r=>`<path d="M-5 ${-r-2}h3v-3h4v3h3v4h-3v3h-4v-3h-3z"/>`,r=>`<path d="M-8 ${-r}q4-6 8 0t8 0" fill="none" stroke-width="2.6"/>`,r=>`<path d="M0 ${-r-6}l2 4 5 .4-4 3 1.400 5-4.400-3-4.400 3 1.400-5-4-3 5-.4z"/>`];
 const body=motif.map((draw,i)=>{const r=52+i*17.4,n=[12,16,16,16,18,20,22,24][i],c=i<lit?on:off;
  return `<g fill="${c}" stroke="${c}" class="${i<lit?'lit':''}"><circle r="${r+9}" fill="none" stroke-width="1.800"/>${Array.from({length:n},(_,k)=>`<g transform="rotate(${k*360/n})" stroke-width="0">${draw(r).replace(/stroke-width="([\d.]+)"/g,'stroke-width="$1" ')}</g>`).join('')}</g>`;}).join('');
 const star=Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0-39 7-15H-7z"/>`).join('');
 return `<svg class="drum-face" viewBox="-204 -204 408 408" role="img" aria-label="Mặt trống: ${lit}/8 vành đã sáng${whole?', ngôi sao đã sáng':''}"><circle r="200" fill="#6b4f2c" stroke="${K}" stroke-width="5"/><circle r="192" fill="#5a4224" stroke="${lit>7?on:'#a57f3d'}" stroke-width="5"/>${body}<g fill="${whole?'#fff1b0':off}" class="${whole?'lit':''}">${star}<circle r="17"/></g></svg>`;
}
export const litRings=s=>{const n=storyOf(s).at;return book.filter(c=>c.n<n&&c.ring!==undefined).length;};
// How somebody feels while saying a line, and the tune under each chapter.
const moods={'lua-mo-3':'vui','lua-mo-4':'ngac','lua-mo-5':'vui','lua-het-2':'vui','hat-mo-0':'buon','hat-mo-2':'ngac','hat-het-1':'vui','dong-mo-0':'gat','dong-mo-2':'vui','dong-het-1':'vui','cho-mo-0':'ngac','cho-mo-1':'gat','cho-mo-3':'vui','cho-het-0':'vui','cho-het-2':'buon',
 'dinh-mo-0':'vui','dinh-mo-2':'ngac','dinh-mo-3':'vui','trang-mo-0':'buon','trang-mo-1':'ngac','trang-mo-2':'buon','trang-het-2':'buon','may-mo-0':'gat','may-mo-2':'vui','may-het-0':'vui','hang-mo-1':'vui','hang-mo-2':'gat','hang-het-2':'vui','nho-mo-0':'buon','nho-mo-2':'ngac','nho-mo-3':'buon','nho-het-1':'ngac','nho-het-2':'buon',
 'goi-mo-0':'ngac','goi-mo-2':'ngac','goi-het-2':'vui','tau-mo-0':'ngac','tau-mo-1':'vui','tau-mo-2':'vui','trang2-mo-0':'ngac','trang2-mo-1':'ngac','trang2-mo-2':'buon','trang2-mo-3':'vui','trang2-het-0':'vui','trang2-het-2':'buon','hoa-mo-0':'gat','hoa-mo-1':'vui','hoa-mo-2':'vui','hoa-het-0':'vui','hoa-het-1':'buon',
 'vang-mo-0':'buon','vang-mo-1':'buon','vang-mo-2':'vui','vang-mo-3':'vui','vang-het-3':'vui','vang-het-4':'vui','vang-het-5':'vui'};
export const tuneOf=(id,part)=>part==='close'?(id==='vang'?'khai':['cho','nho'].includes(id)?'diu':'khai'):{lua:'bi',nho:'bi',goi:'bi',trang2:'trang',hoa:'hoa',cho:'que',dinh:'dem',vang:'bi'}[id]||'diu';
export const lineId=(chapter,part,i)=>`${chapter.id}-${part==='open'?'mo':'het'}-${i}`;
const mute={tell:()=>({at:()=>0,playing:()=>false,waiting:()=>false,done:Promise.resolve(false)}),theme(){},ready(){},hush(){},mix:{muted:true,voice:{on:false}}};
const bangs=words=>Math.min(5,(words.match(/Tùng/g)||['']).length);
// One scene, a line at a time. Tap anywhere to go on. Escape or Bỏ qua ends it.
export function playScene({chapter,part,first=false,audio=mute,calm=false}){
 document.querySelector('dialog.tale')?.close();
 const lines=chapter[part];let i=0,left='',right='',frame=0,said=null,typed=0,stopAir=()=>{},shown='';
 return new Promise(done=>{
  const el=document.createElement('dialog');el.className='tale';el.setAttribute('aria-label',chapter.name);
  const voiceOn=()=>!audio.mix.muted&&audio.mix.voice.on;
  el.innerHTML=`<div class="tale-sky" aria-hidden="true"><div class="tale-set"></div><canvas></canvas></div><header><small>${part==='open'?'Chương '+(chapter.n+1):'Hết chương '+(chapter.n+1)}</small><strong>${esc(chapter.name)}</strong><div><button type="button" class="round" data-tale="voice"></button><button type="button" data-tale="skip">Bỏ qua</button></div></header><div class="tale-low"><div class="tale-people" aria-hidden="true"><div class="side left"></div><div class="side right"></div><div class="side middle"></div></div><div class="tale-box"></div></div>`;
  const box=el.querySelector('.tale-box'),set=el.querySelector('.tale-set'),people=Object.fromEntries(['left','right','middle'].map(k=>[k,el.querySelector('.side.'+k)])),speaker=el.querySelector('[data-tale=voice]');
  const drawVoice=()=>{speaker.innerHTML=icon(voiceOn()?'sound':'mute');speaker.setAttribute('aria-label',voiceOn()?'Tắt giọng đọc':'Bật giọng đọc');speaker.setAttribute('aria-pressed',voiceOn());};
  if(audio===mute)speaker.hidden=true;
  // Two people stay on stage: the child on the right, whoever answers on the left.
  function place(who){
   const at=who==='em'?'right':'left';
   if(faces[who]&&(at==='right'?right:left)!==who){people[at].innerHTML=faces[who];people[at].classList.remove('in');void people[at].offsetWidth;people[at].classList.add('in');if(at==='right')right=who;else left=who;}
   for(const k of ['left','right']){people[k].classList.toggle('on',!!faces[who]&&k===at);people[k].classList.toggle('talking',false);}
   people.middle.innerHTML=who==='trong'?drumFace(part==='close'&&chapter.ring!==undefined?chapter.ring+1:8,part==='close'&&chapter.beat===2):'';
   return faces[who]?people[at]:null;
  }
  function look(id){
   if(shown!==id){shown=id;stopAir();set.innerHTML=stageHtml(id,part==='close');stopAir=calm?()=>{}:startAir(el.querySelector('canvas'),set.firstChild.dataset.air);void set.offsetWidth;}
   const [x,y,z]=calm?[0,0,1]:camera(i);
   for(const l of set.querySelectorAll('.lay')){const d=Number(l.dataset.d);l.style.transform=`translate3d(${(x*d).toFixed(2)}%,${(y*d).toFixed(2)}%,0) scale(${(1+(z-1)*(.35+d*.75)).toFixed(3)})`;}
  }
  function draw(){
   const [who,words]=lines[i],id=lineId(chapter,part,i),side=place(who),puppet=side?.querySelector('.actor'),mine=++typed;
   look(part==='open'&&chapter.n===0&&i<2?'dau':chapter.id);
   el.dataset.who=who;puppet?.setAttribute('data-mood',moods[id]||'');
   const parts=words.split(' ');
   box.innerHTML=`<div class="tale-words" role="status" tabindex="-1">${who==='ke'?'':'<b>'+cast[who]+'</b>'}<p aria-label="${esc(words)}">${parts.map(w=>'<span aria-hidden="true">'+esc(w)+'</span>').join(' ')}</p></div><div class="tale-foot"><span aria-hidden="true">${lines.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</span><button type="button" data-tale="next">${i<lines.length-1?'Tiếp':first?'Bắt đầu nào!':'Đi tiếp'}</button></div>`;
   box.querySelector('[data-tale=next]').focus({preventScroll:true});
   const spans=[...box.querySelectorAll('p span')],shape=spoken[id]?.[1]||'';
   if(who==='trong')said=audio.tell('tung'+bangs(words),{sound:true});
   else if(who==='ba')said=audio.tell('growl',{sound:true});
   else said=audio.tell(id);
   if(i+1<lines.length&&spoken[lineId(chapter,part,i+1)])audio.ready([lineId(chapter,part,i+1)]);
   // How far through the sentence each moment is, by how much has been said, not by time.
   let sum=0;const run=[...shape].map(c=>sum+=Number(c)>1?1:.12);
   const born=performance.now(),quietTime=600+words.length*42;let mouth=-1,word=-1,spokenOnce=false;
   cancelAnimationFrame(frame);
   const step=()=>{
    if(mine!==typed||!el.isConnected)return;
    frame=requestAnimationFrame(step);
    let m=0,lit=spans.length;
    if(said.playing()){
     spokenOnce=true;const t=said.at()*16;
     if(shape){const level=Number(shape[Math.floor(t)]||0);m=mouthFor(level,Math.floor(t/2));lit=Math.ceil((run[Math.min(run.length-1,Math.floor(t))]||0)/sum*spans.length+.35);}
     else m=who==='ba'?[0,2,3,1][Math.floor(t/2)%4]:0;
    }else if(!spokenOnce&&!said.waiting?.()){const t=performance.now()-born;if(t<quietTime&&!calm)m=[0,1,2,1,0,3][Math.floor(t/110)%6];}
    if(m!==mouth){mouth=m;puppet?.setAttribute('data-mouth',m);}
    const busy=said.playing()||(!spokenOnce&&!said.waiting?.()&&performance.now()-born<quietTime);
    if(side&&side.classList.contains('talking')!==busy)side.classList.toggle('talking',busy);
    if(lit!==word){word=lit;spans.forEach((x,k)=>x.classList.toggle('next',k>=lit));}
    if(!busy&&!said.waiting?.()&&(spokenOnce||performance.now()-born>quietTime)){cancelAnimationFrame(frame);puppet?.setAttribute('data-mouth',0);spans.forEach(x=>x.classList.remove('next'));}
   };
   step();
  }
  const opened=performance.now();let last=0;
  el.onclick=e=>{
   if(e.target.closest('[data-tale=skip]'))return el.close();
   if(e.target.closest('[data-tale=voice]')){if(audio.mix.muted)audio.update('muted','on',false);else audio.update('voice','on',!audio.mix.voice.on);if(audio.mix.voice.on===false)audio.hush();drawVoice();if(voiceOn())draw();return;}
   // A tap that opened the scene, or a double tap, must not eat a line.
   const now=performance.now();if(now-opened<350||now-last<180)return;last=now;
   if(++i<lines.length)draw();else el.close();
  };
  el.onclose=()=>{typed++;cancelAnimationFrame(frame);stopAir();audio.hush();audio.theme(null);el.remove();done();};
  document.body.append(el);drawVoice();audio.theme(tuneOf(chapter.id,part));draw();el.showModal();
 });
}
export const giftText=([g,n,e])=>`+${g} vàng, +${n} năng lượng, +${e} ngoại giao`;
const small=(s,t)=>shortOf(s,t);
export const taskFace=t=>`<span class="task-face">${faces[t.who]||faces.coc}</span>`;
// The card on the map and at the top of the study page.
export function taskCard(s,button,study=false){
 const t=taskNow(s);if(!t||t.stop)return '';
 const c=book[storyOf(s).at],note=small(s,t);
 return `<section class="road-now road-lead story-lead" aria-label="Việc tiếp theo của em">${taskFace(t)}<div><small>Chương ${c.n+1} · ${esc(c.name)}</small><h3>${esc(t.title)}</h3><p>${esc(t.why)}</p>${note?`<p class="task-count"><b>${esc(note)}</b></p>`:''}${study&&t.go[0]==='learn'?'':`<div class="actions left">${button(t.go[0],t.cta,'button primary',t.go[1]||'')}</div>`}</div></section>`;
}
export function storyPage(s,button){
 const st=storyOf(s),c=book[st.at],now=taskNow(s),list=tasksNow(s),lit=litRings(s),soon=nextDoors(s).slice(0,3);
 const past=book.filter(x=>x.n<st.at);
 return `<section class="story-page"><div class="story-top">${drumFace(lit,st.at>=book.length)}<div><small>${c?`Chương ${c.n+1} trên ${book.length} · ${esc(c.place)}`:'Trọn câu chuyện'}</small><h3>${c?esc(c.name):'Người giữ trống'}</h3><p>${c?`Trống đã sáng ${lit}/8 vành.${c.ring!==undefined?' Xong chương này, '+rings[c.ring]+' sẽ sáng.':''}`:'Trống Làng vang khắp ba thế giới. Em cứ chơi, cứ hỏi và chỉ cho bạn nhé.'}</p>${c?button('tale','Nghe lại đầu chương','text-button','mo-'+c.id):''}</div></div>
 ${c?`<ol class="task-list">${list.map(t=>{const here=now&&t.id===now.id,note=t.done?'Xong rồi':small(s,t);
  return `<li class="${t.done?'done':here?'here':''}">${t.done?`<span class="task-tick">${icon('check')}</span>`:here?taskFace(t):'<span class="task-tick"></span>'}<div><strong>${esc(t.title)}</strong>${here?`<p>${esc(t.why)}</p>${button('task-voice',icon('sound')+' Nghe','text-button task-voice',t.id)}`:''}<small>${[esc(note),t.done?'':giftText(t.gift)].filter(Boolean).join(' · ')}</small></div>${here?button(t.go[0],t.cta,'button primary',t.go[1]||''):''}</li>`;}).join('')}</ol>`:''}
 ${soon.length?`<div class="soon"><strong>Sắp mở</strong>${soon.map(d=>`<span>${icon('lock')} ${doorNames[d]}</span>`).join('')}</div>`:''}
 <details class="town-record"><summary>Chuyện đã qua${past.length?' · '+past.length+' chương':''}</summary>${past.length?`<div class="past">${past.map(x=>`<p><b>${x.n+1}. ${esc(x.name)}</b><br>${esc(x.meaning)}<span>${button('tale','Mở đầu','text-button','mo-'+x.id)}${button('tale','Kết chương','text-button','het-'+x.id)}</span></p>`).join('')}</div>`:'<p>Mỗi chương xong sẽ nằm ở đây để em đọc lại.</p>'}</details>
 <details class="town-record"><summary>Chuyện thật và chuyện tưởng tượng</summary>${truths.map(t=>`<p>${t}</p>`).join('')}</details></section>`;
}
export {isOpen};
