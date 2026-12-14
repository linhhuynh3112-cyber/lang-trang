import {cartResident} from './cart-map.js';
import {mamKey} from './mam-story.js';

// A temporary map view. Neither the village nor the active trip owns this state.
export function beginFocus(s,actor,opener,now){
 if(s.mamFocus)return;
 const {cx,cy,zoom,yaw,visit,residentId,selected}=s;
 const saved={cx,cy,zoom,yaw,visit,residentId,selected};
 const target={cx:actor.x+.15,cy:actor.y+.15,zoom:Math.min(2.7,s.height/145)};
 s.mamFocus={key:mamKey(s.v),saved,target,opener,start:now};
 Object.assign(s,{visit:null,residentId:null,selected:null,hover:null,yaw:0});
 advanceFocus(s,now);
}
export function advanceFocus(s,now){
 const f=s.mamFocus;
 if(!f||f.start===null)return;
 const t=s.reduce?1:Math.min(1,Math.max(0,(now-f.start)/320));
 const mix=t*t*(3-2*t);
 for(const k of ['cx','cy','zoom'])s[k]=t===1?f.target[k]:f.saved[k]+(f.target[k]-f.saved[k])*mix;
 if(t===1)f.start=null;
}
export function releaseCamera(s){
 if(s.mamFocus)s.mamFocus.start=null;
}
export function restoreFocus(s,discard=false){
 const f=s.mamFocus;
 if(!f)return;
 s.mamFocus=null;
 if(discard||f.key!==mamKey(s.v))return;
 Object.assign(s,f.saved,{yaw:s.world?f.saved.yaw:0,hover:null});
 return f.opener;
}
export function focusMam(s,opener){
 const actor=cartResident(s,(s.clock||0)*1000);
 if(!actor?.mam||s.watch)return false;
 beginFocus(s,actor,opener,performance.now());
 const game=s.canvas.closest('.game');
 game.classList.add('with-mam');
 game.querySelector('[data-act=mam-start]').focus({preventScroll:true});
 return true;
}
export function leaveMam(s,discard=false){
 if(!s?.mamFocus)return;
 const game=s.canvas.closest('.game');
 const opener=restoreFocus(s,discard);
 game.classList.remove('with-mam');
 game.querySelector('#mam-tip').hidden=true;
 game.querySelector('[data-act=mam-help]').setAttribute('aria-expanded','false');
 if(!game.querySelector('dialog').open){
  const el=opener?.isConnected?opener:s.canvas;
  el.focus({preventScroll:true});
 }
}
