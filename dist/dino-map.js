// The canvas layer over the map: a still picture where there is no 3D view,
// and a small call for attention when the three-horn has something to do.
import {dinoSpot,dinoSize} from './dino-mesh.js';
import {dinoArt} from './dino-art.js';
export function paintDino(s,c,ms){
 s.dinoBadge=s.dinoAt=null;
 if(!s.dino||s.guestView||s.march?.show||s.mamFocus)return;
 const p=dinoSpot(s,s.reduce?0:ms*.001);if(!p)return;
 const [x,y]=s.project(p.x,p.y,p.h),u=s.unit();
 if(x< -u||y< -u||x>s.width+u||y>s.height+u)return;
 const tall=u*(p.stage==='egg'?.55:.62*dinoSize[p.stage]);
 if(!s.world){
  const art=dinoArt(p.stage,{plough:p.plough}),size=u*{egg:.95,baby:.75,young:1.15,adult:1.8}[p.stage];
  c.drawImage(art,x-size/2,y-size*.80,size,size);
 }
 s.dinoAt=[x,y-tall*.4];
 if(!s.dinoCalls){return;}
 const by=y-tall-u*.16-13+(s.reduce?0:2.5*Math.sin(ms*.004));
 s.dinoBadge=[x,by];
 c.save();c.fillStyle='#fff3cf';c.strokeStyle='#2b211c';c.lineWidth=2.5;
 c.beginPath();c.arc(x,by,14,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(x-5,by+12);c.lineTo(x,by+20);c.lineTo(x+5,by+12);c.fill();c.stroke();
 c.fillStyle='#c33d27';c.beginPath();c.moveTo(x,by+7);c.bezierCurveTo(x-13,by-2,x-6,by-10,x,by-3.5);c.bezierCurveTo(x+6,by-10,x+13,by-2,x,by+7);c.fill();c.restore();
}
