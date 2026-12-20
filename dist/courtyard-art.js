import {actor,prop} from './mural-art.js';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const gold='#ffd976',ink='#391f42';
const path=(d,c,stroke=ink,w=3)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const group=(x,y,k,t)=>`<g transform="translate(${x} ${y}) scale(${k})">${t}</g>`;
function lamp(){
 return '<circle r="45" fill="url(#rs-glow)"/><rect x="-6" y="-19" width="12" height="49" fill="#e77432"/><ellipse rx="18" ry="16" fill="#ff533d" stroke="#772942" stroke-width="2"/><ellipse rx="9" ry="15" fill="#ffaf32"/><ellipse rx="4" ry="14" fill="#fff585"/>';
}
function yard(done){
 const tiles=many(14,i=>path('M'+(i*21-137)+' 0l-7 19','none','#299390',5));
 return `<defs><linearGradient id="rs-sky" x2="0" y2="1"><stop stop-color="#121839"/><stop offset="1" stop-color="${done?'#fb8162':'#498eab'}"/></linearGradient>
 <radialGradient id="rs-glow"><stop stop-color="#fffdae"/><stop offset="1" stop-color="#ffb426" stop-opacity="0"/></radialGradient></defs>
 <path fill="url(#rs-sky)" d="M-350-600H790V206H-350Z"/>
 <circle cx="80" cy="46" r="29" fill="#ffe6a3"/>
 <path d="M-250 126Q70 6 181 156Q344 27 388 93T720 70V210H-250Z" fill="#166573"/>
 ${many(9,i=>group(i*108-210,121+i%3*8,1,'<circle r="51" fill="#0c4654"/><circle cy="28" cx="33" r="49" fill="#123750"/>'))}
 ${group(220,94,1,
 path('M-124 12H124V87H-124Z','#9c3b42')+
 many(5,i=>group(i*46-92,20,1,path('M-16 0H16V57H-16Z','#552345')+path('M-12 6H12V27H-12Z',done?'#ffdd72':'#ce6756')+path('M-9 5V28M0 5V28M9 5V28','none','#7d3334')))+
 path('M-90 0Q-50-35-59-52Q0-45 59-52Q50-35 90 0Z','#115265',gold)+
 path('M-169-22Q-154 0-95-19H95Q154 0 169-22L145 20H-145Z','#103554')+tiles+
 path('M-164-17Q-154 5-95-15H95Q154 5 164-17M-146 20H146','none',gold,5)+
 path('M-24-14H24V17H-24Z','#b83f37',gold)+'<circle r="9" fill="#ffe585"/>')}
 ${path('M-300 177H780V860H-300Z',done?'#bf5954':'#355778')}
 ${many(12,j=>path('M-350 '+(182+j*j*3)+'H790','none','#ffffff22',2))}
 ${many(11,i=>path('M220 170L'+(i*170-630)+' 620','none','#ffffff22',2))}
 ${path('M-40 0Q220 75 480 0','none',ink)}
 ${many(7,i=>group(28+i*64,29+20*Math.sin(i*Math.PI/6),.81,lamp()))}`;
}
function object(i,fixed){
 switch(i){
 case 0:return path('M-35-7L-42 16M35-7L42 16','none',ink,8)+group(0,-48,1,prop(0))+
  (fixed?path('M-54 13V-104H54V13','none',gold,6)+path('M-72-85L-47-116H47L72-85Z','#e84841',gold)+
   many(6,k=>group(k*24-60,-85,1,path('M-12 0Q0 23 12 0',k%2?gold:'#ff7848'))):
   '<g class="rs-drip">'+many(4,k=>group(k*20-30,-88+k%2*12,1,path('M0-12Q12 6 0 6T0-12','#85f7ff','#c5ffff',2)))+'</g>');
 case 1:return path('M-45 8V-115L47-126','none','#efad55',8)+
  (fixed?path('M4-126Q13-150 20-121Q40-140 37-120L17-113Z',gold)+path('M17-121V-80','none',gold,5)+group(17,-62,1.65,lamp()):
   '<g transform="translate(18 -122)"><g class="rs-slip">'+path('M0 0Q-26 19-6 64','none',gold)+group(-6,85,1.35,lamp())+'</g></g>');
 case 2:return path('M-60 5L-12-82H12L61 5Z',fixed?'#ffcc79':'#161638')+
  many(4,k=>path('M-'+(18+k*10)+' '+(-64+k*21)+'h'+(36+k*20),'none',fixed?'#eb8653':'#433457'))+
  (fixed?group(-43,-40,1.3,'<circle r="75" fill="url(#rs-glow)"/>'+lamp()):'');
 default:return path('M-76-24Q-61-62 13-52Q97-58 73-12Q94 18 2 9Q-76 17-76-24','#198abe','#7cf7ff')+
  many(4,k=>path('M'+(k*29-59)+' '+(-29+k%2*18)+'q8 5 16 0','none','#fff'))+
  (fixed?many(5,k=>group(0,-64+k*17,1,path('M-34 0H34L40 14H-40Z','#fdaf59'))):'');
 }
}
export function yardScene(pair,s,done){
 const lead=s.first??0;
 const cast=pair.map((i,k)=>{
  const fixed=s.stage[k]>=2,helped=s.stage[k]===3;
  const person=actor([[1,2,3,0][i],helped?i:null]);
  const zone=group(0,0,1,object(i,fixed))+group(-51,-32,.32,person);
  return done?group(k===lead?163:304,k===lead?273:238,k===lead?.68:.42,person):
   group(112+216*k,253,1,`<ellipse rx="98" ry="20" fill="${s.at===k?'#ffce61':'#182145'}" opacity=".75"/>`+zone);
 }).join('');
 const rain=many(66,i=>path('M'+(i*79%620-80)+' '+(i*43%290-80)+'l-6 17','none','#b4f6ff88',2));
 return `<svg viewBox="0 0 440 350" overflow="visible" aria-hidden="true">${yard(done)}
 ${done?'<g class="rs-joy">'+many(52,i=>group(i*97%440,i*61%215,1,path('M0 0l6 7','none',[gold,'#ff6783','#73ffe6'][i%3],5)))+'</g>':'<g class="rs-rain">'+rain+'</g>'}
 ${cast}</svg>`;
}
