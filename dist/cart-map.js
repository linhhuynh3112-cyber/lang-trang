import {emoji,pictureImage} from './pictures.js';
import {starter} from './world.js';
import {mamPose,mamEnd,mamKey} from './mam-story.js';
import {carrier} from './village-work.js';

export function cartResident(scene,time){
 const trip=scene.v.cartTrip;
 if(scene.guestView||scene.placement)return null;
 const key=mamKey(scene.v);
 const storyActive=scene.mamScene?.key===key;
 const replying=!!(storyActive&&time<scene.mamScene.replyUntil);
 if(trip&&trip.stage!=='intro'&&!trip.promise&&!(replying&&trip.stage==='load'))return null;
 const route=scene.cartWalk;
 if(!route?.length)return null;
 const repair=trip?.promise;
 const known=repair!=='table'&&scene.v.planet==='earth'&&scene.mamWalker;
 const id=known?.id??-810;
 if(known&&!repair){
  if(!storyActive){
   let seen=false;
   try {seen=sessionStorage.getItem('lang-mam-scene:'+key)==='yes';
    sessionStorage.setItem('lang-mam-scene:'+key,'yes');
   }catch{}
   scene.mamScene={key,start:seen?time-mamEnd*1000:time};
  }
  const story=scene.mamScene;
  story.now=time;
  if(scene.reduce||story.answered)story.start=time-mamEnd*1000;
  const p=carrier(route,route.length>1?(route.length-2+.23)/(route.length-1):0,id);
  if(route.length>1){p.x-=.48;p.y+=.31;}
  p.dx=.73;p.dy=.68; // Face down the path and toward the default viewpoint.
  return {...p,crew:false,role:'farmer',walking:false,working:false,cartIcon:'🥕',
   mam:mamPose((time-scene.mamScene.start)/1000,{reduce:scene.reduce,reply:replying})};
 }
 const still=scene.reduce||repair||route.length===1;
 // Walk the last approach to the garden and turn at each end.
 const seconds=time/1000,leg=seconds%8/4,returning=leg>=1;
 const fraction=repair==='table'?0:still?1:(route.length-2+(returning?2-leg:leg))/(route.length-1);
 const p=carrier(route,fraction,id);
 if(returning&&!still){p.dx*=-1;p.dy*=-1;}
 return {...p,crew:false,role:repair==='table'?'trader':'farmer',walking:!still,working:!!repair,
  cartIcon:repair==='basket'?'🧺':repair==='table'?'🪵':'🥕',mam:known&&repair==='basket'?mamPose(mamEnd,{repair:true}):null};
}

export function cartLabel(c,x,y,text){
  c.save();c.font='bold 15px system-ui';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#fff3ce';c.beginPath();c.roundRect(x-14,y-14,28,28,7);c.fill();c.fillStyle='#674728';const img=pictureImage(text);if(img)c.drawImage(img,x-12,y-12,24,24);else if(!emoji.test(text))c.fillText(text,x,y);emoji.lastIndex=0;c.restore();
}

// These landmarks follow the original garden, school, house and plaza through zoom/pan.
export function paintCartLandmarks(scene,c){
 if(scene.guestView||scene.placement)return;
 const home=starter(scene.v,'house')||{x:-2,y:-2},school=starter(scene.v,'school')||{x:0,y:-1},garden=starter(scene.v,'garden')||{x:-1,y:-2};
 const t=scene.v.cartTrip,u=scene.unit(),at=(x,y)=>scene.worldToScreen(x,y);
 if(t?.card||scene.returnedMail){const [hx,hy]=at(home.x+.2,home.y+.25);cartLabel(c,hx,hy-10,'✉');}
 if(!t?.delivered||t.promise)return;
 if(!scene.world){
  const [x,y]=at(-.7,.28);
  c.save();c.translate(x,y);
  if(t.keepsakes.includes('table')){c.fillStyle='#82583c';c.fillRect(-u*.17,-u*.10,u*.03,u*.13);c.fillRect(u*.14,-u*.10,u*.03,u*.13);c.fillRect(-u*.21,-u*.16,u*.42,u*.07);}
  c.fillStyle='#db9653';c.beginPath();c.ellipse(0,-u*.16,u*.11,u*.055,0,0,Math.PI*2);c.fill();c.restore();
 }
 if(t.sign===1){const [sx,sy]=at(school.x-.33,school.y+.15);cartLabel(c,sx,sy-8,'↱');}
 if(t.done.includes('shelf')){const [sx,sy]=at(school.x+.27,school.y+.22);cartLabel(c,sx,sy-8,'📚');}

 if(t.keepsakes.includes('basket')){const [gx,gy]=at(garden.x,garden.y+.2);cartLabel(c,gx,gy,'🧺');}
}
