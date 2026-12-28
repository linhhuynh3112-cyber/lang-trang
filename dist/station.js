import {choice,dice,blank,fits,judge,solution,marked,passed,shields} from './station-rules.js';
import {readStation,change} from './station-store.js';
import {say,hush,canVoice,englishVoices,recorder} from './voice.js';
import {withPictures} from './pictures.js';
import {soundButton,toggleChimes,motes} from './festival-art.js';
import {hash} from './question-bank.js';
import {newDuel,question,debtDue,pull,over,belts,beltInks,edge} from './station-duel.js';
import {frogLines} from './frog-lines.js';
import {actor,mouthFor} from './cast-art.js';
import {spoken} from './voice-lines.js';
import {icon} from './icons.js';

export {choice};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const btn=(k,label,extra='')=>`<button type="button" data-st="${k}" ${extra}>${label}</button>`;
const art=a=>!a?'':a.startsWith('<')?`<span class="st-pic">${a}</span>`:`<span class="st-emoji" aria-hidden="true">${withPictures(a)}</span>`;
const face=o=>art(o.art)+(o.text?`<span>${esc(o.text)}</span>`:'');
const praise=['Đúng rồi!','Chính xác!','Giỏi lắm!','Hay quá!'];
// Fractions in a sentence become stacked ones, read aloud as "a phần b".
const pretty=s=>esc(s).replace(/(^|[^\d/])(\d{1,3})\/(\d{1,3})(?![\d/])/g,(m,a,x,y)=>`${a}<span class="st-frac" role="img" aria-label="${x} phần ${y}"><i>${x}</i><i>${y}</i></span>`);

