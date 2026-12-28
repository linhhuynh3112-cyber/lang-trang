// Everything that flies when something good happens. One canvas lies over the game and
// every open panel. It runs only while something is in the air, and never takes a tap.
const calm=()=>document.documentElement.classList.contains('low-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const K='#2b211c';
const cap=170;
const star=(c,n,r,k)=>{c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r*k:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q);}c.closePath();};
const flower=(c,fill,heart)=>{c.fillStyle=fill;c.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*.4;c.moveTo(0,0);c.arc(Math.cos(a)*7,Math.sin(a)*7,6.2,0,7);}c.fill();c.stroke();c.fillStyle=heart;c.beginPath();c.arc(0,0,3.6,0,7);c.fill();};
// The scraps are things from home: peach and apricot blossom, bamboo leaves, red
// firecracker paper, old coins with a square hole and the star of the bronze drum.
const drawings={
 dao:c=>flower(c,'#ee8f8a','#f2b632'),mai:c=>flower(c,'#f8cf4a','#c33d27'),
 tre:c=>{c.fillStyle='#6d9a45';c.beginPath();c.moveTo(-15,0);c.quadraticCurveTo(0,-9,16,0);c.quadraticCurveTo(0,7,-15,0);c.fill();c.stroke();},
 phao:c=>{c.fillStyle='#c33d27';c.fillRect(-7,-4.5,14,9);c.strokeRect(-7,-4.5,14,9);},
 giay:c=>{c.fillStyle='#f2b632';c.fillRect(-5,-7,10,14);c.strokeRect(-5,-7,10,14);},
 cham:c=>{c.fillStyle='#1f7a8c';c.fillRect(-5,-7,10,14);c.strokeRect(-5,-7,10,14);},
 xu:c=>{c.fillStyle='#f2b632';c.beginPath();c.arc(0,0,11,0,7);c.fill();c.stroke();c.fillStyle='#8a5a1e';c.fillRect(-3.6,-3.6,7.2,7.2);c.strokeRect(-3.6,-3.6,7.2,7.2);},
 sao:c=>{c.fillStyle='#ffe07a';star(c,6,13,.42);c.fill();c.stroke();},
 lua:c=>{c.fillStyle='#ff8a3a';c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(12,0,6,10);c.quadraticCurveTo(0,14,-6,10);c.quadraticCurveTo(-11,1,0,-14);c.fill();c.stroke();c.fillStyle='#ffe07a';c.beginPath();c.arc(0,6,4,0,7);c.fill();}
};
export const mixes={dung:['dao','mai','tre'],lien:['lua','sao','mai'],viec:['phao','giay','xu'],hoi:['phao','giay','cham','dao','mai'],cap:['sao','xu','mai'],xay:['giay','phao','tre'],xu:['xu'],sai:['tre']};
const sprites={};
function sprite(name){
 if(!sprites[name]){const c=sprites[name]=document.createElement('canvas');c.width=c.height=72;const x=c.getContext('2d');x.translate(36,36);x.scale(2,2);x.lineWidth=1.5;x.lineJoin='round';x.strokeStyle=K;drawings[name](x);}
 return sprites[name];
}
let el,ctx,bits=[],rings=[],frame=0,last=0,scale=1;
// Panels opened later sit higher, so the canvas is lifted again for every burst.
function lift(){
 if(!el){el=document.createElement('canvas');el.className='juice';el.setAttribute('aria-hidden','true');if('popover' in el)el.popover='manual';ctx=el.getContext('2d');}
 if(!el.isConnected)document.body.append(el);
 if(el.showPopover){try{if(el.matches(':popover-open'))el.hidePopover();el.showPopover();}catch{/* Drawn in the page instead. */}}
 const k=Math.min(1.5,devicePixelRatio||1),w=Math.round(innerWidth*k),h=Math.round(innerHeight*k);scale=k;
 if(el.width!==w||el.height!==h){el.width=w;el.height=h;}
 if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}
}
function tick(now){
 const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,el.width,el.height);
 rings=rings.filter(r=>(r.t+=dt)<r.life);
 for(const r of rings){const p=r.t/r.life,q=1-(1-p)**3;ctx.setTransform(scale,0,0,scale,r.x*scale,r.y*scale);ctx.globalAlpha=(1-p)*.9;ctx.strokeStyle=r.c;ctx.lineWidth=(1-p)*r.w+1;ctx.beginPath();ctx.arc(0,0,r.r*q,0,7);ctx.stroke();
  if(r.rays){ctx.lineWidth=(1-p)*5+1;ctx.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7;ctx.moveTo(Math.cos(a)*r.r*q*.72,Math.sin(a)*r.r*q*.72);ctx.lineTo(Math.cos(a)*r.r*q*1.12,Math.sin(a)*r.r*q*1.12);}ctx.stroke();}}
 bits=bits.filter(b=>(b.t+=dt)<b.life&&b.y<innerHeight+40);
 for(const b of bits){
  if(b.t<0)continue;
  b.vy+=b.g*dt;const drag=Math.exp(-b.drag*dt);b.vx*=drag;b.vy*=drag;b.x+=(b.vx+Math.sin(b.t*5+b.p)*b.sway)*dt;b.y+=b.vy*dt;b.a+=b.va*dt;
  const s=b.s*scale*Math.min(1,b.t*9)/2,c=Math.cos(b.a),n=Math.sin(b.a),flip=b.flip?Math.cos(b.t*7+b.p):1;
  ctx.globalAlpha=Math.min(1,(b.life-b.t)*2.6);ctx.setTransform(c*s*flip,n*s*flip,-n*s,c*s,b.x*scale,b.y*scale);ctx.drawImage(sprite(b.k),-36,-36);
 }
 if(bits.length||rings.length)frame=requestAnimationFrame(tick);
 else{frame=0;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,el.width,el.height);try{el.hidePopover?.();}catch{/* Already down. */}el.remove();}
}
const rnd=(a,b)=>a+Math.random()*(b-a);
const add=(k,x,y,vx,vy,o={})=>{if(bits.length<cap)bits.push({k,x,y,vx,vy,t:-(o.wait||0),life:rnd(1.1,1.9)+(o.long||0),g:o.g??620,drag:o.drag??1.3,a:rnd(0,6),va:rnd(-6,6),s:rnd(.55,1)*(o.s||1),p:rnd(0,6),sway:rnd(10,42),flip:!['dao','mai','sao','lua'].includes(k)});};
// Out from one spot, as when an answer lands.
export function burst(x,y,mix='dung',n=18,power=330){
 if(calm())return;
 const kinds=mixes[mix]||mixes.dung;for(let i=0;i<n;i++){const a=rnd(-Math.PI*.95,-Math.PI*.05),v=rnd(.35,1)*power;add(kinds[i%kinds.length],x,y,Math.cos(a)*v,Math.sin(a)*v);}
 rings.push({x,y,r:power*.26,w:9,c:mix==='sai'?'#d9b36b':'#ffd45e',t:0,life:.5,rays:mix!=='sai'&&mix!=='xu'});lift();
}
// Two paper cannons from the lower corners, for something the whole village sees.
export function cannons(mix='hoi',n=64){
 if(calm())return;
 const kinds=mixes[mix]||mixes.hoi,h=innerHeight,w=innerWidth,v=Math.sqrt(h)*34;
 for(let i=0;i<n;i++){const left=i%2===0,a=left?rnd(-1.45,-.95):rnd(-Math.PI+.95,-Math.PI+1.45),p=rnd(.5,1.05)*v;add(kinds[i%kinds.length],left?-10:w+10,h*.86,Math.cos(a)*p,Math.sin(a)*p,{wait:(i>>1)*.012,long:1.3,g:760,drag:1.05});}
 lift();
}
// Petals drifting down, quieter than the cannons.
export function petals(mix='dung',n=26){
 if(calm())return;
 const kinds=mixes[mix]||mixes.dung;for(let i=0;i<n;i++)add(kinds[i%kinds.length],rnd(0,innerWidth),-20,rnd(-20,20),rnd(20,70),{wait:rnd(0,1.2),long:2.6,g:60,drag:.5});
 lift();
}
export function ring(x,y,r=120,c='#ffd45e'){if(calm())return;rings.push({x,y,r,w:12,c,t:0,life:.6,rays:true});lift();}
// Words that jump up from a spot: +12, Liền 3, Cấp 4.
export function pop(x,y,text,cls=''){
 const s=document.createElement('b');s.className='pop-word '+cls;s.textContent=text;s.setAttribute('aria-hidden','true');
 if('popover' in s)s.popover='manual';document.body.append(s);try{s.showPopover?.();}catch{/* Drawn in the page instead. */}
 const w=s.offsetWidth;s.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+'px';s.style.top=Math.max(8,y-46)+'px';
 const gone=()=>s.remove();
 if(calm()||!s.animate)return void setTimeout(gone,1100);
 s.animate([{transform:'translateY(16px) scale(.3)',opacity:0},{transform:'translateY(-6px) scale(1.25)',opacity:1,offset:.22},{transform:'translateY(-10px) scale(1)',opacity:1,offset:.72},{transform:'translateY(-44px) scale(.9)',opacity:0}],{duration:1250,easing:'ease-out',fill:'forwards'}).finished.catch(()=>{}).then(gone);
}
// A red seal comes down on finished work, the way a village headman signs a paper.
export function seal(text='XONG VIỆC'){
 document.querySelector('.red-seal')?.remove();
 const s=document.createElement('div');s.className='red-seal';s.setAttribute('aria-hidden','true');
 const words=text.split(' '),half=Math.ceil(words.length/2),lines=words.length>1?[words.slice(0,half).join(' '),words.slice(half).join(' ')]:words;
 s.innerHTML='<div>'+lines.map(l=>'<span></span>').join('')+'</div>';s.querySelectorAll('span').forEach((n,i)=>n.textContent=lines[i]);
 if('popover' in s)s.popover='manual';document.body.append(s);try{s.showPopover?.();}catch{/* Drawn in the page instead. */}
 const box=s.firstChild,gone=()=>s.remove();
 if(calm()||!box.animate)return void setTimeout(gone,1300);
 box.animate([{transform:'rotate(-24deg) scale(3.1)',opacity:0},{transform:'rotate(-11deg) scale(.93)',opacity:1,offset:.13},{transform:'rotate(-11deg) scale(1)',opacity:1,offset:.2},{transform:'rotate(-11deg) scale(1)',opacity:1,offset:.78},{transform:'rotate(-7deg) scale(1.12)',opacity:0}],{duration:1750,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{}).then(gone);
 setTimeout(()=>burst(innerWidth/2,innerHeight*.42,'viec',26,420),230);
}
// A light knock of the whole picture. Never used on a calm screen.
export function knock(el,soft=false){if(!el?.animate||calm())return;const d=soft?3:7;el.animate([0,-d,d,-d*.6,d*.4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:soft?240:320,easing:'ease-out'});}
