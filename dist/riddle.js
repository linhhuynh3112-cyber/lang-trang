// One full-screen riddle. The rules live in riddle-rules.js; this file only
// turns taps into moves and lets Trạng Cóc answer back.
import {riddles,marks,toned,riders,toyNames,placeNames} from './riddle-rules.js';
import {scenes,toad,toyPic,riderPic,stonePic} from './riddle-art.js';
import {dice} from './station-rules.js';
import {hash} from './question-bank.js';
import {soundButton,toggleChimes} from './festival-art.js';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const btn=(op,label,extra='')=>`<button type="button" data-rd="${op}" ${extra}>${label}</button>`;
const tools={
 hole:(c,st)=>`<div class="rd-tools">${btn('pole','Cây sào')}${btn('net','Cái vợt')}${btn('stone','Hòn đá')}${c.big?btn('big','Gáo lớn <small>2/'+c.deep+' hố · còn '+st.big+'</small>'):''}${btn('small',(c.big?'Gáo nhỏ':'Gáo nước')+' <small>1/'+c.deep+' hố'+(c.big?' · còn '+st.small:'')+'</small>')}${btn('lift','Nhấc trứng')}</div>`,
 jugs:c=>`<div class="rd-pair">${['a','b'].map(k=>`<fieldset><legend>Ống ${c[k]} lít</legend>${btn('fill-'+k,'Múc đầy')}${btn('pour-'+k,'Rót sang ống kia')}${btn('empty-'+k,'Đổ đi')}${btn('pot-'+k,'Đổ vào nồi','class="main"')}</fieldset>`).join('')}</div>`,
 orders:(c,st)=>`<ol class="rd-lines" lang="en">${c.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ol>
  <div class="rd-tools things">${c.toys.map(t=>btn('toy-'+t,toyPic(t)+`<small>${toyNames[t]}</small>`,`aria-pressed="${st.held===t}"`)).join('')}</div>
  <div class="rd-tools">${Object.entries(placeNames).map(([k,n])=>btn('place-'+k,n,st.held?'class="ready"':'')).join('')}</div>${btn('whistle','Thổi còi gọi Ba sừng','class="main wide"')}`,
 boat:(c,st)=>`<div class="rd-tools">${btn('lead',st.aboard?'Dắt Ba sừng lên bờ':'Dắt Ba sừng xuống thuyền')}${btn('mark','Vạch than ở mặt nước')}</div>
  <div class="rd-stones">${c.stones.map((kg,i)=>`<div>${stonePic(i)}<b>${kg} kg</b><span>${btn('stone|'+i+'|-1','−',`aria-label="Bớt đá ${kg} ki-lô-gam"`)}<output>${st.load[i]}</output>${btn('stone|'+i+'|1','+',`aria-label="Thêm đá ${kg} ki-lô-gam"`)}</span></div>`).join('')}</div>
  <label class="rd-answer">Ba sừng nặng <input inputmode="numeric" maxlength="4" autocomplete="off" data-rd-input> kg</label>${btn('tell','Trả lời Trạng Cóc','class="main wide"')}`,
 legs:(c,st)=>`<p class="rd-count">${c.heads-st.dogs} gà · ${st.dogs} chó</p><div class="rd-tools">${(c.heads>12?[-5,-1,1,5]:[-1,1]).map(n=>btn('dogs|'+n,n>0?`Đổi ${n} gà thành chó`:`Đổi ${-n} chó thành gà`)).join('')}</div>${btn('shout',`Gọi cả đàn đếm chân`,'class="main wide"')}`,
 ferry:(c,st)=>`<div class="rd-tools things">${c.who.map(w=>btn('who-'+w,riderPic(w)+`<small>${riders[w]}</small>`,`aria-pressed="${st.aboard.includes(w)}" ${st.bank[w]!==st.me?'class="far"':''}`)).join('')}</div>${btn('row',st.me?'Chèo về bờ bên này':'Chèo sang bờ bên kia','class="main wide"')}`,
 tones:(c,st)=>`<ol class="rd-wishes">${c.tasks.map(([k,clue],i)=>`<li class="${i<st.at?'done':i===st.at?'now':''}">${i<st.at?'“'+toned(c.base,k)+'” · ':''}${esc(clue)}</li>`).join('')}</ol>
  <div class="rd-tools marks">${marks.map(([k,n,ch])=>btn('mark-'+k,`<b>${ch?'◌'+ch:'–'}</b><small>${n}</small>`,`aria-pressed="${st.mark===k}"`)).join('')}</div>${btn('hang','Đưa cho dân làng','class="main wide"')}`
};
// done(true) once the child has read the closing words.
export function openRiddle({id,seed,hard=false,audio,kicker='Trạng Cóc đố',after='Đi tiếp',done=()=>{}}){
 const r=riddles[id],c=r.make(dice(hash(['do',id,seed,hard].join('|'))),hard);
 let st=r.start(c),past=[],say=r.ask(c),tone='',hint=0,won=false,typed='';
 const el=document.createElement('dialog');
 el.className='rd';el.setAttribute('aria-label',r.title);document.body.append(el);
 function draw(focus){
  const top=el.querySelector('.rd-body')?.scrollTop||0;
  el.innerHTML=`<header>${btn('exit','‹ Để sau')}<div><small>${kicker}</small><h2 tabindex="-1">${r.title}</h2></div>${soundButton(audio)}</header>
   <div class="rd-body"><div class="rd-say ${tone}">${toad(won?'ok':tone)}<p role="status" tabindex="-1">${esc(say)}</p></div>
   ${scenes[id](c,st,r.depth?.(c,st))}
   ${won?btn('end',after,'class="main wide"'):`<div class="rd-play">${tools[id](c,st)}</div>
   <div class="rd-foot">${btn('undo','Lùi một bước',past.length?'':'disabled')}${btn('reset','Làm lại',past.length?'':'disabled')}${btn('hint',hint?'Gợi ý nữa':'Gợi ý')}</div>`}</div>`;
  const input=el.querySelector('[data-rd-input]');if(input)input.value=typed;
  el.querySelector('.rd-body').scrollTop=won?0:top;
  (won?el.querySelector('[data-rd=end]'):focus&&[...el.querySelectorAll('[data-rd]')].find(b=>b.dataset.rd===focus&&!b.disabled)||el.querySelector('h2')).focus({preventScroll:true});
 }
 el.oninput=e=>{if(e.target.matches('[data-rd-input]'))typed=e.target.value=e.target.value.replace(/\D/g,'');};
 el.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('[data-rd-input]')){e.preventDefault();el.querySelector('[data-rd=tell]').click();}};
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.act==='chimes'){toggleChimes(audio);b.outerHTML=soundButton(audio);el.querySelector('[data-act=chimes]').focus();return;}
  let op=b.dataset.rd;if(!op)return;
  if(op==='exit'||op==='end'){el.close();return;}
  if(op==='undo'){st=past.pop();say='Lùi một bước, nghĩ thêm một bước.';tone='';draw(op);return;}
  if(op==='reset'){st=r.start(c);past=[];say=r.ask(c);tone='';draw(op);return;}
  if(op==='hint'){say=r.hints[Math.min(hint++,r.hints.length-1)];tone='';draw(op);return;}
  const out=r.move(c,st,op==='tell'?'tell|'+Number(typed||-1):op);
  if(out.st!==st){past.push(st);if(past.length>60)past.shift();}
  st=out.st;tone=out.tone;say=out.say||(tone?say:r.ask(c));
  if(r.won(c,st)){won=true;tone='ok';say=r.moral(c);audio.feedback('festival');}
  else audio.feedback(tone==='bad'?'wrong':tone==='ok'?'correct':'wood');
  draw(op);
 };
 el.onclose=()=>{el.remove();audio.sync();done(won);};
 el.showModal();draw();
 return el;
}
