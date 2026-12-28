// What a finger expects from a game: every panel comes from the button that
// opened it and goes back there, every tap answers, and the page itself stays put.
import {preferences} from './preferences.js';

const calm=()=>document.documentElement.classList.contains('low-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOut='cubic-bezier(.2,.85,.3,1)',easeIn='cubic-bezier(.5,0,.8,.4)';
let from=null;
const sheets=new WeakMap();
const centre=r=>({x:r.left+r.width/2,y:r.top+r.height/2});
// The last thing touched, or the focused control for a keyboard.
function origin(){
 if(from&&performance.now()-from.at<1500)return {x:from.x,y:from.y};
 const el=document.activeElement;
 return el&&el!==document.body?centre(el.getBoundingClientRect()):{x:innerWidth/2,y:innerHeight};
}
const whole=r=>r.width>innerWidth*.98&&r.height>innerHeight*.98;
function arrive(el,at){
 const r=el.getBoundingClientRect();
 if(!r.width||!el.animate)return;
 if(whole(r)){
  // Full-screen games open like a paper lantern lighting up under the finger.
  const far=Math.hypot(Math.max(at.x,innerWidth-at.x),Math.max(at.y,innerHeight-at.y));
  el.animate([{clipPath:`circle(12px at ${at.x}px ${at.y}px)`},{clipPath:`circle(${far}px at ${at.x}px ${at.y}px)`}],{duration:280,easing:easeOut});
 }else el.animate([{transform:'translateY(38px) scale(.965)',opacity:0},{opacity:1,offset:.55},{transform:'none',opacity:1}],{duration:220,easing:easeOut});
}
// A dialog closes at once, so nothing waits for the picture. What the child sees
// leaving is a still copy that cannot be touched, read aloud or found by the game.
function leave(el,at){
 const r=el.getBoundingClientRect();
 if(!r.width||!el.animate||el.getElementsByTagName('*').length>1800)return;
 const copy=el.cloneNode(true),ghost=document.createElement('div'),style=getComputedStyle(el);
 const real=el.querySelectorAll('canvas');
 copy.querySelectorAll('canvas').forEach((c,i)=>{try{c.getContext('2d')?.drawImage(real[i],0,0);}catch{/* An empty picture is fine for a moment. */}});
 for(const n of [copy,...copy.querySelectorAll('*')])for(const a of [...n.attributes])if(a.name==='id'||a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='role'||a.name==='name')n.removeAttribute(a.name);
 ghost.className=el.className+' leaving';ghost.setAttribute('open','');ghost.inert=true;ghost.setAttribute('aria-hidden','true');
 ghost.style.cssText=`position:fixed;inset:auto;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;max-width:none;max-height:none;margin:0;z-index:2147483000;pointer-events:none;overflow:hidden;display:${style.display};padding:${style.padding};border:${style.borderWidth} ${style.borderStyle} ${style.borderColor}`;
 ghost.append(...copy.childNodes);el.after(ghost);
 // Scrolled lists must not jump back to the top on their way out.
 const lists=[...el.querySelectorAll('*')].map((n,i)=>[i,n.scrollTop]).filter(x=>x[1]),twins=ghost.querySelectorAll('*');
 for(const [i,top] of lists)if(twins[i])twins[i].scrollTop=top;
 if(ghost.showPopover){ghost.popover='manual';try{ghost.showPopover();}catch{/* Older browsers draw it in the page. */}}
 const mid=centre(r),end=whole(r)?[{clipPath:`circle(150% at ${at.x}px ${at.y}px)`},{clipPath:`circle(0px at ${at.x}px ${at.y}px)`}]:
  [{transform:'none',opacity:1},{transform:`translate(${(at.x-mid.x)*.55}px,${(at.y-mid.y)*.55}px) scale(.35)`,opacity:0}];
 ghost.animate(end,{duration:whole(r)?200:170,easing:easeIn,fill:'forwards'}).finished.catch(()=>{}).then(()=>ghost.remove());
}
export function liveDialogs(){
 const proto=globalThis.HTMLDialogElement?.prototype;
 if(!proto||proto.showModal.lively)return;
 const {showModal,close}=proto;
 proto.showModal=function(){
  const fresh=!this.open,at=origin();
  showModal.call(this);
  if(!fresh)return;
  if(!sheets.has(this))this.addEventListener('cancel',e=>{if(!e.defaultPrevented&&!calm())leave(this,sheets.get(this));});
  sheets.set(this,at);
  if(!calm())arrive(this,at);
 };
 proto.showModal.lively=true;
 proto.close=function(value){
  if(this.open&&this.isConnected&&!calm())leave(this,sheets.get(this)||origin());
  if(value===undefined)close.call(this);else close.call(this,value);
 };
}
// A new screen settles in instead of being swapped.
export function settle(el){
 if(el?.animate&&!calm())el.animate([{opacity:0,transform:'scale(1.035)'},{opacity:1,transform:'none'}],{duration:260,easing:easeOut});
}

export const canBuzz=()=>typeof navigator!=='undefined'&&typeof navigator.vibrate==='function';
export const buzzes=()=>preferences.getItem('lang-rung')!=='off';
export function setBuzz(on){preferences.setItem('lang-rung',on?'on':'off');if(on)buzz('festival');}
const patterns={tap:7,oops:[18,40,18],good:[12,45,16],festival:[18,50,18,50,34]};
export function buzz(kind){
 if(!canBuzz()||!buzzes())return;
 try{navigator.vibrate(patterns[kind]??patterns.good);}catch{/* Not every phone may. */}
}
const controls='button,summary,select,label:has(input),[role=button],[role=tab]';
export function liveTaps(audio){
 document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button)return;
  from={x:e.clientX,y:e.clientY,at:performance.now()};
  const b=e.target.closest?.(controls);
  if(!b||b.disabled||b.getAttribute('aria-disabled')==='true')return;
  buzz('tap');audio.feedback('tap');
 },{capture:true,passive:true});
 // A long press on a picture or button is part of play, not a request to save it.
 document.addEventListener('contextmenu',e=>{if(!e.target.closest?.('input,textarea,a,.family-report'))e.preventDefault();});
 document.addEventListener('dragstart',e=>{if(e.target.matches?.('img,a'))e.preventDefault();});
}
