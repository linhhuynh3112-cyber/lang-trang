import {actor,prop} from './mural-art.js';

const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const group=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const path=(d,fill,stroke='none',width=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
const gold='#ffd26c',ink='#45203b',leaf='#135452',peach='#ff8873';
function lotus(x,y,s){
 return group(x,y,s,oval(0,0,31,7,'#147360')+path('M-20-14Q-7-16 0 0Q2-16 20-14Q17 9 0 3Q-15 8-20-14',peach)+
  path('M0-28Q19-9 0 3Q-18-10 0-28','#fff0bb')+oval(0,-2,6,3,gold));
}
function shore(place){
 const tree=group(316,167,1,
  path('M-44 0Q-7-13-22-62L-48-99L-10-77L22-113L14-68L54-89L23-48Q15-12 53 0','#874137',ink)+
  repeat(7,i=>path('M'+(i*19-60)+'-85v'+(37+i%3*15),'none','#69333a'))+
  repeat(8,i=>oval(i*19-64,-85-i%4*11,37,38,i%2?'#186350':'#329056'))+
  oval(-13,-131,47,20,'#67ac52'));
 const pond=repeat(10,i=>lotus(217+i*21,159+i%3*11,.7+i%2*.3));
 const hall=group(303,163,1,
  path('M-72 0V-62H72V0','#b83c31',ink)+
  repeat(4,i=>path('M'+(i*33-62)+'-54h24v52h-24Z','#602939',gold))+
  path('M-101-88Q-67-76-43-107H43Q67-76 101-88L78-58H-78Z',leaf,ink)+
  path('M-88-82Q-58-77-40-102H40Q58-77 88-82M-79-63H79','none',gold,5)+
  path('M-60 0H60L81 19H-81Z','#ffbd6e',ink));
 const dock=group(293,175,1,path('M-43 3V36M56 3V36','none',ink,8)+
  path('M-58 9H69V20H-58Z','#aa4630',ink)+path('M-43-7H56L69 9H-58Z',gold,ink));
 return [tree,pond,hall][place]+(place===1?'':dock);
}
const palette=[
 ['#f39d86','#ffe396','#299b90','#165772',117],
 ['#23afd7','#aff9df','#32b8b3','#215979',46],
 ['#b25781','#ffaf62','#956581','#433d75',124],
 ['#19194b','#62569b','#2a6095','#192959',54]
];
function sky(t,place){
 const [a,b,c,d,y]=palette[t];
 const gradient=(id,top,bottom)=>`<linearGradient id="fy-${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
 return `<defs>${gradient('sky',a,b)}${gradient('water',c,d)}</defs>`+
  path('M-400-125H850V175H-400Z','url(#fy-sky)')+
  oval(114,y,52,52,'#ffec9844')+oval(114,y,34,34,'#fff8c5')+
  (t===3?repeat(28,i=>oval(i*51%419,i*37%120,1.8,1.8,gold)):'')+
  repeat(4,i=>group(i*155-116,24+i%2*40,.9,path('M0 0q18-16 41-9q30-43 55-7q27-5 47 16Z','#fff4c880')))+
  path('M-400 112L-71 86Q0 25 72 141Q202 31 238 135Q373 14 505 129L850 87V186H-400Z','#355b70')+
  path('M-400 145Q18 96 128 160Q226 119 303 137Q448 91 850 131V180H-400Z',leaf)+
  path('M-400 163H850V550H-400Z','url(#fy-water)')+
  repeat(35,i=>path('M'+(i*173%680-120)+' '+(171+7*i)+'h'+(12+i%6*5),'none','#a2f2ed77'))+
  repeat(14,i=>path('M'+(80+i*53%45)+' '+(169+6*i)+'h'+(50-i*3),'none',gold))+
  shore(place)+(t===3?path('M-400-200H850V550H-400Z','#14175538'):'');
}
function boat(passengers){
 return `<g class="fy-boat">`+oval(211,313,159,13,'#17273880')+
  path('M19 244Q141 297 407 236L360 293L76 294Z','#a94a2e',ink,5)+
  group(96,283,.45,actor([0,null]))+
  passengers.map((p,i)=>group(204+i*90,282,.44,actor(p))).join('')+
  path('M19 244Q195 309 407 236L355 308Q190 335 76 308Z','#a0362b',ink,5)+
  path('M30 254Q190 316 395 247M61 283Q208 339 373 278','none',gold,5)+
  oval(343,281,11,9,'#fffadd')+oval(347,281,5,6,ink)+
  '<g class="fy-oar">'+path('M126 231L57 321','none',ink,10)+path('M126 231L57 321','none',gold,5)+
  path('M71 297L44 319Q41 339 61 330L80 303Z','#e98535',ink)+'</g></g>';
}
export function river(t,place,passengers,awards=[]){
 const garland=path('M-40-2Q210 64 460-2','none',ink)+repeat(9,i=>group(14+i*49,12+Math.sin(i*Math.PI/8)*19,1,
  path('M-11 0H11L0 20Z',[gold,peach,'#67efc6'][i%3],ink,1)));
 const prizes=awards.map((i,j)=>group(67+94*j,94,.68,
  oval(0,0,56,56,ink)+oval(0,0,51,51,gold)+oval(0,0,45,45,'#296775')+
  group([0,-62,-51,-18][i],[-13,48,75,16][i],[.71,.74,.53,.64][i],prop(i)))).join('');
 return `<svg viewBox="0 0 420 365" aria-hidden="true" overflow="visible">
  ${sky(t,place)}${garland}${prizes}${boat(passengers)}
  ${repeat(9,i=>lotus(i*75-86,362-i%3*8,.8+i%3*.18))}</svg>`;
}
