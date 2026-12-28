// The large pictures of the game in the same ink line as the logo: home screen, lantern
// river, swallow post, and the nine small things on the buttons.
import {mark} from '../dist/logo.js';
const K='#2b211c',R='#c33d27',Y='#f2b632',B='#1f5a6b',G='#5c8a3f',P='#fff3d6',W='#b9743a',T='#3fa287',S='#f7c795';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const at=(x,y,k,body,extra='')=>`<g transform="translate(${x} ${y}) scale(${k})${extra}">${body}</g>`;
const ink=(w,body)=>`<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g>`;
export const page=(w,h,body,bg='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${bg?`<rect width="${w}" height="${h}" fill="${bg}"/>`:''}${body}</svg>`;
const cloud=(c=P)=>`<path d="M-90 26q-34-6-26-34 10-22 34-16 4-34 40-34 24 0 34 20 22-16 44 2 10-4 20 4 34-4 38 24 2 30-32 34z" fill="${c}"/><path d="M-62 8q-2-16 14-18 16 0 16 14M14 4q0-18 18-18 16 2 16 16" stroke-width="5"/>`;
const karst=(c,d)=>`<path d="M-120 120q-6-70 22-120 14-30 34-6 10-60 38-86 26-20 42 18 10 26 12 50 22-26 40 4 28 50 30 140z" fill="${c}"/><path d="M-26-60q-10 26-6 52M22-46q10 24 4 50M-78 24q-8 20-6 40M66 24q10 18 8 40" stroke="${d}"/>`;
const roofed=(c=R,w=P)=>`<path d="M-62 66V6H62v60z" fill="${w}"/><path d="M-20 66V24h40v42z" fill="#5b3324"/><path d="M-48 22h18v18h-18zm78 0h18v18H30z" fill="${B}"/><path d="M-86 14Q-60 4-52-34H52Q60 4 86 14z" fill="${c}"/><path d="M-60-8q60 12 120 0M-36-32l-10 40M-12-33l-3 44M12-33l3 44M36-32l10 40" stroke-width="4"/><path d="M-56-36h112" stroke-width="11"/>`;
const tower=`<path d="M-24 80V48h48v32zM-20 34V8h40v26zM-15-6v-20h30v20z" fill="${P}"/><path d="M-50 52q20-4 24-20h52q4 16 24 20zM-42 10q16-4 20-18h44q4 14 20 18zM-32-26q14-4 18-18h28q4 14 18 18z" fill="${R}"/><path d="M0-44v-26M-8-58H8"/>`;
const palm=`<path d="M0 90q-10-50 6-96" stroke-width="13"/><path d="M0 90q-10-50 6-96" stroke="${W}" stroke-width="5"/><path d="M6-6q-46-34-74 6 40-12 74-6zm0 0q-18-50-62-44 36 12 62 44zm0 0q8-52 54-46-36 12-54 46zm0 0q46-28 74 12-38-16-74-12zm0 0q30 14 28 54-22-30-28-54zm0 0q-34 14-32 54 24-28 32-54z" fill="${G}"/>`;
const bush=(c=G)=>`<path d="M-70 40q-22-34 12-46 0-34 34-32 24-26 50 0 34-4 34 32 34 12 10 46z" fill="${c}"/><path d="M-30 6q8-14 22-6M16-2q12-12 24 0" stroke-width="4"/>`;
const bough=`<path d="M-70 40q-22-34 12-46 0-34 34-32 24-26 50 0 34-4 34 32 34 12 10 46z" fill="#d9695a"/><g fill="#f0a58f" stroke="none"><circle cx="-34" cy="4" r="8"/><circle cx="2" cy="-14" r="8"/><circle cx="34" cy="8" r="8"/><circle cx="-4" cy="20" r="7"/></g>`;
const lotus=(c='#e98b86',d='#f7c0ac')=>`<path d="M0 40Q-84 36-92-8q34-4 54 14z" fill="${c}"/><path d="M0 40Q84 36 92-8q-34-4-54 14z" fill="${c}"/><path d="M0 40Q-58 6-56-46q34 8 48 40zM0 40Q58 6 56-46 22-38 8-6z" fill="${d}"/><path d="M0 42Q-36-10 0-66 36-10 0 42z" fill="${c}"/><path d="M0 42q-40-6-60-24M0 42q40-6 60-24" stroke-width="4"/>`;
const pad=(c=G)=>`<path d="M0 0 78-14Q58-38 0-38-84-36-86 0-84 36 0 38 62 36 82 12z" fill="${c}"/><path d="M0 0-60-16M0 0l-58 20M0 0l4 34M0 0l12-34" stroke-width="3.5"/>`;
const lantern=(c=R)=>`<path d="M0-86v30"/><ellipse rx="44" ry="42" fill="${c}"/><path d="M-16-40q-20 40 0 80M16-40q20 40 0 80" stroke-width="5"/><path d="M-22-44h44v9h-44zm0 80h44v9h-44z" fill="${Y}"/><path d="M0 46v34m-8-22v18m16-18v18" stroke="${Y}" stroke-width="6"/>`;
const boat=(sail)=>`<path d="M-90 0Q0 26 90 0 74 40 50 42H-50Q-74 40-90 0z" fill="${W}"/><path d="M-72 16q72 18 144 0" stroke="${Y}"/>${sail?`<path d="M0 6V-104"/><path d="M8-100Q74-70 66-8 34 0 8-6zM-8-84q-48 26-46 74 24 8 46 4z" fill="${R}"/><path d="M14-66q26 8 46 26M12-36q26 6 52 16" stroke-width="4"/>`:`<path d="M-44 6q4-50 48-50t44 50q-46 14-92 0z" fill="#dcae62"/><path d="M-20 10q0-40 8-50M22 10q2-36-4-50" stroke-width="4"/>`}`;
const bridge=`<path d="M-150 40Q0-90 150 40L128 64Q88 14 50 6 0-2-50 6-88 14-128 64z" fill="${R}"/><path d="M-150 14Q0-118 150 14" stroke-width="9"/><path d="M-116-12v32M-70-38v34M-24-50v34M24-50v34M70-38v34M116-12v32" stroke-width="7"/>`;
const swallow=`<path d="M0 0q-30-34-74-28 30 8 40 30-24 4-34 18 30-8 52-2 20 22 44 14l28-8-20-12Q30-18 0 0z" fill="${B}"/><path d="M4 18q18 6 32-6-12-10-24-8z" fill="${P}" stroke-width="3"/>`;
const branch=`<path d="M0 0q-120 10-230 66" stroke-width="24"/><path d="M0 0q-120 10-230 66" stroke="${W}" stroke-width="12"/>${[[0,30],[-60,14],[-120,34],[-180,48],[-232,76],[-30,64],[-90,60],[-150,82]].map(([x,y],i)=>at(x,y,.72,bush(i%2?G:'#7fa845'))).join('')}`;
const field=(c1,c2)=>`<path d="M-200 0Q0-46 200 0q22 44 0 80-200 40-400 0-22-36 0-80z" fill="${c1}"/>${many(9,i=>`<path d="M${-160+i*40} ${10-Math.sin(i/8*3.14)*20}q-6-22-16-26m16 26q0-24 2-32m-2 32q8-20 16-24" stroke="${c2}" stroke-width="6"/>`)}<path d="M-206 40Q0 4 206 40" stroke-width="4"/>`;
const star=`<circle r="98" stroke-width="9"/><circle r="98" stroke="${Y}" stroke-width="3"/><path d="M0-92 27-32 92-28 42 16 58 80 0 44-58 80-42 16-92-28-27-32z" fill="${Y}"/><path d="M0-46 14-15 46-13 21 8 29 40 0 22-29 40-21 8-46-13-14-15z" fill="${R}"/><circle r="13" fill="${P}"/><path d="M-98 6q-22 20-14 44m210-44q22 20 14 44" stroke="${R}" stroke-width="12"/>`;
// Ba sừng without the hat, taken from the logo so the two never drift apart.
const head=mark.slice(0,mark.lastIndexOf('<g transform="translate(172 140)'))+'</g>';
const leg=(d,foot)=>`<path d="${d}" stroke-width="86"/><path d="${d}" stroke="${T}" stroke-width="64"/><g transform="translate(${foot})"><path d="M-40 6q4-32 40-32t42 32q-4 22-42 22T-40 6z" fill="${T}"/><path d="M-22 24q0-14 10-14t10 14m8 0q0-14 10-14t10 14" fill="${P}" stroke-width="7"/></g>`;
export const rider=ink(13,`
 <path d="M190 500Q70 470 20 370q-14-34 18-30 60 60 170 60z" fill="${T}"/>
 ${leg('M250 560 150 640','118 664')}${leg('M560 590 660 640','702 660')}
 <path d="M150 480q10-150 210-160 200-8 290 60 60 60 30 140-40 100-250 108Q160 640 150 480z" fill="${T}"/>
 <path d="M230 590q150 60 330 6 60-20 90-70-60 40-200 40-140 4-220 24z" fill="${P}"/>
 <g fill="#2f7f6b" stroke="none"><circle cx="220" cy="440" r="17"/><circle cx="262" cy="396" r="11"/><circle cx="210" cy="500" r="11"/></g>
 ${leg('M300 600 226 690','196 716')}${leg('M600 610 716 700','758 712')}
 <path d="M300 352q90-26 190 0l14 74q-110 34-216 0z" fill="${R}"/><path d="M296 408q102 30 206 0" stroke="${Y}" stroke-width="9"/>
 <path d="M336 214C270 190 190 230 92 190c30 50 20 88-34 116 100 34 200 20 292-2z" fill="${R}"/><path d="M84 282q120 26 240 0M96 208q22 34 4 62" stroke="${Y}" stroke-width="8"/>
 <path d="M340 336q-26 66 8 96l66-8q-6-46 8-90z" fill="${P}"/><path d="M350 428q-4 34 8 42 40 8 50-8-4-18-18-24l-6-16z" fill="${S}"/>
 <path d="M330 204h104q30 74 34 148-78 26-168 0 6-80 30-148z" fill="${B}"/><path d="M304 318q80 22 160 0" stroke="${Y}" stroke-width="13"/><path d="M384 206v104" stroke="${Y}" stroke-width="7"/>
 <path d="M440 236 516 142" stroke-width="58"/><path d="M440 236 510 150" stroke="${B}" stroke-width="36"/><path d="M500 162l20-24" stroke="${Y}" stroke-width="34" stroke-linecap="butt"/>
 <path d="M514 150 566-30" stroke-width="17"/><path d="M514 150 566-30" stroke="${W}" stroke-width="7"/>${at(582,-92,1.04,star,' rotate(12)')}
 <circle cx="522" cy="126" r="25" fill="${S}"/>
 <path d="M330 236q-24 60 30 92" stroke-width="54"/><path d="M330 236q-24 60 26 88" stroke="${B}" stroke-width="32"/><circle cx="366" cy="330" r="22" fill="${S}"/>
 <path d="M318-26q-46-60 14-84 60-14 64 44l-14 36z" fill="${K}"/><path d="M318-34q34-16 70 0" stroke="${R}" stroke-width="16"/>
 <path d="M264 92q-20-128 102-132 118 4 110 124 0 20-12 40-60-40-200-32z" fill="${K}"/>
 <path d="M286 96q0-76 88-76t92 80q-2 96-92 98-86-2-88-102z" fill="${S}"/><circle cx="292" cy="116" r="20" fill="${S}"/>
 <path d="M282 78q90-54 190 0 0-90-92-102-92 6-98 102z" fill="${K}"/><path d="M276 66q100-46 200 2l2-32q-104-46-206-2z" fill="${R}"/><circle cx="398" cy="34" r="21" fill="${Y}"/>
 <path d="M276 54q-60-6-86-44 4 40 28 56-30 10-52 0 40 44 112 22z" fill="${R}"/>
 <g fill="${K}" stroke="none"><ellipse cx="362" cy="106" rx="13" ry="17"/><ellipse cx="434" cy="106" rx="12" ry="17"/></g><g fill="#fff" stroke="none"><circle cx="367" cy="99" r="5"/><circle cx="439" cy="99" r="5"/></g>
 <path d="M372 138q30 10 56 0-6 38-30 38-22-2-26-38z" fill="#8e2a1c" stroke-width="9"/><path d="M384 162q14-10 30 0-6 14-16 14t-14-14z" fill="#ef8b6b" stroke="none"/><g fill="#ee8a6c" stroke="none"><circle cx="338" cy="138" r="13"/><circle cx="450" cy="138" r="11"/></g>
 ${at(520,176,.94,head)}
 <path d="M560 560q50 34 110 20" stroke="${R}" stroke-width="16"/><path d="M596 578q6 46 30 46t32-44z" fill="${Y}"/><circle cx="627" cy="628" r="8" fill="${K}"/>`);
const water=(w,y0,y1,c)=>many(Math.round((y1-y0)/9),i=>`<path d="M${Math.round((i*.618034)%1*w)} ${Math.round(y0+(i*.7548777)%1*(y1-y0))}q14-12 28 0t28 0" stroke="${c}" stroke-width="5"/>`);
const village=ink(6,`${at(-210,-60,1.1,tower)}${at(-280,30,.8,bush())}${at(-120,20,.95,roofed())}${at(20,2,1.25,roofed('#a92f1f'))}${at(190,24,.95,roofed())}${at(-36,6,.62,palm)}${at(110,62,.62,bough)}${at(280,40,.85,bush('#7fa845'))}${at(-190,66,.6,bough)}`);
const flowers=(w,y,n)=>many(n,i=>`<g transform="translate(${(i*211+40)%w} ${y+(i*37)%60})" stroke-width="4"><circle r="13" fill="${[P,Y,'#ef8b6b'][i%3]}"/><circle r="4.5" fill="${i%3===1?R:Y}"/></g>`);
const rays=(cx,cy,r,n,c)=>`<g fill="${c}">${many(n,i=>{const a=2*Math.PI*i/n,p=t=>`${(cx+r*Math.cos(t)).toFixed(0)} ${(cy+r*Math.sin(t)).toFixed(0)}`;return `<path d="M${cx} ${cy}L${p(a-.09)}L${p(a+.09)}z"/>`;})}</g>`;
const sky='#79c7d6',light='#93d3dc',river='#3f9db0';
export const day=()=>page(1672,941,`${rays(1180,330,1500,22,light)}
 ${ink(6,`${at(180,400,1.15,cloud())}${at(620,300,.9,cloud())}${at(1540,470,1,cloud())}${at(120,520,1,karst('#6fa79d','#4b857d'))}${at(330,540,.8,karst('#6fa79d','#4b857d'))}${at(560,500,1.15,karst('#5d998f','#447a72'))}${at(820,540,.9,karst('#6fa79d','#4b857d'))}${at(1600,540,1.2,karst('#5d998f','#447a72'))}
 <path d="M-20 640Q400 580 900 610T1700 600V960H-20z" fill="${river}"/>`)}
 ${at(700,600,1,village)}
 ${ink(6,`<path d="M380 676q300-34 640-6l-20 26q-300-24-600 8z" fill="#d9b877"/>${water(1000,690,900,'#a8dbe0')}${at(1010,664,.72,bridge)}${at(150,666,.46,boat(true))}${at(420,762,.95,boat(false))}
 ${at(60,700,.9,field('#e4c14d','#a87d1f'))}${at(150,790,1.15,field('#a9c653','#5c8a3f'))}${at(40,900,1.5,field('#e4c14d','#a87d1f'))}${at(640,800,.5,pad())}${at(640,786,.5,lotus())}${at(760,850,.55,pad('#7fa845'))}${at(560,870,.5,pad())}${at(560,852,.42,lotus(P,'#f7c0ac'))}
 <path d="M420 960Q760 800 1100 800T1700 700V960z" fill="${G}"/><path d="M520 940q300-110 620-110" stroke="#7fa845" stroke-width="10"/>${flowers(1600,850,0)}${many(13,i=>`<g transform="translate(${720+i*72} ${905-(i%3)*22})" stroke-width="4"><circle r="12" fill="${[P,Y,'#ef8b6b'][i%3]}"/><circle r="4" fill="${i%3===1?R:Y}"/></g>`)}
 ${at(1560,880,1.3,pad('#7fa845'))}${at(1590,820,1.3,lotus())}${at(1420,900,.95,pad())}${at(1420,866,.8,lotus(P,'#f7c0ac'))}
 ${at(1690,20,1.35,branch)}${at(1530,130,1.05,lantern())}${at(1448,150,.6,lantern(Y))}${at(1625,190,.7,lantern())}${at(780,120,.55,swallow)}${at(860,180,.4,swallow)}${at(700,70,.35,swallow)}`)}
 ${at(1610,212,.79,rider).replace('scale(0.79)','scale(-.79 .79)')}`,sky);
export const tall=()=>page(941,1672,`${rays(470,760,1500,22,light)}
 ${ink(6,`${at(120,420,.8,cloud())}${at(850,560,.8,cloud())}${at(110,940,1,cloud())}${at(880,1010,.9,cloud())}${at(110,1230,1,karst('#6fa79d','#4b857d'))}${at(330,1240,.85,karst('#5d998f','#447a72'))}${at(620,1220,1.05,karst('#6fa79d','#4b857d'))}${at(850,1230,1,karst('#5d998f','#447a72'))}
 <path d="M-20 1330Q300 1290 960 1310V1690H-20z" fill="${river}"/>`)}
 ${at(600,1290,1,village)}
 ${ink(6,`<path d="M250 1364q330-30 710-6v26q-360-24-690 6z" fill="#d9b877"/>${water(941,1380,1640,'#a8dbe0')}${at(200,1348,.4,boat(true))}${at(420,1450,.9,boat(false))}${at(720,1360,.6,bridge)}
 ${at(40,1390,.8,field('#e4c14d','#a87d1f'))}${at(110,1480,1.05,field('#a9c653','#5c8a3f'))}${at(30,1590,1.4,field('#e4c14d','#a87d1f'))}${at(560,1530,.55,pad())}${at(560,1514,.5,lotus())}${at(450,1590,.5,pad('#7fa845'))}
 <path d="M300 1690Q560 1570 960 1540V1690z" fill="${G}"/>${many(8,i=>`<g transform="translate(${470+i*48} ${1645-(i%3)*18})" stroke-width="4"><circle r="11" fill="${[P,Y,'#ef8b6b'][i%3]}"/><circle r="4" fill="${i%3===1?R:Y}"/></g>`)}${at(850,1620,1.15,pad('#7fa845'))}${at(850,1570,1.2,lotus())}${at(700,1640,.8,pad())}${at(700,1612,.65,lotus(P,'#f7c0ac'))}
 ${at(960,16,1.2,branch)}${at(-20,16,1.2,branch,' scale(-1 1)')}${at(74,130,.95,lantern())}${at(150,130,.5,lantern(Y))}${at(866,130,.95,lantern())}${at(790,130,.5,lantern(Y))}${at(80,330,.45,swallow)}${at(860,310,.45,swallow,' scale(-1 1)')}${at(800,370,.35,swallow,' scale(-1 1)')}`)}
 ${at(870,600,.79,rider).replace('scale(0.79)','scale(-.79 .79)')}`,sky);
const row=(n,c)=>many(n,i=>`<g transform="translate(${i*150} ${-i*4}) scale(${(1.5-i*.13).toFixed(2)})"><path d="M-60 80V-10H60v90z" fill="${['#d9963e','#c97b34','#e0ad52'][i%3]}"/><path d="M-38 22h26v34h-26zm50 0h26v34H12z" fill="${Y}"/><path d="M-78-6Q-60-14-54-46H54Q60-14 78-6z" fill="${c}"/><path d="M-70-26q70 14 140 0" stroke-width="4"/></g>`);
export const night=()=>page(1672,941,`<g fill="${Y}" opacity=".85">${many(46,i=>`<circle cx="${(i*379)%1672}" cy="${(i*97)%270}" r="${2+i%3}"/>`)}</g>
 <circle cx="860" cy="98" r="118" fill="#36508a"/>${ink(6,`<circle cx="860" cy="98" r="78" fill="#fbe3a0"/><g fill="#ecc873" stroke="none"><circle cx="834" cy="78" r="13"/><circle cx="884" cy="120" r="17"/><circle cx="890" cy="68" r="8"/></g>
 ${at(1160,120,.8,cloud('#4a639b'))}${at(500,150,.7,cloud('#4a639b'))}
 <path d="M200 340Q420 190 620 280 760 180 900 270 1060 190 1240 270 1400 200 1560 340z" fill="#2c4b7c"/><path d="M400 370Q560 270 720 320 900 250 1060 320 1200 280 1320 370z" fill="#234069"/>
 <path d="M-20 352H1700V960H-20z" fill="#1d6d8c"/><path d="M-20 352H1700" stroke-width="9"/><path d="M-20 420Q836 380 1700 420V960H-20z" fill="#19617f" stroke="none"/><path d="M-20 610Q836 560 1700 610V960H-20z" fill="#165370" stroke="none"/>
 <g transform="translate(70 270)">${row(4,'#8b2f3a')}</g><g transform="translate(1602 270) scale(-1 1)">${row(4,'#8b2f3a')}</g><path d="M-20 352H560M1112 352H1700" stroke="#d9a35c" stroke-width="16"/>${at(836,342,1,bridge)}
 <g stroke="${Y}" stroke-width="7" opacity=".75">${many(20,i=>`<path d="M${836-(20+i%5*16)} ${400+i*26}h${40+i%5*32}"/>`)}</g><g stroke="#4fa3b8" stroke-width="6">${many(46,i=>`<path d="M${Math.round((i*.618034)%1*1640)} ${Math.round(400+(i*.7548777)%1*520)}q14-11 28 0t28 0"/>`)}</g>
 <g stroke="#ef8b6b" stroke-width="7" opacity=".7">${many(12,i=>`<path d="M${40+(i%4)*110} ${392+i*22}h46M${1630-(i%4)*110} ${392+i*22}h-46"/>`)}</g>
 ${at(-30,10,1.25,branch,' scale(-1 1)')}${at(1702,10,1.25,branch)}${at(130,140,.95,lantern())}${at(300,110,.7,lantern(Y))}${at(1390,120,.8,lantern(Y))}${at(1560,140,.95,lantern())}
 ${at(110,880,1.05,pad())}${at(110,846,.9,lotus())}${at(260,910,.7,pad('#7fa845'))}${at(1570,880,1.05,pad('#7fa845'))}${at(1570,846,.9,lotus())}${at(1420,912,.7,pad())}`)}`,'#223a6b');
// Nine things on buttons, 220 square each.
const things=[
 `<path d="M-86 80h172v14H-86z" fill="${W}"/>${at(0,24,1.02,roofed())}${at(74,72,.36,bush())}`,
 `<g transform="rotate(38)"><path d="M-14-30h28V96h-28z" fill="${W}"/><path d="M-66-84h110l22 20v26l-22 16H-66z" fill="#a99c86"/><path d="M-40-84v62" /></g>`,
 `<path d="M0 66Q-46 34-92 48V-54q46-14 92 18 46-32 92-18V48Q46 34 0 66z" fill="${B}"/><path d="M0 48Q-40 20-78 30V-64q40-8 78 22 38-30 78-22v94Q40 20 0 48z" fill="${P}"/><path d="M0-42v90M-60-34q24-2 42 10M-60-6q24-2 42 10M60-34q-24-2-42 10M60-6q-24-2-42 10" stroke-width="6"/><path d="M34 30v52l13-12 13 12V24z" fill="${R}"/>`,
 `<path d="M-58-70H50v140H-50q-8-70-8-140z" fill="${P}"/><path d="M-72-86H62q18 2 16 18t-20 16H-68q-18-2-18-18t14-16zM-58 56H70q18 2 16 18T66 90H-62q-18-2-18-18t22-16z" fill="#e6cf9c"/><path d="M-30-30H28M-34-6H26M-34 18H8" stroke-width="6"/><path d="M26 40l-10 38 18-8 12 16 8-40" fill="${Y}"/><circle cx="36" cy="30" r="20" fill="${R}"/>`,
 `<path d="M-90-56-32-76 32-56 90-76V56L32 76-32 56-90 76z" fill="${P}"/><path d="M-32-76v132M32-56V76"/><path d="M-80-20q30-20 48 6v34q-24 10-48 26zM42 40q20-30 40-20v30l-40 14z" fill="${G}"/><path d="M-20 40q20-30 44-20" stroke="${B}" stroke-width="9"/><path d="M4 12q-34-40 0-62 34 22 0 62z" fill="${R}"/><circle cx="4" cy="-22" r="8" fill="${P}"/>`,
 `${at(0,6,1.15,lantern())}<path d="M0-26l10 21 23 2-17 16 4 23-20-11-20 11 4-23-17-16 23-2z" transform="translate(0 6)" fill="${Y}"/>`,
 `<path d="M-50-20Q-92-26-94-78q30 34 66 28zM50-20Q92-26 94-78 64-44 28-50z" fill="#a99c86"/><path d="M-52-8q-46-4-46 24 24 18 52 4zM52-8q46-4 46 24-24 18-52 4z" fill="#f0a58f"/><path d="M0-66q62 2 60 66 0 78-60 80-60-2-60-80-2-64 60-66z" fill="${P}"/><path d="M-22-62Q0-90 22-62 10-52 0-54t-22-8z" fill="#ddd0b4"/><ellipse cy="42" rx="46" ry="32" fill="#f0a58f"/><g fill="${K}" stroke="none"><ellipse cx="-24" cy="-8" rx="8" ry="11"/><ellipse cx="24" cy="-8" rx="8" ry="11"/><circle cx="-14" cy="34" r="6"/><circle cx="14" cy="34" r="6"/></g><path d="M-16 54q16 12 32 0" stroke-width="7"/>`,
 `<path d="M-8-44Q-20-86 30-88 14-66 30-46zM-46 34q-40 4-46 50 30-4 40-20 4 24 26 30 6-34-4-56z" fill="${Y}"/><path d="M-52 38Q-46-52 40-46q54 6 56 34Q74 46 4 58q-40 4-56-20z" fill="#e8743a"/><path d="M30-44q-20 40 10 82" /><path d="M-22-8q12 10 0 22m22-34q12 12 0 26m-6 14q12 8 4 22" stroke="${Y}" stroke-width="7"/><circle cx="62" cy="-14" r="13" fill="#fff"/><circle cx="65" cy="-14" r="6" fill="${K}" stroke="none"/><path d="M6 58q8 24 30 26-2-20-10-32z" fill="${Y}"/>`,
 `<g transform="translate(0 30) scale(1.1 1.5)">${lotus()}</g><path d="M-15 6h30v-34h-30z" fill="${P}"/><path d="M0-40q-22-24 0-54 22 30 0 54z" fill="${Y}"/><path d="M-58 90q58 16 116 0" stroke="#7fa845" stroke-width="10"/>`
];
export const items=()=>page(660,660,ink(9,things.map((t,i)=>at(110+i%3*220,110+Math.floor(i/3)*220,1,t)).join('')));
// Swallow post. Four places seen from above the trees, calm enough to sit behind cards.
const land=(bg,body)=>page(941,1400,ink(5,body),bg);
const grid=(n,f)=>many(n,i=>f(Math.round((i*.618034)%1*941),Math.round(50+i/n*1330),i));
export const post=[
 ()=>land('#8db65a',`<path d="M-20 420Q300 340 500 520T960 640v150Q620 720 420 640T-20 560z" fill="${river}"/><path d="M-20 1010Q260 900 560 1010T960 980v70Q700 1090 520 1070T-20 1090z" fill="#d9b877"/>${grid(26,(x,y,i)=>at(x,y,.55+i%3*.12,i%4===1?bough:bush(i%2?'#7fa845':G)))}`),
 ()=>land('#4f9fae',`${water(941,40,1360,'#8accd2')}${grid(24,(x,y,i)=>at(x,y,.7+i%3*.2,pad(i%2?'#7fa845':G))+(i%3===0?at(x+8,y-18,.6,lotus()):''))}`),
 ()=>land('#e4c14d',`${many(9,r=>`<path d="M-20 ${120+r*160}Q300 ${60+r*160} 500 ${130+r*160}T960 ${110+r*160}" stroke="#a87d1f" stroke-width="7"/>`)}${grid(60,(x,y,i)=>`<path d="M${x} ${y}q-6-28-18-34m18 34q0-32 2-42m-2 42q8-28 20-32" stroke="${i%2?'#a87d1f':G}" stroke-width="7"/>`)}<path d="M-20 700Q300 620 520 720T960 700v84Q700 800 500 800T-20 770z" fill="${river}"/>`),
 ()=>land('#2a3f72',`${grid(22,(x,y,i)=>at(x,y,.72,roofed(i%2?'#8b2f3a':'#a9502c','#e0ad52')))}<path d="M-20 640Q300 560 520 680T960 660v120Q700 800 500 800T-20 740z" fill="#19617f"/>${grid(18,(x,y,i)=>at(x+90,y+50,.42,lantern(i%2?R:Y)))}`)
];
const square=body=>page(320,320,ink(7,body));
// library is the tiled house and wood-house the thatched one: post-art.js pairs them with words.
export const props={
 'flame-tree':square(`<path d="M150 300q14-70-10-120M150 220q30-20 40-60" stroke-width="30"/><path d="M150 300q14-70-10-120M150 220q30-20 40-60" stroke="${W}" stroke-width="15"/>${[[90,150,1],[210,140,1.05],[150,90,1.15],[60,190,.7],[250,190,.7]].map(([x,y,k])=>at(x,y,k,bush('#d2452c'))).join('')}<g fill="${Y}" stroke="none">${many(14,i=>`<circle cx="${Math.round(50+(i*.618034)%1*220)}" cy="${72+i*9}" r="6"/>`)}</g>`),
 bamboo:square(many(6,i=>{const x=70+i*36,t=(i-2.5)*14;return `<path d="M${x} 302Q${x+t*.2} 150 ${x+t} ${50+i%3*18}" stroke-width="22"/><path d="M${x} 302Q${x+t*.2} 150 ${x+t} ${50+i%3*18}" stroke="${i%2?G:'#8fb84f'}" stroke-width="10"/><path d="M${x-9} 250h18m-17-60h18" stroke-width="5"/>`;})+many(16,i=>`<path transform="translate(${50+(i*67)%220} ${60+(i*43)%130}) rotate(${i*67})" d="M0 0q26-22 56-6-26 20-56 6z" fill="${i%2?G:'#8fb84f'}" stroke-width="5"/>`)),
 lotus:square(`${at(150,268,1.4,pad())}${at(80,250,.9,pad('#7fa845'))}<path d="M160 260q-6-60 4-90M90 250q-4-30 0-60M240 262q4-50-6-80" stroke="${G}" stroke-width="10"/>${at(164,130,1.05,lotus())}${at(84,176,.55,lotus(P,'#f7c0ac'))}${at(240,168,.6,lotus())}`),
 bridge:square(`<path d="M10 250h300v44H10z" fill="${river}"/><path d="M30 274q14-10 28 0t28 0m120 0q14-10 28 0t28 0" stroke="#a8dbe0"/>${at(160,200,.98,bridge.replaceAll(R,W))}`),
 paddy:square(`<path d="M16 220q144-60 288 0v60q-144 40-288 0z" fill="#a9c653"/><path d="M16 250q144-50 288 0" stroke-width="5"/>${many(9,i=>`<g transform="translate(${44+i*29} ${226-Math.sin(i/8*3.14)*26})"><path d="M0 20Q-4-50 ${i%2?22:-20}-96" stroke="${G}" stroke-width="9"/><path d="M${i%2?22:-20}-96q${i%2?26:-26} 6 ${i%2?28:-28} 40" stroke="${Y}" stroke-width="13" stroke-dasharray="3 14"/></g>`)}`),
 sampan:square(`<path d="M10 230h300v60H10z" fill="${river}"/><path d="M30 262q14-10 28 0t28 0m130 6q14-10 28 0t28 0" stroke="#a8dbe0"/>${at(160,210,1.4,boat(false))}<path d="M250 190l34-120" stroke-width="13"/><path d="M250 190l34-120" stroke="${W}" stroke-width="5"/>`),
 library:square(`<path d="M36 292h248v16H36z" fill="${G}"/>${at(160,208,1.6,roofed())}<path d="M70 300v-20m180 20v-20" stroke-width="12"/>`),
 'wood-house':square(`<path d="M36 292h248v16H36z" fill="${G}"/><path d="M70 296V190h180v106z" fill="#e0ad52"/><path d="M92 296V200m24 96v-96m88 96v-96m24 96v-96" stroke-width="5"/><path d="M136 296v-72h48v72z" fill="#5b3324"/><path d="M22 206Q76 176 96 78h128q20 98 74 128-138 34-276 0z" fill="#d8b25a"/><path d="M60 194q30-40 44-104M104 208q20-50 28-120M160 212V88M216 208q-20-50-28-120M260 194q-30-40-44-104" stroke-width="5" stroke="#8d6a26"/><path d="M92 80h136" stroke-width="16"/><path d="M92 80h136" stroke="#8d6a26" stroke-width="7"/>`)
};

// Planets as a child would ink them: outline, a few shapes, one band of shade.
const globe=(sea,body,shade)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><clipPath id="c"><circle cx="100" cy="100" r="93"/></clipPath></defs><circle cx="100" cy="100" r="93" fill="${sea}"/><g clip-path="url(#c)"><g stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g><path d="M150 0q-10 130-150 170v40h210V0z" fill="${shade}" opacity=".3"/></g><circle cx="100" cy="100" r="93" fill="none" stroke="${K}" stroke-width="10"/></svg>`;
export const planets={
 earth:globe('#4f9fb5',`<path d="M10 62q20-40 62-44 24 6 14 26 22 4 14 24-22 2-20 22 10 16-8 22-20-4-24-26-28 2-38-24z" fill="${G}"/><path d="M112 78q14-28 46-22 34-2 42 26 0 34-26 36-6 22-20 34-4 24-20 30-14-14-6-34-18-10-10-30-14-20-6-40z" fill="#7fa845"/><path d="M46 146q20-14 38 0 4 22-14 40-24-8-24-40z" fill="${G}"/><path d="M92 34q0-14 16-14 6-12 20-6 14-2 14 10 12 2 8 12H98q-6 0-6-2z" fill="${P}"/><path d="M20 122q10-8 20 0t20 0M96 166q10-8 20 0t20 0" stroke="#a8dbe0" stroke-width="5"/>`,'#123f55'),
 moon:globe('#e6dcc3',`${[[60,62,24],[132,50,15],[120,112,28],[52,130,16],[84,166,14],[164,96,12],[150,154,17],[94,30,9]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="#c9bb9b"/><path d="M${x-r*.55} ${y+r*.1}q${r*.5} ${-r*.6} ${r*1.05} 0" stroke-width="4"/>`).join('')}`,'#4a4668'),
 mars:globe('#cf6a3c',`<path d="M-10 58q60 22 110 4t110 8v26q-60-12-108 6T-10 88z" fill="#a9452b"/><path d="M-10 142q50-22 104-4t116-10v26q-60 16-112 6T-10 168z" fill="#e39254"/><path d="M58 12q42 18 84 0 0-20-42-22T58 12z" fill="${P}"/><path d="M112 116l14-24 16 10 18-14 20 30z" fill="#a9452b"/><ellipse cx="58" cy="116" rx="17" ry="13" fill="#8f3a26"/><ellipse cx="136" cy="176" rx="12" ry="8" fill="#a9452b"/>`,'#4b1a22')
};
