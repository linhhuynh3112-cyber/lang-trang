// How the long story looks: the people who speak, the drum that lights up ring by
// ring, the scenes, and the page of tasks.
import {cast,rings,truths} from './story-book.js';
import {book,storyOf,tasksNow,taskNow,shortOf,nextDoors,doorNames,isOpen} from './story-rules.js';
import {toad} from './riddle-art.js';
import {mark} from './logo.js';
import {icon} from './icons.js';

const K='#2b211c',R='#c33d27',Y='#f2b632',B='#1f5a6b',G='#5c8a3f',P='#fff3d6',S='#f3c79a';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const person=(cloth,hair,extra='',skin=S)=>`<svg viewBox="0 0 120 120" aria-hidden="true" stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M18 118q0-38 42-38t42 38z" fill="${cloth}"/><path d="M46 84l14 14 14-14" stroke="${Y}"/><path d="M26 56q-4-42 34-42t34 42l-6 14H32z" fill="${hair}"/><path d="M32 54q0-28 28-28t28 28q0 32-28 34-28-2-28-34z" fill="${skin}"/><g fill="${K}" stroke="none"><circle cx="49" cy="56" r="4"/><circle cx="71" cy="56" r="4"/></g><path d="M50 70q10 9 20 0"/>${extra}</svg>`;
const hat=`<path d="M10 42 60 6l50 36q-50 18-100 0z" fill="#f3e2ad"/><path d="M30 38q30 9 60 0" stroke-width="2.6"/>`;
const faces={
 coc:toad('ok'),
 ba:`<svg viewBox="-6 0 484 476" aria-hidden="true">${mark.slice(0,mark.lastIndexOf('<g transform="translate(172 140)'))}</g></svg>`,
 em:person(B,K,`<path d="M30 40q30-14 60 0v-9q-30-14-60 0z" fill="${R}"/><circle cx="60" cy="31" r="5" fill="${Y}"/><path d="M50 16q0-12 10-12t10 12z" fill="${K}"/>`),
 mam:person('#d9742b','#5b3324',hat),
 thu:person('#7d5f8c','#ddd0b4','<circle cx="60" cy="14" r="11" fill="#ddd0b4"/><path d="M42 47q6-4 12 0m12 0q6-4 12 0M40 64l-4 3m44-3 4 3" stroke-width="2.6"/>'),
 son:person('#4a6b7a',K,`<path d="M30 38q30-22 60 0v-8q-30-24-60 0z" fill="#7a4a2b"/><circle cx="48" cy="32" r="8" fill="#8fc6cf"/><circle cx="72" cy="32" r="8" fill="#8fc6cf"/>`),
 may:person(G,'#3a2b24',`<path d="M88 22q14-10 16 6-6 12-16 4zm-4-6q0-14 12-10" fill="#d9695a"/>`),
 cuoi:person('#8a7bb0','#6b5a48',`<path d="M34 72q26 26 52 0-4 28-26 30-22-2-26-30z" fill="#cfc4ae"/><path d="M50 74q10 7 20 0"/><path d="M36 26q24-14 48 0l4-12q-28-16-56 0z" fill="${G}"/>`),
 lua:person(R,'#7a2a22',`<path d="M32 40q28-10 56 0l3-13q-31-14-62 0z" fill="${Y}"/><path d="M52 18q-4-14 8-18 2 8 8 10-2 6-6 8z" fill="#e8743a"/><path d="M78 66l8 4m-10 2 7 6" stroke-width="2.6"/>`,'#d99a72')
};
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
const art=(id,line)=>'./assets/truyen/'+(line?.[2]||id)+'.webp';
// One scene, a line at a time. Tap anywhere to go on. Escape or Bỏ qua ends it.
export function playScene({chapter,part,first=false}){
 document.querySelector('dialog.tale')?.close();
 const lines=chapter[part];let i=0;
 return new Promise(done=>{
  const el=document.createElement('dialog');el.className='tale';el.setAttribute('aria-label',chapter.name);
  const picture=l=>part==='open'&&chapter.n===0&&lines.indexOf(l)<2?art('dau'):art(chapter.id);
  el.innerHTML=`<div class="tale-sky"></div><header><small>${part==='open'?'Chương '+(chapter.n+1):'Hết chương '+(chapter.n+1)}</small><strong>${esc(chapter.name)}</strong><button type="button" data-tale="skip">Bỏ qua</button></header><div class="tale-box"></div>`;
  const box=el.querySelector('.tale-box'),sky=el.querySelector('.tale-sky');
  function draw(){
   const l=lines[i],[who,words]=l,url=`url("${picture(l)}")`;
   if(sky.style.backgroundImage!==url)sky.style.backgroundImage=url;
   el.dataset.who=who;
   box.innerHTML=`${who==='trong'?'<div class="tale-face beat">'+drumFace(8,part==='close'&&chapter.beat===2)+'</div>':faces[who]?'<div class="tale-face">'+faces[who]+'</div>':''}<div class="tale-words" role="status" tabindex="-1">${who==='ke'?'':'<b>'+cast[who]+'</b>'}<p>${esc(words)}</p></div><div class="tale-foot"><span aria-hidden="true">${lines.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</span><button type="button" data-tale="next">${i<lines.length-1?'Tiếp':first?'Bắt đầu nào!':'Đi tiếp'}</button></div>`;
   box.querySelector('[data-tale=next]').focus({preventScroll:true});
  }
  const born=performance.now();let last=0;
  el.onclick=e=>{
   if(e.target.closest('[data-tale=skip]'))return el.close();
   // A tap that opened the scene, or a double tap, must not eat a line.
   const now=performance.now();if(now-born<350||now-last<180)return;last=now;
   if(++i<lines.length)draw();else el.close();
  };
  el.onclose=()=>{el.remove();done();};
  document.body.append(el);draw();el.showModal();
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
  return `<li class="${t.done?'done':here?'here':''}">${t.done?`<span class="task-tick">${icon('check')}</span>`:here?taskFace(t):'<span class="task-tick"></span>'}<div><strong>${esc(t.title)}</strong>${here?`<p>${esc(t.why)}</p>`:''}<small>${[esc(note),t.done?'':giftText(t.gift)].filter(Boolean).join(' · ')}</small></div>${here?button(t.go[0],t.cta,'button primary',t.go[1]||''):''}</li>`;}).join('')}</ol>`:''}
 ${soon.length?`<div class="soon"><strong>Sắp mở</strong>${soon.map(d=>`<span>${icon('lock')} ${doorNames[d]}</span>`).join('')}</div>`:''}
 <details class="town-record"><summary>Chuyện đã qua${past.length?' · '+past.length+' chương':''}</summary>${past.length?`<div class="past">${past.map(x=>`<p><b>${x.n+1}. ${esc(x.name)}</b><br>${esc(x.meaning)}<span>${button('tale','Mở đầu','text-button','mo-'+x.id)}${button('tale','Kết chương','text-button','het-'+x.id)}</span></p>`).join('')}</div>`:'<p>Mỗi chương xong sẽ nằm ở đây để em đọc lại.</p>'}</details>
 <details class="town-record"><summary>Chuyện thật và chuyện tưởng tượng</summary>${truths.map(t=>`<p>${t}</p>`).join('')}</details></section>`;
}
export {isOpen};
