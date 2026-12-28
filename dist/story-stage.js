// The living scenes of the long story. A scene is a few flat layers that slide past
// each other, with small things that move on their own: fire, flags, gears, smoke.
// Everything moves by transform alone, so a cheap phone only has to slide pictures.
import {K,R,Y,B,G,P,W,river,at,ink,star,swallow,cloud,karst,roofed,bush,lantern,boat,field,rider,water,rays as beams,sun,stars as dots,ground,fire,tent,drumSide,frogOn,factory,gear,crate,dome,rocket,banyan,crater,forge,stall,pillar,tablet,gate,flag,tower,T} from './ink.js';
const N=1200,bare=x=>`<g stroke="none">${x}</g>`,rays=(...a)=>bare(beams(...a)),stars=(...a)=>bare(dots(...a));
// s(depth, drawing) stays put on its layer. m(...) is one thing with a life of its own.
const s=(d,body)=>({d,body}),m=(d,x,y,k,body,box,move,late=0)=>({d,x,y,k,body,box,move,late});
const Box={fire:[-64,-150,128,210],flag:[-14,-130,124,300],lantern:[-52,-92,104,180],cloud:[-130,-70,250,110],gear:[-1.4,-1.4,2.8,2.8],boat:[-104,-116,208,172],frog:[-66,-72,132,122],bush:[-86,-58,172,106],smoke:[-60,-70,120,130],folk:[-46,-150,92,170],swallow:[-80,-36,124,74],drum:[-196,-124,392,254],rider:[-40,-240,960,1000],rocket:[-150,-316,300,486]};
const f=(x,y,k,late,d=1)=>m(d,x,y,k,fire,Box.fire,'flick',late),fl=(x,y,k,c,late=0,d=1)=>m(d,x,y,k,flag(c),Box.flag,'wave',late),
 la=(x,y,k,c,late=0,d=1)=>m(d,x,y,k,lantern(c),Box.lantern,'swing',late),cl=(x,y,k,late=0,c=P)=>m(.18,x,y,k,cloud(c),Box.cloud,'drift',late),
 bu=(x,y,k,late=0,c=G,d=1.25)=>m(d,x,y,k,bush(c),Box.bush,'sway',late),sw=(x,y,k,late=0)=>m(.3,x,y,k,swallow,Box.swallow,'fly',late),
 ge=(x,y,r,c,n,way,d=1.2)=>m(d,x,y,1,gear(r,c,n),Box.gear.map(v=>v*r),way);
