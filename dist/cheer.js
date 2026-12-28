// Bé Tễu listens to every sound of right and wrong in the game. He counts answers in a
// row, throws the paper, and pops out of the water to say something about it.
import {teuList} from './teu-lines.js';
import {actor,mouthFor} from './cast-art.js';
import {spoken} from './voice-lines.js';
import {preferences} from './preferences.js';
import {burst,cannons,petals,pop,seal,knock} from './juice.js';

const key='lang-teu';
export const teuOn=()=>preferences.getItem(key)!=='off';
export const setTeu=on=>preferences.setItem(key,on?'on':'off');
const words=Object.fromEntries(teuList.map(l=>[l.id,l.text]));
const pools=Object.groupBy?Object.groupBy(teuList,l=>l.kind):teuList.reduce((a,l)=>((a[l.kind]??=[]).push(l),a),{});
// A bag of lines per occasion. Nothing comes back until the bag is empty.
const bags={};
export function draw(kind,random=Math.random){
 const all=pools[kind];if(!all)return null;
 let bag=bags[kind];
 if(!bag?.length){const old=bag?.last;bag=bags[kind]=all.slice();for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}if(bag.length>1&&bag.at(-1)===old)bag.reverse();}
 const one=bag.pop();bag.last=one;return one;
}
// Three, five and ten in a row have their own line, then every ten after that.
export const chainLine=n=>n===3?'teu-chuoi-0':n===5?'teu-chuoi-1':n===10||n>10&&n%10===0?'teu-chuoi-2':null;
export const chainNote=n=>'noi'+Math.max(1,Math.min(5,n));
const slips=['oops','truot','vit'];

export function cheerleader(audio){
 const plain=audio.feedback;
 let chain=0,slip=0,at={x:0,y:0,t:-1e9},shown=null,turn=0,spokeAt=-1e9;
 addEventListener('pointerdown',e=>{at={x:e.clientX,y:e.clientY,t:performance.now()};},{capture:true,passive:true});
 const spot=()=>{
  if(performance.now()-at.t<2500)return at;
  const r=document.activeElement?.getBoundingClientRect?.();return r?.width&&r.width<innerWidth*.95?{x:r.left+r.width/2,y:r.top+r.height/2}:{x:innerWidth/2,y:innerHeight*.45};
 };
 // The mouth follows the recording. Without sound the line is still there to read.
 function speak(puppet,id){
  const mine=++turn,said=audio.talking?null:audio.tell?.(id),shape=spoken[id]?.[1]||'';let seen=false,last=-1;const born=performance.now();
  if(!puppet)return;
  const tick=()=>{
   if(mine!==turn||!puppet.isConnected){puppet.dataset.mouth=0;return;}
   const on=!!said?.playing(),t=(on?said.at():0)*16;seen||=on;
   const m=on?mouthFor(Number(shape[Math.floor(t)]||0),Math.floor(t/2)):!seen&&performance.now()-born<900&&!said?.waiting?.()?[1,2,0,1,3][Math.floor((performance.now()-born)/110)%5]:0;
   if(m!==last){last=m;puppet.dataset.mouth=m;}
   if(on||said?.waiting?.()||performance.now()-born<950)requestAnimationFrame(tick);else puppet.dataset.mouth=0;
  };tick();
 }
 const hide=()=>{if(!shown)return;const s=shown;shown=null;clearTimeout(s.timer);s.el.classList.add('down');setTimeout(()=>s.el.remove(),260);};
 // The game's own note says what to fix, so he stands on top of it, never in front.
 function stand(el){
  const room=[...document.querySelectorAll('dialog[open]')].at(-1);if(!room)return;if(room.classList.contains('panel')){el.style.bottom='4px';return;}
  const h=el.offsetHeight,note=[...room.querySelectorAll('[role=status],.feedback,footer p,.st-note')].filter(n=>n.textContent.trim()).map(n=>n.getBoundingClientRect()).filter(r=>r.width&&r.top<innerHeight&&r.bottom>innerHeight*.4).sort((a,b)=>a.top-b.top)[0];
  if(note&&note.top-h>40)el.style.bottom=innerHeight-note.top+2+'px';
 }
 // He stands over whatever is open, and never takes a tap from it.
 function say(id,{mood='vui',long=0,voice=true}={}){
  // In a race every eye is on the boats, so he stays below.
  if(!teuOn()||!id||document.querySelector('dialog.race[open]'))return;
  hide();
  const el=document.createElement('div');el.className='teu-pop';el.setAttribute('aria-hidden','true');
  el.innerHTML='<div class="teu-body">'+actor('teu')+'</div><p></p>';el.lastChild.textContent=words[id];
  if('popover' in el)el.popover='manual';document.body.append(el);try{el.showPopover?.();}catch{/* Drawn in the page instead. */}
  requestAnimationFrame(()=>stand(el));
  const puppet=el.querySelector('.actor');puppet.dataset.mood=mood;
  shown={el,timer:setTimeout(hide,1900+words[id].length*38+long)};
  if(voice){spokeAt=performance.now();speak(puppet,id);}
 }
 const pick=kind=>draw(kind)?.id;
 function right(x,y){
  plain(chainNote(chain));burst(x,y,chain>2?'lien':'dung',12+Math.min(16,chain*3),300+Math.min(6,chain)*26);
  if(chain>1)pop(x,y-34,'Liền '+chain,chain>2?'hot':'');
  if(chain===10)cannons('lien',50);
 }
 function miss(){chain=0;slip=(slip+1)%slips.length;plain(slips[slip]);}
 const inGame=()=>[...document.querySelectorAll('dialog[open]')].some(d=>!d.classList.contains('panel')&&!d.matches('.moment,.tale'));
 // Games call the same five sounds they always did.
 function feedback(kind,pan=0){
  const p=spot(),game=inGame();
  if(kind==='correct'||kind==='cheer'||kind==='good'&&game){
   chain++;right(p.x,p.y);
   const line=chainLine(chain)||(performance.now()-spokeAt>6500?pick('dung'):null);if(line)say(line);else hide();return;
  }
  if(kind==='wrong'||kind==='oops'){
   miss();knock(document.querySelector('dialog[open]:not(.panel)')||null,true);
   if(performance.now()-spokeAt>3500)say(pick('sai'),{mood:'ngac'});return;
  }
  plain(kind,pan);
  if(kind==='festival'){
   if(game){chain++;cannons('hoi',56);setTimeout(()=>{if(inGame())say(pick(chain>1?'dung':'viec'));},750);}
   else petals('hoi',30);
  }else if(kind==='good')burst(p.x,p.y,'xu',9,210);
  else if(kind==='build')burst(p.x,p.y,'xay',16,280);
 }
 audio.feedback=feedback;
 return {
  say:(kind,options)=>say(words[kind]?kind:pick(kind),options),hide,pick,
  get chain(){return chain;},
  // The answer card in the lesson already has him on it, so nothing pops up.
  answer(correct,retried){
   if(correct){chain++;return {id:chainLine(chain)||pick(retried?'lai':'dung')};}
   chain=0;return {id:pick('sai')};
  },
  lesson(correct,card,id){
   hide();const r=card?.querySelector('.reaction-stage')?.getBoundingClientRect();
   if(correct)right(r?.width?r.left+r.width/2:innerWidth/2,r?.width?r.top+r.height/2:innerHeight/2);else{miss();knock(card,true);}
   if(teuOn()){spokeAt=performance.now();speak(card?.querySelector('.actor[data-who=teu]'),id);}
  },
  done(text){plain('dau');seal(text);setTimeout(()=>say(pick('viec')),900);}
 };
}
export const lineText=id=>words[id];