// game: {id,title,kicker,look,stages:[{name,note,art,build(dice)}],groups?,exams?}
export function openStation(game,audio,done=()=>{}){
 const el=document.createElement('dialog');
 el.className='st '+game.look;el.setAttribute('aria-label',game.title);
 document.body.append(el);
 const english=game.look==='movers';
 let saved=game.direct?{won:[],turns:{},draft:game.draft||null,best:{},duel:{belt:0,turn:0}}:readStation(game.id),view='home',run=null,held=null,mic=null,playing=-1;
 const stageKey=()=>run.exam?'e'+run.exam.index:String(run.stage);
 const step=()=>run.steps[run.at];

 function build(kind,turn){
  if(kind[0]==='e'){
   const exam=game.exams?.[+kind.slice(1)];if(!exam)return null;
   const d=dice(hash([game.id,kind,turn].join('|')));
   return {exam:{...exam,index:+kind.slice(1)},stage:-1,steps:exam.parts.flatMap(i=>{
    const all=game.stages[i].build(d).map(s=>({...s,part:game.stages[i].name})),only=all.filter(marked);
    return (only.length?only:all).slice(0,exam.take);
   })};
  }
  const s=game.stages[+kind];
  return s?{stage:+kind,steps:s.build(dice(hash([game.id,kind,turn].join('|'))))}:null;
 }
 function start(kind){
  const d=saved.draft,turn=saved.turns[kind]||0,made=build(kind,d?.stage===kind?d.turn:turn);
  if(!made)return;
  run={...made,turn:d?.stage===kind?d.turn:turn,at:0,first:[],tries:0,helped:false};
  if(d?.stage===kind&&d.at<run.steps.length&&d.first.length===d.at){
   run.at=d.at;run.first=d.first.map(Boolean);run.tries=Number(d.tries)||0;run.helped=!!d.helped;
   if(fits(step(),d.value))run.value=d.value;
  }
  run.value??=blank(step());
  view='play';store();draw('h2');autoplay();
 }
 function store(){
  let draft=null;
  if(run?.duel)return;
  if(run&&view==='play'){
   const base={stage:stageKey(),turn:run.turn},next=run.at+1;
   // A step already answered must not come back as a fresh one. The last step
   // keeps its answer and its slips, so checking it again gives the same mark.
   draft=!run.right?{...base,at:run.at,first:run.first,value:run.value,tries:run.tries,helped:run.helped}:
    next<run.steps.length?{...base,at:next,first:run.first,value:blank(run.steps[next]),tries:0,helped:false}:
    {...base,at:run.at,first:run.first.slice(0,run.at),value:run.value,tries:run.tries,helped:run.helped};
  }
  if(game.direct){if(draft)game.keep?.(draft);return;}
  saved=change(game.id,s=>{s.draft=draft;});
 }
 // --- Tug of war -------------------------------------------------------------
 let frogSays='',frogTalk=0;
 const pickOne=list=>list[Math.floor(Math.random()*list.length)];
 function frog(...ids){
  const id=pickOne(ids),mine=++frogTalk;frogSays=frogLines[id];
  const stand=el.querySelector('.kc-arena:not(.small)');if(stand){stand.querySelector('.kc-say')?.remove();stand.insertAdjacentHTML('beforeend','<p class="kc-say">'+esc(frogSays)+'</p>');}
  const said=audio.tell?.(id),shape=spoken[id]?.[1]||'';let seen=false,last=-1;const born=performance.now();
  const tick=()=>{
   if(mine!==frogTalk||!el.isConnected)return;
   const p=el.querySelector('.kc-frog .actor'),on=said?.playing(),t=(on?said.at():0)*16;seen||=on;
   const m=on?mouthFor(Number(shape[Math.floor(t)]||0),Math.floor(t/2)):0;if(p&&m!==last){last=m;p.dataset.mouth=m;}
   if(on||said?.waiting?.()||!seen&&performance.now()-born<400)requestAnimationFrame(tick);else if(p)p.dataset.mouth=0;
  };tick();
 }
 function startDuel(){
  const d=newDuel(saved.duel.belt,saved.duel.turn);
  saved=change(game.id,s=>{s.duel.turn=(s.duel.turn+1)%100000;});
  run={duel:d,at:0,steps:[{}],first:[],tries:0,helped:false,stage:0,missed:[]};view='bet';mood='';frog('co-chao-'+Math.min(2,d.turn%3));
  audio.feedback('tung2');draw('h2');
 }
 function bet(kind){
  const d=run.duel,debt=kind==='debt'?debtDue(d):null,q=debt?.q||question(game,known(),d,kind==='bold');
  if(!q){view='bet';draw('h2');return;}
  Object.assign(run,{q,bet:kind,steps:[q.s],at:0,first:[],tries:0,hints:0,helped:false,right:false,bad:null,note:'',tone:'',script:false,model:false,value:blank(q.s)});held=null;
  view='play';if(debt)frog('co-no-0');else frogSays='';draw('h2');autoplay();
 }
 let mood='';
 function settle(){
  const d=run.duel,clean=run.first[0],step=pull(d,run.q,run.bet,clean),end=over(d);
  if(!clean)run.missed.push(run.q.s);
  mood=clean?'up':'down';view='bet';
  frogSays='';
  if(end){
   view='duel-end';run.end=end;run.rise=end==='won'&&d.level<belts.length;
   if(run.rise)saved=change(game.id,s=>{s.duel.belt=Math.max(s.duel.belt,Math.min(belts.length,d.level+1));});
   audio.feedback(end==='won'?'festival':'oops');setTimeout(()=>{if(el.open)frog(...(end==='won'?['co-thang-0','co-thang-1']:['co-thua-0','co-thua-1']));},end==='won'?900:250);
  }else{
   audio.feedback(clean?'wood-level':'wood');
   frog(...(clean?run.bet==='debt'?['co-tra-0']:run.bet==='bold'?['co-lieu-0','co-lieu-1']:['co-dung-0','co-dung-1','co-dung-2','co-dung-3']:['co-sai-0','co-sai-1','co-sai-2']));
  }
  run.step=step;draw('h2');
 }
 function arena(small){
  const d=run.duel,at=50+d.pos/edge*27,b=beltInks[Math.min(d.level,4)];
  return `<div class="kc-arena${small?' small':''} ${mood}" role="img" aria-label="Dây đang ${d.pos>0?'nghiêng về phía em '+d.pos+' bước':d.pos<0?'nghiêng về phía Trạng Cóc '+-d.pos+' bước':'ở chính giữa'}. Đủ ${edge} bước là thắng.">
   <div class="kc-field"></div><div class="kc-marks">${Array.from({length:edge*2+1},(_,i)=>`<i class="${i===0||i===edge*2?'end':i===edge?'mid':''}" style="left:${23+i*54/(edge*2)}%"></i>`).join('')}</div>
   <div class="kc-team" style="transform:translateX(${d.pos/edge*9}%)"><div class="kc-frog">${actor('coc')}</div><div class="kc-rope"></div><div class="kc-child">${actor('em')}</div></div><b class="kc-knot" style="left:${at}%;background:${b}"></b>
   ${frogSays&&!small?`<p class="kc-say">${esc(frogSays)}</p>`:''}</div>`;
 }
 function betView(){
  const d=run.duel,debt=debtDue(d),fresh=game.stages.length-known().length;
  return `<div class="st-body kc">${arena()}<h2 tabindex="-1">${d.round?mood==='up'?'Dây nhích về phía em '+run.step+' bước!':'Trạng Cóc kéo '+-run.step+' bước.':'Kéo đủ '+edge+' bước là thắng'}</h2><p class="st-note">Lượt ${d.round+1}. Em chọn câu nào?</p>
   <div class="kc-bets">${debt?btn('bet-debt',`<strong>Trả nợ</strong><span>Câu em vừa lỡ. Đúng thì được 2 bước</span>`,'class="kc-bet debt"'):''}
   ${btn('bet-safe',`<strong>Chắc tay</strong><span>${game.known?'Phần quen thuộc':saved.won.length?'Phần em đã có sao':'Câu ngắn'}. Đúng được 1 bước</span>`,'class="kc-bet"')}
   ${btn('bet-bold',`<strong>Liều một phen</strong><span>${fresh?'Phần mới, câu khó hơn':'Câu khó hơn'}. Đúng được 2 bước${d.level>2?', sai mất 2 bước':''}</span>`,'class="kc-bet bold"')}</div></div>`;
 }
 function duelEnd(){
  const d=run.duel,won=run.end==='won',name=belts[Math.min(d.level,belts.length-1)];
  return `<div class="st-body kc st-end">${arena()}<h2 tabindex="-1">${won?run.rise?'Em được '+name+'!':'Em lại thắng Trạng Cóc!':'Trạng Cóc thắng lượt này'}</h2>
   <p>Đúng ngay ${d.log.filter(Boolean).length}/${d.log.length} câu.${won&&saved.duel.belt<belts.length?' Lần sau Trạng Cóc kéo khỏe hơn, khăn tiếp theo là '+belts[saved.duel.belt]+'.':won?'':' Khăn em có vẫn giữ nguyên.'}</p>${beltRow()}
   ${run.missed.length?`<details><summary>Xem lại ${run.missed.length} câu</summary>${run.missed.map(s=>`<div class="st-review"><strong>${pretty(s.prompt)}</strong><p>${pretty(answerText(s))}</p><small>${pretty(s.explain||'')}</small></div>`).join('')}</details>`:''}</div>
   <footer><div>${btn('home',game.only?'Chọn sân khác':'Chọn phần khác','class="soft"')}${btn('duel','Đấu lượt mới','class="st-go"')}</div></footer>`;
 }
 const beltRow=()=>`<div class="kc-belts" role="img" aria-label="Em có ${saved.duel.belt}/${belts.length} khăn">${belts.map((_,i)=>`<i class="${i<saved.duel.belt?'on':''}" style="--c:${beltInks[i]}"></i>`).join('')}</div>`;
 const canDuel=!game.direct&&(!english||game.only);
 const known=()=>game.known||saved.won;
 function quiet(){frogTalk++;audio.hush?.();hush();audio.duck?.(false);mic?.drop();mic=null;playing=-1;}
 // Heard before touching anything: only right after the child's own tap.
 function autoplay(){const mine=step();if(mine.say)setTimeout(()=>{if(el.open&&view==='play'&&step()===mine&&!run.right)speak(mine.say);},380);}
 function speak(lines,slow=false){
  const mine=step();audio.duck?.(true);
  const ok=say(lines,{rate:slow?.62:.86,onLine(i){playing=i;if(i<0)audio.duck?.(false);if(el.open&&view==='play'&&step()===mine)marks();}});
  if(!ok){audio.duck?.(false);run.script=true;draw();}
 }
 function marks(){
  el.querySelectorAll('.st-script p').forEach((p,i)=>p.classList.toggle('now',i===playing));
  el.querySelector('.st-listen')?.classList.toggle('on',playing>=0);
 }
 function home(){
  const won=new Set(saved.won),draft=saved.draft;
  const card=(s,i)=>btn('stage-'+i,`<span class="st-badge">${art(s.art)}${won.has(i)?'<b>'+(game.token||'★')+'</b>':''}</span><span class="st-label"><strong>${esc(s.name)}</strong><small>${esc(s.note)}</small>${draft?.stage===String(i)?'<em>Đang chơi dở</em>':''}</span>`,`class="st-stage${won.has(i)?' won':''}"`);
  const groups=game.groups||[{name:'',from:0,to:game.stages.length}];
  return `<div class="st-body st-home"><div class="st-hero"><div><h2 tabindex="-1">${esc(game.title)}</h2><p>${esc(game.kicker)}</p></div><strong class="st-total">${game.token||'★'} ${game.stages.filter((_,i)=>won.has(i)).length}/${game.stages.length}</strong></div>
   ${canDuel?btn('duel',`<span class="kc-mini">${actor('coc')}</span><span><strong>Kéo co với Trạng Cóc</strong><small>${saved.duel.belt>=belts.length?'Em đã có đủ năm khăn. Đấu vui nào!':'Đấu trí, chọn câu chắc hoặc câu liều để giành '+belts[saved.duel.belt]}</small>${beltRow()}</span>`,'class="kc-card"'):''}
   ${english&&!canVoice()?'<p class="st-note">Máy này không có giọng đọc tiếng Anh. Phần nghe sẽ hiện lời để người lớn đọc cho em.</p>':''}
   ${groups.map((g,k)=>`<section>${g.name?`<h3>${esc(g.name)} <span>${game.token||'★'} ${game.stages.filter((_,i)=>i>=g.from&&i<g.to&&won.has(i)).length}/${g.to-g.from}</span></h3>`:''}
    <div class="st-stages">${game.stages.slice(g.from,g.to).map((s,i)=>card(s,i+g.from)).join('')}</div>
    ${game.exams?.[k]?btn('exam-'+k,`<span>${icon('clock')} ${esc(game.exams[k].name)}<small>Làm liền mạch, xem kết quả ở cuối</small></span>${saved.best['e'+k]?'<b>'+icon('shield').repeat(saved.best['e'+k])+'</b>':''}`,'class="st-exam"'):''}</section>`).join('')}
   ${game.foot?`<p class="st-foot">${game.foot}</p>`:''}</div>`;
 }
 function sceneView(sc,mode){
  const bad=run.bad||[],v=run.value;
  return `<div class="st-scene" style="aspect-ratio:${sc.w}/${sc.h}">${sc.draw(mode==='colour'?v:{})}${sc.spots.map((s,i)=>{
   const on=mode==='multi'?v.includes(i):mode==='colour'?v[i]!==undefined:false;
   const tag=mode==='sort'?Object.entries(v).filter(([,b])=>b===i).map(([k])=>step().items[k].text).join(', '):'';
   return btn('spot-'+i,tag?`<span>${esc(tag)}</span>`:'',`class="st-spot${on?' on':''}${bad.includes(i)&&mode!=='sort'||mode==='sort'&&bad.some(b=>v[b]===i)?' bad':''}" style="left:${s.x/sc.w*100}%;top:${s.y/sc.h*100}%;width:${s.w/sc.w*100}%;height:${s.h/sc.h*100}%" aria-label="${esc(s.label)}${tag?', '+esc(tag):''}" ${mode==='multi'?`aria-pressed="${on}"`:''} ${run.right?'disabled':''}`);
  }).join('')}</div>`;
 }
 function board(s){
  const v=run.value,off=run.right?'disabled':'',bad=run.bad||[];
  switch(s.type){
   case 'choice':return `<div class="st-options${s.options.every(o=>o.art)?' pics':''}${s.options.length===3?' three':''}">${s.options.map((o,i)=>btn('pick-'+i,face(o).replace(/<span>(.*)<\/span>$/,(m,t)=>'<span>'+pretty(o.text||'')+'</span>'),`aria-pressed="${v===i}" class="${bad.includes(i)?'bad':''}${run.right&&i===s.answer?' right':''}" ${o.label?`aria-label="${esc(o.label)}"`:''} ${off}`)).join('')}</div>`;
   case 'input':return `${s.bank?`<div class="st-bank">${s.bank.map(o=>`<span>${face(o)}</span>`).join('')}</div>`:''}<label class="st-write">${s.before?`<span>${pretty(s.before)}</span>`:''}<input data-st-input type="text" inputmode="${s.numeric?'numeric':'text'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" value="${esc(v)}" aria-label="Câu trả lời" ${off}>${s.after?`<span>${pretty(s.after)}</span>`:''}</label>`;
   case 'write':return `<textarea data-st-input rows="3" maxlength="300" spellcheck="false" autocapitalize="sentences" aria-label="Câu của em" ${off}>${esc(v)}</textarea>`;
   case 'order':{
    const line=s.words?'words':'cards';
    return `<ol class="st-line ${line}">${s.answer.map((_,i)=>`<li>${v[i]===undefined?'<span class="st-slot">'+(i+1)+'</span>':btn('back-'+i,(s.words?'':`<b>${i+1}</b>`)+face(s.items[v[i]]),`class="${bad.length&&i>=bad[0]?'bad':''}" aria-label="Bỏ ${esc(s.items[v[i]].text)} ở vị trí ${i+1}" ${off}`)}</li>`).join('')}</ol>
     <div class="st-tray ${line}">${s.items.map((o,i)=>v.includes(i)?'':btn('add-'+i,face(o),off)).join('')}</div>`;
   }
   case 'sort':{
    const tray=`<div class="st-tray${s.sentence?' wagons':''}">${s.items.map((o,i)=>s.sentence||v[i]===undefined?btn('hold-'+i,face(o)+(s.sentence?`<small>${v[i]===undefined?'…':esc(s.bins[v[i]].text)}</small>`:''),`aria-pressed="${held===i}" class="${bad.includes(i)?'bad':''}${s.sentence&&v[i]!==undefined?' c'+v[i]:''}" ${off}`):'').join('')}</div>`;
    if(s.scene)return tray+sceneView({...s.scene},'sort');
    return `${tray}<div class="st-bins${s.match?' match':''}${s.sentence?' small':''}">${s.bins.map((b,k)=>`<div class="st-bin c${k}">${btn('bin-'+k,face(b),`class="st-into" aria-label="Đặt vào ${esc(b.label||b.text)}" ${off}`)}${s.sentence?'':`<div>${s.items.map((o,i)=>v[i]===k?btn('hold-'+i,face(o),`aria-pressed="${held===i}" class="${bad.includes(i)?'bad':''}" ${off}`):'').join('')}</div>`}</div>`).join('')}</div>`;
   }
   case 'multi':return s.scene?sceneView(s.scene,'multi'):`<div class="st-options many">${s.items.map((o,i)=>btn('tick-'+i,face(o),`aria-pressed="${v.includes(i)}" class="${bad.includes(i)?'bad':''}" ${off}`)).join('')}</div>`;
   case 'colour':return `<div class="st-paints" role="group" aria-label="Màu">${s.palette.map(([n,c])=>btn('paint-'+n,`<i style="background:${c}"></i>${n}`,`aria-pressed="${held===n}" ${off}`)).join('')}</div>${sceneView(s.scene,'colour')}`;
   case 'chart':{
    const h=v.map(n=>Math.round(n/s.max*100));
    return `<div class="st-chart">${v.map((n,i)=>`<div class="${bad.includes(i)?'bad':''}">${btn('up-'+i,'＋',`aria-label="Tăng cột ${esc(s.labels[i])}" ${off}`)}<div class="st-col"><i style="height:${h[i]}%"></i><b>${n}</b></div>${btn('down-'+i,'－',`aria-label="Giảm cột ${esc(s.labels[i])}" ${off}`)}<span>${esc(s.labels[i])}</span></div>`).join('')}</div>`;
   }
   case 'cut':return `<div class="st-bars">${s.bars.map(([a,b],i)=>{const k=v[i]/b;return `<div><strong>${pretty(a*k+'/'+v[i])}</strong><div class="st-bar b${i}" role="img" aria-label="${a*k} trên ${v[i]} phần">${Array.from({length:v[i]},(_,j)=>`<i class="${j<a*k?'on':''}"></i>`).join('')}</div>${btn('less-'+i,'－',`aria-label="Chia thanh ${i+1} thành ít phần hơn" ${off}`)}${btn('more-'+i,icon('scissors'),`aria-label="Cắt nhỏ thanh ${i+1}" ${off}`)}</div>`;}).join('')}</div>`;
   case 'balance':return `<div class="st-fly">${s.draw(v)}</div><div class="st-pads">${btn('wind-3','◀ Bớt đất nặn cánh phải',off)}${btn('wind-1','Bớt đất nặn cánh trái ▶',off)}${btn('wind-0','▲ Uốn cánh ra trước',off)}${btn('wind-2','▼ Uốn cánh về sau',off)}</div>`;
   case 'speak':{
    const can=!!recorder();
    return `<div class="st-talk">${s.cues?`<ul>${s.cues.map(c=>'<li>'+esc(c)+'</li>').join('')}</ul>`:''}
     <div class="st-pads">${can?btn('rec',mic?.live?icon('stop')+' Dừng':icon('mic')+' Thu giọng em',off):''}${run.clip?btn('replay',icon('play')+' Nghe lại giọng em'):''}${btn('model',icon('chat')+' Câu mẫu')}</div>
     ${run.model?`<div class="st-model" lang="en">${s.model.map(m=>'<p>'+esc(m)+'</p>').join('')}</div>`:''}${run.micNote?`<p class="st-note">${run.micNote}</p>`:''}
     ${run.right?'':btn('said','Em nói xong rồi','class="st-go"')}</div>`;
   }
  }
 }
 function play(){
  const s=step(),total=run.steps.length,exam=!!run.exam;
  const showScript=s.say&&(run.script||run.right&&!exam||exam&&!englishVoices().length);
  const listen=s.say?`<div class="st-listen"><div>${btn('listen',icon('sound')+' Nghe')}${btn('slow',icon('turtle')+' Nghe chậm')}${exam||showScript?'':btn('script',icon('page')+' Xem lời')}</div>
   ${showScript?`<div class="st-script" lang="en">${s.say.map(([w,t])=>`<p><b>${esc(w)}</b> ${esc(t)}</p>`).join('')}</div>`:''}</div>`:'';
  return `<div class="st-body">${run.duel?arena(true):''}<div class="st-dots" ${run.duel?'hidden':''} role="img" aria-label="Bước ${run.at+1} trên ${total}">${run.steps.map((_,i)=>`<i class="${i<run.at?(exam?'gone':run.first[i]?'ok':'again'):i===run.at?'now':''}"></i>`).join('')}</div>
   <div class="st-ask">${s.part?`<small>${esc(s.part)}</small>`:''}<h2 tabindex="-1">${pretty(s.prompt)}</h2>${s.vi?`<p>${esc(s.vi)}</p>`:''}</div>
   ${s.art?`<div class="st-art">${s.art}</div>`:''}${listen}
   ${s.passage?`<div class="st-text" ${english?'lang="en"':''}>${s.passage.split('\n').map(p=>'<p>'+pretty(p).replace(/_{3,}/g,'<b class="st-gap">?</b>')+'</p>').join('')}</div>`:''}
   ${s.table?`<table class="st-table"><tbody>${s.table.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+esc(c)+'</td>':'<th scope="row">'+esc(c)+'</th>').join('')+'</tr>').join('')}</tbody></table>`:''}
   <div class="st-board">${board(s)}</div></div>
   <footer><p role="status" tabindex="-1" class="${run.tone||''}">${run.note||''}</p><div>${run.right?btn('next',run.duel?'Kéo dây!':run.at+1<total?'Tiếp tục':game.direct?(game.end||'Xong việc!'):'Xem kết quả','class="st-go"'):
    exam?btn('check','Chốt câu này','class="st-go"'):`${btn('help',run.tries>2||run.hints>1?icon('search')+' Xem cách làm':icon('bulb')+' Gợi ý','class="soft"')}${s.type==='speak'?'':btn('check','Kiểm tra','class="st-go"')}`}</div></footer>`;
 }
 function result(){
  const exam=run.exam,all=run.steps.map((s,i)=>marked(s)?run.first[i]:null).filter(x=>x!==null),right=all.filter(Boolean).length;
  const n=shields(run.steps,run.first),won=!exam&&passed(run.steps,run.first);
  const missed=run.steps.map((s,i)=>[s,i]).filter(([s,i])=>marked(s)&&!run.first[i]);
  return `<div class="st-body st-end"><div class="st-medal${won||exam?'':' dim'}" aria-hidden="true">${exam?icon('shield').repeat(n):won?(game.token||icon('star')):icon('sprout')}</div>
   <h2 tabindex="-1">${exam?`${n}/5 khiên luyện tập`:won?(run.isNew?'Em có thêm một '+(game.tokenName||'sao')+'!':'Vẫn vững vàng!'):'Sắp được rồi!'}</h2>
   <p>${all.length?`Đúng ngay lần đầu ${right}/${all.length} câu.`:'Em đã luyện nói đủ các phần.'} ${!won&&!exam?'Đúng ngay 7 trên 10 câu là nhận '+(game.tokenName||'sao')+'.':''}</p>
   ${exam?'<p class="st-note">Đây là khiên luyện tập trong trò chơi. Kết quả thi thật do Cambridge chấm.</p>':''}
   ${missed.length?`<details ${exam?'open':''}><summary>Xem lại ${missed.length} câu</summary>${missed.map(([s,i])=>`<div class="st-review"><strong>${pretty(s.prompt)}</strong><p>${pretty(answerText(s))}</p><small>${pretty(s.explain||'')}</small></div>`).join('')}</details>`:''}</div>
   <footer><div>${btn('home','Chọn phần khác','class="soft"')}${btn('again','Chơi lượt mới','class="st-go"')}</div></footer>`;
 }
 function draw(focus){
  const keep=el.querySelector('.st-body')?.scrollTop||0;
  el.innerHTML=withPictures(`${motes(8)}<header>${btn(view==='home'?'exit':'home',view==='home'?icon('close'):game.direct?'‹ Để sau':game.only?'‹ Các sân':'‹ Các phần',view==='home'?'class="fair-round" aria-label="Đóng"':'')}
   <span class="st-title">${view==='home'?'':esc(run.duel?(game.only?game.title:'Kéo co'):run.exam?.name||game.stages[run.stage].name)}</span>${soundButton(audio)}</header>${view==='home'?home():view==='play'?play():view==='bet'?betView():view==='duel-end'?duelEnd():result()}`);
  const target=focus&&el.querySelector(typeof focus==='string'&&focus[0]==='='?`[data-st="${focus.slice(1)}"]`:focus);
  if(target){target.focus({preventScroll:true});}
  const body=el.querySelector('.st-body');
  if(focus!=='h2')body.scrollTop=keep;
  marks();
 }
 function again(focus){run.bad=null;run.note='';run.tone='';store();draw(focus);}
 function finish(){
  if(game.direct){quiet();const first=run.first.slice();done=()=>game.finish(first);el.close();return;}
  const kind=stageKey();
  view='end';quiet();
  if(!run.exam&&passed(run.steps,run.first))run.isNew=!saved.won.includes(run.stage);
  saved=change(game.id,s=>{
   s.draft=null;s.turns[kind]=(run.turn+1)%100000;
   if(run.exam)s.best[kind]=Math.max(s.best[kind]||0,shields(run.steps,run.first));
   else if(passed(run.steps,run.first)&&!s.won.includes(run.stage))s.won.push(run.stage);
  });
  audio.feedback(run.isNew?'festival':'correct');draw('h2');
 }
 function check(){
  const s=step(),r=judge(s,run.value);
  if(run.exam){
   // An empty answer is probably a slip of the finger. Ask once.
   if(!r.ok&&JSON.stringify(run.value)===JSON.stringify(blank(s))&&!run.sure){run.sure=true;run.note='Em chưa trả lời. Bấm lần nữa để bỏ qua.';run.tone='bad';draw('=check');return;}
   run.first.push(r.ok);move();return;
  }
  run.bad=r.bad;
  if(r.ok){
   run.right=true;run.first.push(!run.tries&&!run.helped);
   run.note=`<strong>${praise[run.at%praise.length]}</strong> ${pretty(s.explain||'')}`;run.tone='ok';
   store();quiet();audio.feedback('correct');draw('=next');return;
  }
  if(JSON.stringify(run.value)!==JSON.stringify(blank(s)))run.tries++;
  run.note=pretty(r.why);run.tone='bad';audio.feedback('wrong');store();draw('footer p');
 }
 function move(){
  quiet();run.at++;
  Object.assign(run,{tries:0,hints:0,helped:false,right:false,bad:null,note:'',tone:'',script:false,model:false,clip:'',micNote:'',sure:false});held=null;
  if(run.at>=run.steps.length){finish();return;}
  run.value=blank(step());store();draw('h2');autoplay();
 }
 const place=(v,i,b,s)=>{if(s.match)for(const k in v)if(v[k]===b)delete v[k];v[i]=b;};
 el.onclick=async e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.act==='chimes'){toggleChimes(audio);b.outerHTML=soundButton(audio);el.querySelector('[data-act=chimes]').focus();return;}
  const k=b.dataset.st;if(!k)return;
  const [act,arg]=[k.replace(/-.*$/,''),k.replace(/^[^-]*-?/,'')],i=+arg,s=view==='play'?step():null,v=run?.value;
  if(run?.duel&&view!=='play'&&act==='again')return;
  switch(act){
   case 'exit':el.close();return;
   case 'home':if(game.only){el.close();return;}if(game.direct){store();el.close();return;}quiet();if(view==='play')store();view='home';draw('h2');return;
   case 'stage':start(arg);return;
   case 'exam':start('e'+arg);return;
   case 'again':start(stageKey());return;
   case 'duel':startDuel();return;
   case 'bet':bet(arg);return;
   case 'next':if(run.duel){quiet();settle();return;}if(run.at+1<run.steps.length)move();else{run.at++;finish();}return;
   case 'check':check();return;
   case 'help':
    run.helped=true;run.tone='tip';run.hints=(run.hints||0)+1;
    if(run.tries>2||run.hints>2){run.value=solution(s);run.note=`Cách làm: ${pretty(s.explain||'')} Xem kỹ rồi bấm Kiểm tra.`;run.bad=null;}
    else run.note=pretty(s.hint||'Đọc lại yêu cầu thật chậm.');
    store();draw('footer p');return;
   case 'listen':speak(s.say);return;
   case 'slow':speak(s.say,true);return;
   case 'script':run.script=true;run.helped=true;store();draw('=listen');return;
   case 'pick':run.value=i;again('='+k);return;
   case 'add':v.push(i);again('=back-'+(v.length-1));return;
   case 'back':v.splice(i,1);again(`.st-tray button`);return;
   case 'hold':
    if(held===null&&v[i]!==undefined&&!s.sentence){delete v[i];again('=hold-'+i);return;}
    held=held===i?null:i;again('='+k);return;
   case 'bin':case 'spot':
    if(s.type==='multi'){v.includes(i)?v.splice(v.indexOf(i),1):v.push(i);again('='+k);return;}
    if(s.type==='colour'){
     if(held===null){run.note='Chọn một màu trước nhé.';run.tone='tip';draw('.st-paints button');return;}
     v[i]===held?delete v[i]:v[i]=held;again('='+k);return;
    }
    if(held===null){
     const old=Object.keys(v).find(x=>v[x]===i);
     if(act==='spot'&&old!==undefined){delete v[old];again('='+k);return;}
     run.note='Chọn một thẻ trước, rồi chạm vào chỗ cần đặt.';run.tone='tip';draw('.st-tray button');return;
    }
    place(v,held,i,s);held=null;
    if(s.sentence){const n=s.items.findIndex((_,j)=>v[j]===undefined);if(n>=0)held=n;}
    again(s.sentence?'='+k:'.st-tray button');return;
   case 'tick':v.includes(i)?v.splice(v.indexOf(i),1):v.push(i);again('='+k);return;
   case 'paint':held=held===arg?null:arg;again('='+k);return;
   case 'up':v[i]=Math.min(s.max,v[i]+(s.step||1));again('='+k);return;
   case 'down':v[i]=Math.max(0,v[i]-(s.step||1));again('='+k);return;
   case 'more':if(v[i]+s.bars[i][1]<=24)v[i]+=s.bars[i][1];again('='+k);return;
   case 'less':if(v[i]>s.bars[i][1])v[i]-=s.bars[i][1];again('='+k);return;
   case 'wind':{const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][i];run.value=[Math.max(-3,Math.min(3,v[0]+dx)),Math.max(-3,Math.min(3,v[1]+dy))];again('='+k);return;}
   case 'model':run.model=true;if(english)say(s.model.map(t=>['',t]),{});draw('=model');return;
   case 'said':run.value=true;if(run.exam){run.first.push(true);move();}else check();return;
   case 'rec':{
    if(mic?.live){mic.live=false;audio.duck?.(false);b.disabled=true;const url=await mic.stop();if(!el.open||view!=='play'||step()!==s)return;run.clip=url;draw('=replay');return;}
    hush();audio.duck?.(true);mic=recorder();const mine=mic;run.micNote='';
    try{await mine.start();}catch{audio.duck?.(false);if(mic===mine)mic=null;run.micNote='Chưa mở được micro. Em cứ nói to cho người lớn nghe nhé.';if(el.open&&view==='play'&&step()===s)draw('=said');return;}
    if(mic!==mine)return;
    mine.live=true;draw('=rec');return;
   }
   case 'replay':new Audio(run.clip).play().catch(()=>{});return;
  }
 };
 el.oninput=e=>{if(e.target.matches('[data-st-input]')){run.value=e.target.value;run.sure=false;store();}};
 el.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input[data-st-input]')){e.preventDefault();check();}};
 el.onclose=()=>{quiet();el.remove();audio.sync();done();};
 el.showModal();if(game.only)startDuel();else if(game.direct)start('0');else draw('h2');
 return el;
}
function answerText(s){
 const v=solution(s);
 switch(s.type){
  case 'choice':return 'Đáp án: '+(s.options[v].text||s.options[v].label);
  case 'input':return 'Đáp án: '+v;
  case 'order':return 'Thứ tự: '+v.map(i=>s.items[i].text).join(s.words?' ':' → ');
  case 'sort':return s.items.filter(x=>x.bin!==undefined).map(x=>x.text+' → '+(s.bins[x.bin].label||s.bins[x.bin].text)).join('. ');
  case 'colour':return Object.entries(v).map(([i,c])=>s.scene.spots[i].label+': '+c).join('. ');
  case 'multi':return s.items?v.map(i=>s.items[i].text).join(', '):v.map(i=>s.scene.spots[i].label).join(', ');
 }
 return '';
}