const puff='<path d="M-6 40q-46-6-34-44-6-40 34-42 34-8 40 26 26 34-4 54-16 14-36 6z" fill="#e6dcc3"/>';
const smoke=(x,y,k)=>[0,1,2].map(i=>m(.5,x,y,k,puff,Box.smoke,'puff',i*1.3));
// A neighbour, seen whole. Colours change, the ink does not.
export const folk=(c,h='nón',skin='#f3c79a')=>`<path d="M-26 0q-6-74 26-78 32 4 26 78z" fill="${c}"/><path d="M-12-74 0-60l12-14" stroke="${Y}" stroke-width="6"/><circle cy="-98" r="25" fill="${skin}"/><g fill="${K}" stroke="none"><circle cx="-8" cy="-98" r="3.4"/><circle cx="9" cy="-98" r="3.4"/></g><path d="M-8-87q8 7 16 0" stroke-width="4"/>${h==='nón'?'<path d="M-40-104 0-142l40 38q-40 14-80 0z" fill="#f3e2ad"/>':h==='khăn'?`<path d="M-26-102q0-30 26-30t26 30q-26-12-52 0z" fill="${R}"/>`:`<path d="M-26-100q-2-32 26-32t26 32q-10-16-26-14-16-2-26 14z" fill="${K}"/>`}<path d="M-24-56-38-26m62-30 14 30" stroke-width="13"/><path d="M-24-56-38-26m62-30 14 30" stroke="${skin}" stroke-width="5"/><path d="M-10 0v14m20-14v14" stroke-width="9"/>`;
const who=(x,y,k,c,h,late=0,d=1)=>m(d,x,y,k,folk(c,h),Box.folk,late%2?'cheer':'talk',late*.37);
const drum=(x,y,k,lit,d=1)=>m(d,x,y,k,drumSide(lit),Box.drum,lit?'boom':'still');
const frog=(x,y,k)=>m(1,x,y,k,frogOn,Box.frog,'breathe');
const farm=at(260,560,1.5,at(0,-30,1,roofed('#d8b25a')));
const egg=`<path d="M0-112C58-100 80-20 70 34 60 78 30 88 0 88S-60 78-70 34C-80-20-58-100 0-112z" fill="#fff5da"/><path d="M-34-26l24 20-24 22zm56 26 24 12-22 26zM4-78l16 18-26 4z" fill="${T}"/><path d="M-98 36q98 44 196 0-8 70-98 72T-98 36z" fill="${W}"/><path d="M-84 66q84 32 168 0" stroke-width="5"/>`;
const mars=`<path d="M-120 520 90 330l120 90 170-190 190 260 160-130 190 170 340-150V760H-120z" fill="#b5543a"/>`;
const sea=(y,c=river)=>`<path d="M-120 ${y}H1320V1320H-120z" fill="${c}"/>${water(1200,y+40,y+320,'#a8dbe0')}`;
const globe=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9fb5"/><g transform="translate(${x} ${y}) scale(${r/100})"><path d="M-78-30q30-50 90-46 18 28-10 42 30 20 6 38-52 20-86-34zM16 36q40-18 66 6-12 36-48 42-24-14-18-48z" fill="${G}"/></g>`;
const signal=`<circle cx="0" cy="0" r="60" stroke="${Y}" stroke-width="9"/>`;
// glow: [x%, y%, size%, colour]. air: what floats. light: which way the colour of the hour leans.
export const scenes={
 dau:()=>({sky:['#141a38','#3a3560'],air:'dom',glow:[50,46,60,'#6f7fc030'],parts:[s(.08,stars(80)),s(.14,sun(930,190,70,'#e6dcc3')),cl(320,240,1.1,0,'#3d4672'),cl(860,330,.9,5,'#343c66'),
  s(.4,at(120,520,1.5,karst('#2f3a5c','#222b48'))+at(1070,510,1.6,karst('#2f3a5c','#222b48'))),s(.7,at(230,520,1.5,roofed('#5a3340','#8a7350'))+at(985,540,1.4,roofed('#5a3340','#8a7350'))+ground(610,'#2c3a3c')),
  drum(600,650,1.7,false),frog(600,488,1.35),bu(90,800,1.6,0,'#26383a'),bu(1120,820,1.7,1,'#26383a')]}),
 lua:(end)=>({sky:['#5b2f4a','#f0975a'],air:'than',glow:[50,57,70,'#ffb84a88'],parts:[s(.1,rays(600,560,1300,20,'#f6b26a55')),cl(250,190,1.1,0,'#c9705a'),cl(930,260,.9,4,'#d98a62'),
  s(.35,at(150,480,1.6,karst('#8a5a5a','#6d4448'))+at(1040,460,1.7,karst('#8a5a5a','#6d4448'))+at(620,520,1.1,karst('#9d6a60','#7b4f4c'))),s(.75,ground(640,'#7a6a3c')+at(250,590,1.4,tent)+at(960,600,1.5,tent)),
  ...(end?[who(420,720,1.1,B,'',0),who(780,725,1.1,R,'khăn',1),who(320,760,1.2,G,'nón',2),who(880,765,1.2,'#8a7bb0','',3)]:[]),f(600,690,end?2.5:1.9,0),bu(80,800,1.5,0,'#5c6a34'),bu(1140,810,1.6,1,'#5c6a34')]}),
 hat:(end)=>({sky:['#7cc4cf','#d8efe0'],air:'phan',glow:[76,18,60,'#fff1b088'],parts:[s(.1,rays(900,220,1400,20,'#ffffff40')+sun(900,220,74)),cl(300,200,1.2),cl(640,300,.8,6),sw(420,330,.8),sw(560,280,.6,1.4),
  s(.35,at(200,430,1.4,karst('#6fa79d','#4b857d'))+at(500,440,1.2,karst('#5d998f','#447a72'))+at(1060,440,1.4,karst('#6fa79d','#4b857d'))),s(.7,ground(540,G)+farm+at(890,590,1.5,field('#e4c14d','#a87d1f'))),
  s(1,at(340,740,1.6,field('#a9c653','#5c8a3f'))+at(960,790,1.5,field('#a9c653','#5c8a3f'))),end?m(1,330,470,.5,rider,Box.rider,'breathe'):m(1,600,610,1.35,egg,[-106,-126,212,240],'crack'),...(end?[who(200,730,1.1,'#d9742b','nón',1),who(980,720,1.1,'#7d5f8c','',2)]:[]),bu(70,850,1.6,0,'#7fa845'),bu(1140,860,1.5,1)]}),
 dong:(end)=>({sky:['#c9793f','#f6d38e'],air:'than',glow:[51,52,54,'#ff9a3c77'],parts:[cl(260,190,1,0,'#efc38a'),cl(900,240,1.1,5,'#efc38a'),s(.35,at(100,500,1.5,karst('#b0764a','#8d5a36'))+at(1100,500,1.5,karst('#b0764a','#8d5a36'))),
  s(.7,at(210,440,1.8,roofed('#a9502c'))+at(1000,430,1.8,roofed('#8a7350'))+ground(570,'#b98a5b')+at(610,560,1.9,forge)),...smoke(610,240,1.4),f(610,700,1.5,.3),
  m(1.1,290,740,1.6,tablet,[-76,-80,146,160],'breathe'),m(1.1,930,750,1.6,tablet,[-76,-80,146,160],'breathe',1),...(end?[who(420,760,1.1,B,'',0),who(790,765,1.1,'#d9742b','nón',1)]:[who(780,770,1.1,'#4a6b7a','khăn',2)])]}),
 cho:(end)=>({sky:['#5fb8b8','#d6f0dc'],air:'giay',glow:[50,24,70,'#fff6c866'],parts:[s(.1,rays(600,300,1300,20,'#ffffff3a')),cl(240,170,1.1),cl(930,220,1,5),sw(700,180,.7),s(.4,at(150,470,1.5,pillar)+at(1050,470,1.5,pillar)+at(600,390,1.3,roofed('#c33d27'))),
  s(.75,ground(610,'#e0c188')+at(310,600,1.35,stall)+at(890,600,1.35,stall)),who(300,560,.85,'#d9742b','nón',0,.7),who(900,560,.85,'#8a7bb0','',1,.7),who(520,690,1.15,B,'',2),who(690,690,1.15,R,'khăn',3),
  s(1.15,at(600,800,1.2,crate)+at(500,820,.9,crate)+at(700,815,.9,crate)),...(end?[who(170,800,1.3,G,'nón',4),who(1040,800,1.3,'#7d5f8c','khăn',5)]:[]),fl(110,560,1.1,Y),fl(1040,560,1.1,R,.6)]}),
 dinh:(end)=>({sky:['#131c44','#41518c'],air:'dom',glow:[50,40,80,'#ffb95a66'],parts:[s(.08,stars(70)),s(.14,sun(200,170,74,'#fbe3a0')),cl(760,150,1,0,'#33447c'),s(.6,at(600,420,3,roofed('#a92f1f','#e0ad52'))+ground(640,'#5b4a3a')),s(.8,ink(8,`<path d="M-60 180Q300 270 600 200T1260 180" stroke-width="6"/>`)),
  ...[120,320,880,1080].map((x,i)=>la(x,310+i%2*40,1.25,i%2?Y:R,i*.4,.8)),fl(240,740,1.3,R),fl(960,740,1.3,B,.7),drum(600,790,1,true),who(400,810,1.15,B,'khăn',1),who(800,810,1.15,'#d9742b','',end?3:2),...(end?[who(150,830,1.2,G,'nón',4),who(1080,830,1.2,R,'',5)]:[])]}),
 trang:(end)=>({sky:['#f0a94e','#fbe3a0'],air:'giay',glow:[50,40,80,'#fff1b088'],parts:[s(.1,rays(600,460,1400,24,'#fff3c855')),cl(180,170,1.1),cl(1000,230,1,5),s(.35,at(110,520,1.5,karst('#c98b4e','#a86f3a'))+at(1100,520,1.5,karst('#c98b4e','#a86f3a'))),s(.7,at(600,330,1.7,gate)+ground(660,'#8db65a')),
  ...(end?[m(1,290,420,.66,rider,Box.rider,'march'),who(160,780,1.2,R,'',1),who(1000,790,1.2,B,'khăn',3),who(1110,830,1.3,'#d9742b','nón',5)]:[m(.9,600,720,1.5,tablet,[-76,-80,146,160],'breathe'),who(400,760,1.2,'#7d5f8c','',0),who(800,760,1.2,B,'khăn',2)]),fl(120,640,1.5,B),fl(1040,640,1.5,R,.5)]}),
 may:(end)=>({sky:['#b87c52','#f3d9a8'],air:'than',glow:[50,46,60,'#ffce6a66'],parts:[cl(500,150,1.2,0,'#e2b98c'),s(.4,`<path d="M206 520 214 240h52l8 280z" fill="#a9502c"/><path d="M208 240h64v-20h-64z" fill="${P}"/><path d="M906 520 914 180h52l8 340z" fill="#a9502c"/><path d="M908 180h64v-20h-64z" fill="${P}"/>`),...smoke(240,170,1.3),...smoke(940,110,1.5),
  s(.7,at(600,480,1.7,factory)+ground(690,'#8a7350')),ge(270,770,124,'#c98b2e',10,'spin'),ge(500,850,82,'#a99c86',8,'spinr'),ge(960,780,134,'#4f9fb5',12,'spin'),who(690,760,1.2,'#4a6b7a','khăn',end?1:0),...(end?[who(800,790,1.2,R,'',3),who(600,800,1.1,G,'nón',2)]:[])]}),
 hang:(end)=>({sky:['#6bbccd','#e2f2dc'],air:'',glow:[25,20,60,'#fff1b088'],parts:[s(.1,rays(300,240,1400,22,'#ffffff40')+sun(300,240,70)),cl(700,170,1.2),cl(1010,280,.9,4),sw(560,300,.8),sw(660,250,.6,1.2),s(.3,at(980,560,1.4,karst('#6fa79d','#4b857d'))),s(.5,sea(560)),
  m(.6,740,520,.95,boat(true),Box.boat,'bob',1.2),m(.8,360,560,2.1,boat(true),Box.boat,'bob'),s(1,`<path d="M640 700H1320v620H640z" fill="#b98a5b"/><path d="M640 740h680" stroke-width="6"/>`+[[760,660],[880,660],[1000,660],[1120,660],[820,570],[940,570],[1060,570],[1000,480]].slice(0,end?4:8).map(([x,y])=>at(x,y,1.15,crate)).join('')),who(720,850,1.3,'#d9742b','nón',1),who(1090,850,1.3,B,'khăn',end?3:2)]}),
 nho:(end)=>({sky:['#6a5a8e','#e3cfe0'],air:'dom',glow:[46,52,50,'#8fe0e866'],parts:[s(.08,stars(40,300,'#fff')),cl(260,180,1,0,'#a590bd'),s(.4,at(900,470,1.3,tower)+at(1080,520,1.4,karst('#8b78a6','#6d5c88'))),m(.5,900,250,1.1,signal,[-70,-70,140,140],'ring'),m(.5,900,250,1.1,signal,[-70,-70,140,140],'ring',1),
  s(.7,at(250,500,2,roofed('#7d5f8c'))+ground(660,'#6f8a5a')),s(1,`<g transform="translate(580 660)"><path d="M-170-140h340v220h-340z" fill="#4a3a50"/><path d="M-146-116h292V58h-292z" fill="#8fc6cf"/><path d="M-60 80h120l20 34H-80z" fill="#a99c86"/>${end?`<path d="M-90-90H70l24 24V36H-90z" fill="${P}"/><path d="M-66-60H50m-116 28H64M-66-4H64m-130 28H10" stroke-width="7"/>`:`<path d="M-110-20q20-40 40 0t40 0 40 0 40 0 40 0" stroke="${Y}" stroke-width="10"/>`}</g>`),
  m(1.15,230,810,1.5,tablet,[-76,-80,146,160],'breathe'),who(900,810,1.3,'#7d5f8c','',0),bu(1130,870,1.4,1,'#6f8a5a')]}),
 goi:(end)=>({sky:['#0f1636','#34508a'],air:'dom',glow:[78,13,44,'#fff1b044'],parts:[s(.08,stars(120,760)),s(.16,`<circle cx="930" cy="170" r="70" fill="#e6dcc3"/><circle cx="1090" cy="350" r="44" fill="#cf6a3c"/><g fill="#c9bb9b" stroke="none"><circle cx="905" cy="150" r="13"/><circle cx="952" cy="194" r="17"/></g>`),
  ...[0,1,2].map(i=>m(.2,930,170,1.6,signal,[-70,-70,140,140],'ring',i*.8)),m(.2,1090,350,1,signal,[-70,-70,140,140],'ring',.5),s(.4,at(130,600,1.6,karst('#2a3f66','#1f3152'))+at(1080,610,1.5,karst('#2a3f66','#1f3152'))),s(.75,ground(690,'#34506a')+at(430,560,1.9,dome)),
  who(700,750,1.2,'#4a6b7a','khăn',end?1:0),...(end?[who(820,770,1.2,'#d9742b','nón',3),who(940,790,1.2,R,'',5)]:[]),bu(1060,790,1.5,0,'#2f5a4a'),bu(90,800,1.5,1,'#2f5a4a')]}),
 tau:(end)=>({sky:end?['#0b1030','#26386e']:['#1c2a5c','#e08a5a'],air:'than',glow:[50,end?52:62,60,'#ffb84a88'],parts:[s(.08,stars(90,700)),...(end?[s(.16,globe(230,900,190)),m(1,620,480,1.35,rocket,Box.rocket,'soar')]:[s(.7,ground(740,'#5b6a4a')+at(170,660,1.5,roofed('#c33d27'))+at(1030,660,1.5,roofed('#1f5a6b'))),m(.9,600,470,1.35,rocket,Box.rocket,'rumble'),...[380,500,610,720,830].map((x,i)=>m(1,x,740+i%2*24,1.5+i%3*.3,puff,Box.smoke,'puffs',i*.35)),who(300,840,1.25,'#d9742b','nón',1),who(930,850,1.25,B,'khăn',3)])]}),
 trang2:(end)=>({sky:['#070a22','#2a2f62'],air:'sao',glow:[62,40,60,'#cfd8ff33'],parts:[s(.06,stars(130,900)),s(.14,globe(220,220,108)),s(.5,`<path d="M-120 640Q200 560 520 620T1320 580V1320H-120z" fill="#a99f8c"/>`),s(.8,ground(660,'#cfc4ae',70)+at(230,800,1,crater(120,'#b3a78f'))+at(990,850,1,crater(90,'#b3a78f'))+at(520,870,1,crater(60,'#b3a78f'))),
  m(.9,740,540,1.55,banyan,[-300,-260,600,440],'sway'),...(end?[s(.85,at(330,650,1.2,roofed('#c33d27'))),who(470,800,1.2,'#8a7bb0','khăn',1),who(580,810,1.1,B,'',3)]:[m(1,900,720,.9,star,[-120,-120,240,240],'ringstar')])]}),
 hoa:(end)=>({sky:['#a9502c','#f3bd82'],air:'than',glow:[53,56,60,'#ff8a3c88'],parts:[s(.08,rays(300,220,1400,20,'#ffffff22')+sun(300,220,50,P)),s(.35,mars),s(.75,ground(660,'#cf6a3c',60)+at(640,570,1.7,forge)+at(240,810,1,crater(110,'#a9452b'))+at(1000,830,1,crater(90,'#a9452b'))),...smoke(640,270,1.6),f(640,740,end?1.9:1.4,.2),
  who(860,790,1.3,R,'khăn',end?1:0),m(1.1,420,800,1,`<path d="M-150 20 100-50" stroke-width="44"/><path d="M-150 20 100-50" stroke="${W}" stroke-width="28"/><circle cx="112" cy="-54" r="44" fill="${end?Y:'#a9452b'}"/>${end?'':'<path d="M96-90l14 26-20 14 18 22" stroke-width="7"/>'}`,[-180,-120,350,180],end?'boom':'still')]}),
 vang:(end)=>({sky:end?['#3a1c5e','#e8743a']:['#180f30','#5a3a7a'],air:end?'giay':'dom',glow:[50,54,80,end?'#ffd45e88':'#ffb84a2a'],parts:[s(.05,rays(600,560,1500,24,end?'#ffd45e44':'#ffffff10')),s(.08,stars(70,460)),s(.16,globe(210,250,92)+sun(600,150,66,'#e6dcc3')+`<circle cx="990" cy="250" r="82" fill="#cf6a3c"/><path d="M914 236q76 20 152 0" stroke="#a9452b"/>`),
  ...(end?[210,600,990].map((x,i)=>m(.2,x,i===1?150:250,1.9,signal,[-70,-70,140,140],'ring',i*.6)):[]),s(.75,ground(760,'#5b3a5a')),fl(110,700,1.4,R),fl(1030,700,1.4,B,.4),drum(600,660,2.1,end),...(end?[]:[frog(600,462,1.5)]),who(270,850,1.3,'#8a7bb0','khăn',1),who(390,870,1.2,'#d9742b','nón',end?3:2),who(820,870,1.2,G,'',end?5:4),who(940,850,1.3,R,'khăn',end?7:0)]})
};
// The camera leans a little for every line: [x, y, zoom].
const eye=[[0,0,1.02],[-1.6,.6,1.08],[1.8,.2,1.12],[-.8,1.2,1.15],[1.2,.6,1.1],[0,0,1.18]];
export const camera=i=>eye[i%eye.length];
const px=v=>(v/N*100).toFixed(3)+'%';
export function stageHtml(id,end){
 const sc=scenes[id](end),layers=[];
 for(const p of sc.parts){
  let l=layers.at(-1);
  if(!l||l.d!==p.d)layers.push(l={d:p.d,html:'',flat:''});
  if(p.move){
   const [a,b,w,h]=p.box;l.html+=flat(l);
   l.html+=`<svg class="mv ${p.move}" style="left:${px(p.x+a*p.k)};top:${px(p.y+b*p.k)};width:${px(w*p.k)};animation-delay:-${p.late}s" viewBox="${p.box.join(' ')}">${ink(8/Math.max(.8,p.k),p.body)}</svg>`;
  }else l.flat+=p.body;
 }
 const [x,y,z,c]=sc.glow;
 return `<div class="stage" data-air="${sc.air}" style="background:linear-gradient(${sc.sky[0]},${sc.sky[1]} 62%)">${layers.map(l=>`<div class="lay" data-d="${l.d}">${l.html}${flat(l)}</div>`).join('')}<div class="glow" style="left:${x-z/2}%;top:${y-z/2}%;width:${z}%;height:${z}%;background:radial-gradient(closest-side,${c},transparent)"></div></div>`;
}
function flat(l){const f=l.flat;l.flat='';return f?`<svg class="flat" viewBox="-120 -120 1440 1440">${ink(8,f)}</svg>`:'';}
// What floats in the air. A light canvas over the scene, thirty points at most.
const airs={than:[26,['#ffcf5a','#ff9a3c','#fff1b0'],-46,2.6],dom:[22,['#ffe48a','#fff6c8'],-7,2.8],phan:[20,['#fff6c8','#ffffff'],-10,2.2],giay:[30,[R,Y,'#fff3d6',B,'#7fa845'],42,5],sao:[18,['#ffffff'],3,1.8]};
export function startAir(canvas,kind){
 const set=airs[kind];if(!set)return ()=>{};
 const [n,inks,rise,size]=set,g=canvas.getContext('2d');if(!g)return ()=>{};
 let id,last=0,w=0,h=0,seen=0,slow=0;
 const fit=()=>{const r=canvas.getBoundingClientRect();w=canvas.width=Math.round(r.width);h=canvas.height=Math.round(r.height);};
 fit();
 const bits=Array.from({length:n},(_,i)=>({x:(i*.618)%1,y:(i*.755)%1,p:i*1.7,c:inks[i%inks.length],r:size*(.6+(i%5)*.16)}));
 const tick=t=>{
  id=requestAnimationFrame(tick);if(t-last<33)return;
  // A phone that cannot keep up drops the small motions and keeps the people talking.
  if(last&&t-last<1000){seen++;if(t-last>58)slow++;if(seen===45){if(slow>22){canvas.closest('dialog')?.classList.add('lite');cancelAnimationFrame(id);g.clearRect(0,0,w,h);return;}seen=slow=0;}}
  const dt=Math.min(.06,(t-last)/1000);last=t;if(!canvas.isConnected){cancelAnimationFrame(id);return;}
  g.clearRect(0,0,w,h);
  for(const b of bits){
   b.y+=rise*dt/h*(.6+b.r/size*.6);b.p+=dt;if(b.y<-.05){b.y=1.02;}else if(b.y>1.05)b.y=-.02;
   const x=(b.x+Math.sin(b.p*.9)*.03)*w,y=b.y*h;g.globalAlpha=kind==='giay'?1:.35+.6*Math.abs(Math.sin(b.p*1.8));g.fillStyle=b.c;
   if(kind==='giay'){g.save();g.translate(x,y);g.rotate(b.p*2);g.fillRect(-b.r,-b.r*.6*Math.abs(Math.cos(b.p*3))-1,b.r*2,b.r*1.2*Math.abs(Math.cos(b.p*3))+2);g.restore();}
   else{g.beginPath();g.arc(x,y,b.r,0,7);g.fill();}
  }
 };
 id=requestAnimationFrame(tick);
 return ()=>cancelAnimationFrame(id);
}
