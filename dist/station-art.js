// Original drawings for the station games: people, places and objects made of
// simple shapes, so every sentence can be checked against the picture.
export const palette=[['red','#e2453c'],['blue','#3f83d8'],['yellow','#f6cf3a'],['green','#4fae58'],['orange','#f08a2f'],['purple','#8f5fc4'],['pink','#f08db5'],['brown','#8d5a34'],['grey','#97a0a8'],['black','#2d2b33'],['white','#ffffff']];
export const paint=Object.fromEntries(palette);
const hairs={black:'#2c2530',brown:'#7a4a26',blonde:'#eebf52',red:'#c4532a',grey:'#b3b4ba'};
const ink='stroke="#3a2b33" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
// 100 wide, 170 tall, feet at y=168. Props are shapes, not letters in a font.
const props={
 book:'<path d="M28 98l22 6 22-6v20l-22 6-22-6z" fill="#fff" '+ink+'/><path d="M50 104v20" '+ink+'/>',
 icecream:'<path d="M74 92l8 22 8-22z" fill="#e0a04e" '+ink+'/><circle cx="82" cy="86" r="10" fill="#f7a8c4" '+ink+'/>',
 ball:'<circle cx="86" cy="157" r="12" fill="#fff" '+ink+'/><path d="M80 153l6-4 6 4-2 7h-8z" fill="#33303a"/>',
 kite:'<path d="M80 98Q100 60 94 26" fill="none" '+ink+'/><path d="M94-6l15 17-15 20-15-20z" fill="#f3b72e" '+ink+'/><path d="M94-6v37M79 11h30" '+ink+'/>',
 paint:'<path d="M72 100l16-18" '+ink+' stroke-width="5"/><path d="M88 82l8-9-3 12z" fill="#3f83d8" '+ink+'/><rect x="70" y="112" width="26" height="20" rx="3" fill="#fff" '+ink+'/><path d="M74 127l7-9 5 5 6-7" fill="none" stroke="#4fae58" stroke-width="3"/>',
 drink:'<path d="M74 88h16l-3 22H77z" fill="#79c9ee" '+ink+'/><path d="M84 88l5-14" '+ink+'/>',
 phone:'<rect x="68" y="56" width="10" height="19" rx="3" fill="#33303a"/>',
 guitar:'<path d="M20 118q-10-16 8-18 6-12 18-4l34-20" fill="#c9803b" '+ink+'/><circle cx="33" cy="110" r="5" fill="#5a3520"/>',
 basket:'<path d="M64 104h30l-4 20H68z" fill="#d49a4c" '+ink+'/><path d="M66 104q13-22 26 0" fill="none" '+ink+'/><circle cx="74" cy="102" r="6" fill="#e2453c"/><circle cx="85" cy="102" r="6" fill="#4fae58"/>',
 camera:'<rect x="36" y="56" width="28" height="17" rx="4" fill="#4c5560" '+ink+'/><circle cx="50" cy="65" r="6" fill="#bfe4f2" '+ink+'/>',
 wave:'',sleep:'<text x="70" y="22" font-size="20" font-weight="800" fill="#3a5f8d">Zz</text>'
};
export function person(o){
 const s=paint[o.skirt||o.trousers||'blue'],t=paint[o.top],h=hairs[o.hair],skin=o.skin||'#f3c79c';
 const back=o.style==='long'?`<path d="M26 40Q22 84 30 92h40q8-8 4-52z" fill="${h}" ${ink}/>`:'';
 const curls=[[29,30],[36,19],[50,14],[64,19],[71,30],[74,42],[26,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${h}" ${ink}/>`).join('');
 const top=o.style==='curly'?'<path d="M28 38Q50 14 72 38Q50 30 28 38z" fill="'+h+'"/>':`<path d="M27 46Q24 14 50 14t23 32Q66 30 50 32T27 46z" fill="${h}" ${ink}/>`;
 const raised=['kite','paint','drink','icecream'].includes(o.does),both=['book','camera'].includes(o.does);
 const right=o.does==='wave'?'M70 88L92 58':raised?'M70 88Q84 104 80 98':o.does==='phone'?'M70 88L86 84 74 68':both?(o.does==='book'?'M70 86Q78 104 66 108':'M70 86L80 78 62 70'):'M70 86L80 116';
 const left=both?(o.does==='book'?'M30 86Q22 104 34 108':'M30 86L20 78 38 70'):'M30 86L20 116';
 const legs=o.does==='run'?'M42 132L24 160M58 132L78 152':o.does==='ball'?'M42 132L38 164M58 132L74 156':'M42 132L40 164M58 132L60 164';
 const eyes=o.does==='sleep'?'<path d="M38 49q4 4 8 0M54 49q4 4 8 0" fill="none" '+ink+'/>':'<circle cx="42" cy="48" r="3" fill="#2c2530"/><circle cx="58" cy="48" r="3" fill="#2c2530"/>';
 return `${back}<path d="${legs}" fill="none" stroke="${o.skirt?skin:s}" stroke-width="13" stroke-linecap="round"/><path d="${legs}" fill="none" ${ink} opacity="0"/>
 ${o.skirt?`<path d="M34 118h32l10 26H24z" fill="${s}" ${ink}/>`:`<path d="M35 118h30v18H35z" fill="${s}"/>`}
 <path d="M34 78q16-8 32 0l4 44H30z" fill="${t}" ${ink}/><path d="${left}M0 0${right}" fill="none" stroke="#3a2b33" stroke-width="13" stroke-linecap="round"/><path d="${left}${right}" fill="none" stroke="${t}" stroke-width="8.5" stroke-linecap="round"/>
 ${o.style==='curly'?curls:''}<circle cx="50" cy="46" r="23" fill="${skin}" ${ink}/>${top}${eyes}<path d="M43 57q7 6 14 0" fill="none" ${ink}/>
 ${o.beard?`<path d="M30 54q4 24 20 24t20-24q-8 8-20 8t-20-8z" fill="${h}" ${ink}/>`:''}
 ${o.glasses?'<g fill="#ffffff66" '+ink+'><circle cx="41" cy="48" r="8"/><circle cx="59" cy="48" r="8"/><path d="M49 48h2"/></g>':''}
 ${o.hat?`<path d="M31 28q0-20 19-20t19 20z" fill="${paint[o.hat]}" ${ink}/><path d="M20 29h60" stroke="#3a2b33" stroke-width="9" stroke-linecap="round"/><path d="M20 29h60" stroke="${paint[o.hat]}" stroke-width="5" stroke-linecap="round"/>`:''}
 ${o.scarf?`<path d="M36 74q14 8 28 0" fill="none" stroke="#3a2b33" stroke-width="12"/><path d="M36 74q14 8 28 0M58 76l4 22" fill="none" stroke="${paint[o.scarf]}" stroke-width="8"/>`:''}
 ${props[o.does]||''}`.replace('M0 0','');
}
const tree=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9 0l3-52h12l3 52z" fill="#8a5a35" ${ink}/><path d="M0-138q34 0 38 32 22 24-8 42-14 16-30 6-18 12-32-8-28-18-6-40 4-32 38-32z" fill="#5cb45c" ${ink}/></g>`;
const cloud=(x,y)=>`<path d="M${x} ${y}q4-20 24-16 14-16 28 0 20-2 20 16z" fill="#fff" opacity=".9"/>`;
const flower=(x,y,c)=>`<path d="M${x} ${y}v14" stroke="#3d8b46" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff3a0"/>`;
export const places={
 park:`<rect width="640" height="420" fill="#a9ddf5"/>${cloud(90,60)}${cloud(420,48)}<path d="M0 170Q160 120 330 165T640 150V420H0z" fill="#a6d879"/><path d="M0 250Q220 215 640 262V420H0z" fill="#8bc964"/><path d="M250 420Q330 300 300 205h36q36 100 10 215z" fill="#f0d9a3"/>${tree(66,222,.9)}${tree(590,214,.95)}${[[150,250],[500,260],[420,400],[190,404]].map(([x,y],i)=>flower(x,y,['#f08db5','#f6cf3a','#fff','#e2453c'][i])).join('')}`,
 beach:`<rect width="640" height="420" fill="#9fdcf4"/>${cloud(120,52)}<circle cx="560" cy="58" r="30" fill="#ffe27a"/><rect y="130" width="640" height="90" fill="#3fa9cf"/><path d="M0 152q40-12 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0" fill="none" stroke="#ffffff99" stroke-width="4"/><path d="M0 212Q200 190 360 214T640 204V420H0z" fill="#f4dc9d"/><path d="M430 150l40-44v44z" fill="#fff" ${ink}/><path d="M420 154h66l-12 18h-42z" fill="#e2453c" ${ink}/><g><path d="M74 128V230" stroke="#8a5a35" stroke-width="6"/><path d="M14 146q60-66 120 0z" fill="#f08a2f" ${ink}/></g>`,
 school:`<rect width="640" height="420" fill="#ffe9c0"/><rect y="250" width="640" height="170" fill="#d9a566"/><path d="M0 250h640" ${ink}/><rect x="196" y="28" width="250" height="110" rx="6" fill="#2f6b55" ${ink}/><path d="M220 66h90M220 88h140M220 110h60" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round"/><rect x="34" y="34" width="104" height="96" rx="4" fill="#b8e4f7" ${ink}/><path d="M86 34v96M34 82h104" ${ink}/><rect x="510" y="36" width="98" height="130" fill="#b97a43" ${ink}/><path d="M510 80h98M510 122h98" ${ink}/>${[[518,46,'#e2453c',34],[532,44,'#3f83d8',36],[546,50,'#f6cf3a',30],[572,46,'#4fae58',34],[520,90,'#8f5fc4',32],[538,86,'#f08a2f',36],[570,92,'#3f83d8',30]].map(([x,y,c,h])=>`<rect x="${x}" y="${y}" width="12" height="${h}" fill="${c}"/>`).join('')}`,
 farm:`<rect width="640" height="420" fill="#b9e4f6"/>${cloud(300,50)}<path d="M0 190Q300 150 640 186V420H0z" fill="#b4d774"/><path d="M440 110l66-50 66 50v96H440z" fill="#c9473c" ${ink}/><path d="M430 116l76-60 76 60" fill="none" ${ink} stroke-width="7"/><rect x="484" y="140" width="46" height="66" fill="#fff3df" ${ink}/><path d="M484 140l46 66M530 140l-46 66" ${ink}/>${tree(70,214,.9)}<path d="M150 214h250M150 196h250${Array.from({length:7},(_,i)=>`M${156+i*40} 182v46`).join('')}" stroke="#a5713f" stroke-width="7" stroke-linecap="round"/>`
};
const seats=[[40,150],[238,142],[436,150],[120,236],[318,240],[516,236]];
export function crowd(place,people){
 return {w:640,h:420,draw:()=>`<svg viewBox="0 0 640 420" role="img" aria-label="Bức tranh có ${people.length} người" xmlns="http://www.w3.org/2000/svg">${places[place]}${people.map((o,i)=>`<g transform="translate(${seats[i][0]} ${seats[i][1]})"><ellipse cx="50" cy="168" rx="34" ry="7" fill="#00000022"/>${person(o)}</g>`).join('')}</svg>`,
  spots:people.map((o,i)=>({x:seats[i][0]-4,y:seats[i][1]+4,w:108,h:172,label:'Người thứ '+(i+1)}))};
}
// A picture whose objects take the colour a child chooses.
const things={
 ball:'<circle r="19" fill="C" S/><path d="M-19 0q19-13 38 0M0-19q-11 19 0 38" fill="none" S/>',
 bird:'<path d="M-24 4q4-20 24-18 6-12 18-6l8 5-8 5q-2 24-24 22-12 0-18-8z" fill="C" S/><circle cx="14" cy="-14" r="2.5" fill="#222"/><path d="M-10 0q10 10 16-4" fill="none" S/>',
 flower:'<path d="M0 6v26" stroke="#3d8b46" stroke-width="5"/><g fill="C" S><circle cy="-13" r="10"/><circle cx="12" cy="-3" r="10"/><circle cx="7" cy="10" r="10"/><circle cx="-7" cy="10" r="10"/><circle cx="-12" cy="-3" r="10"/></g><circle r="7" fill="#fff3a0" S/>',
 fish:'<path d="M-26-12l14 12-14 12z" fill="C" S/><path d="M-16 0q18-22 40 0-22 22-40 0z" fill="C" S/><circle cx="13" cy="-4" r="2.5" fill="#222"/>',
 box:'<path d="M-24-10h48v32h-48z" fill="C" S/><path d="M-24-10l8-12h32l8 12M0-10v32" fill="none" S/>',
 kite:'<path d="M0-28l20 24L0 24l-20-20z" fill="C" S/><path d="M0-28v52M-20-2h40M0 24q14 12 0 22" fill="none" S/>',
 hat:'<path d="M-14 6q0-26 14-26t14 26z" fill="C" S/><path d="M-26 8q26 10 52 0" fill="none" stroke="#3a2b33" stroke-width="8" stroke-linecap="round"/><path d="M-26 8q26 10 52 0" fill="none" stroke="C" stroke-width="4" stroke-linecap="round"/>',
 boat:'<path d="M0-30v32M4-28q22 12 22 26H4z" fill="#fff" S/><path d="M-32 6h64l-12 20h-40z" fill="C" S/>',
 cat:'<path d="M-14 24q-6-30 14-30t14 30z" fill="C" S/><path d="M-14-24l6 6h16l6-6v20q-14 14-28 0z" fill="C" S/><circle cx="-5" cy="-10" r="2" fill="#222"/><circle cx="5" cy="-10" r="2" fill="#222"/>'
};
const thing=(id,c)=>things[id].replaceAll('fill="C"',`fill="${c}"`).replaceAll('stroke="C"',`stroke="${c}"`).replaceAll(' S',' '+ink);
// Places where the same object can stand twice, so the words matter.
export const corners=[
 {id:'tree',say:'in the tree',x:92,y:132},{id:'under',say:'under the tree',x:100,y:258},{id:'roof',say:'on the roof',x:320,y:66},{id:'door',say:'next to the door',x:404,y:226},
 {id:'water',say:'on the water',x:520,y:318,only:['boat','fish','ball','flower','box','hat']},{id:'front',say:'in front of the fence',x:556,y:216},{id:'path',say:'on the path',x:320,y:352}
];
export function yard(list){
 return {w:640,h:420,draw:(v={})=>`<svg viewBox="0 0 640 420" role="img" aria-label="Khu vườn có nhà, cây, ao và hàng rào" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="420" fill="#bfe6f7"/>${cloud(470,70)}<path d="M0 200Q300 170 640 196V420H0z" fill="#b5dc8a"/><path d="M280 420q-6-80 18-174h44q30 100 26 174z" fill="#f1dfb4"/>
  <path d="M232 122h180v128H232z" fill="#fff5e0" ${ink}/><path d="M212 126l108-62 112 62z" fill="#c96a4a" ${ink}/><rect x="298" y="166" width="46" height="84" fill="#a9713f" ${ink}/><circle cx="336" cy="210" r="3" fill="#ffe27a"/><rect x="248" y="150" width="34" height="34" fill="#c5e9f7" ${ink}/>
  ${tree(100,232,1.25)}<path d="M480 206h160M480 226h160M492 190v52M528 190v52M564 190v52M600 190v52M636 190v52" stroke="#a5713f" stroke-width="6"/><ellipse cx="520" cy="338" rx="108" ry="46" fill="#5dbbe0" ${ink}/>
  ${list.map(([id,at],i)=>{const c=corners.find(x=>x.id===at);return `<g transform="translate(${c.x} ${c.y})">${thing(id,v[i]?paint[v[i]]:'#ffffff')}</g>`;}).join('')}</svg>`,
  spots:list.map(([id,at])=>{const c=corners.find(x=>x.id===at);return {x:c.x-36,y:c.y-36,w:72,h:72,label:id+' '+c.say};})};
}
export const panel=(place,people)=>`<svg viewBox="0 0 640 420" role="img" aria-label="Tranh kể chuyện" xmlns="http://www.w3.org/2000/svg">${places[place]}${people.map(([o,x,y,k=1])=>typeof o==='string'?`<g transform="translate(${x} ${y}) scale(${2*k})">${things[o]?thing(o,'#f6cf3a'):extra[o]}</g>`:`<g transform="translate(${x} ${y}) scale(${1.35*k})">${person(o)}</g>`).join('')}</svg>`;
const extra={
 dog:'<path d="M-24 18v-14q0-10 12-10h20q2-14 14-12l10 8-4 6h-6v22h-7v-12h-20v12z" fill="#b9783f" '+ink+'/><path d="M-24 0q-10-6-8-16" fill="none" '+ink+'/><circle cx="17" cy="-10" r="2" fill="#222"/>',
 rain:Array.from({length:22},(_,i)=>`<path d="M${(i*37)%300-150} ${(i*53)%180-90}l-5 14" stroke="#3f83d8" stroke-width="3" stroke-linecap="round"/>`).join(''),
 sandcastle:'<path d="M-34 24v-24h12v-12h10v12h24v-12h10v12h12v24z" fill="#e2b868" '+ink+'/><path d="M0-4v-24l14 6-14 6" fill="#e2453c" '+ink+'/>',
 cake:'<path d="M-24 4h48v20h-48z" fill="#f7a8c4" '+ink+'/><path d="M-24 4q12 12 24 0 12 12 24 0" fill="#fff" '+ink+'/><path d="M0 4v-14" '+ink+'/><circle cy="-13" r="4" fill="#f6cf3a"/>',
 umbrella:'<path d="M0-26v44q0 8 8 6" fill="none" '+ink+'/><path d="M-32 0q32-46 64 0-16-8-32 0-16-8-32 0z" fill="#8f5fc4" '+ink+'/>',
 bag:'<path d="M-20-8h40l4 32h-48z" fill="#3f83d8" '+ink+'/><path d="M-10-8q10-20 20 0" fill="none" '+ink+'/>',
 rainbow:'<g fill="none" stroke-width="7"><path d="M-90 40a90 90 0 0 1 180 0" stroke="#e2453c"/><path d="M-82 40a82 82 0 0 1 164 0" stroke="#f6cf3a"/><path d="M-74 40a74 74 0 0 1 148 0" stroke="#4fae58"/><path d="M-66 40a66 66 0 0 1 132 0" stroke="#3f83d8"/></g>'
};
