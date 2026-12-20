const roof='<path fill="#b54636" d="M-27-18Q-9-15 0-30Q9-15 27-18L19-10H-19Z"/><path fill="#ffe8a6" d="M-18-10H18V4H-18Z"/><path d="M-5 4V-7H5V4" fill="#69323b"/>';
const tree='<path d="M0 4Q-5-20 2-28" stroke="#88402c" stroke-width="4"/><path fill="#6cb746" d="M1-25Q-17-31-20-10Q-6-23 1-21Q11-36 21-14Q10-18 2-19Q2-38-10-36Z"/>';
const tower='<path fill="#fff1b6" d="M-13 4L-7-34H7L13 4Z"/><path fill="#c54136" d="M-11-6H11L9-16H-9ZM-12-35L0-44L12-35Z"/><path fill="#ffd849" d="M-6-34H6V-23H-6Z"/>';
const pink='<path fill="#ff9d97" d="M0 0Q-18 0-18-15L-7-11L0-24L7-11L18-15Q18 0 0 0Z"/>';
const sprouts='<path d="M-32 4q4-9 8 0q1-11 7-10l-5 12m10 0q-9-12-5-13l8 5q6-12 11-9l-10 18M7 5L1-6q8 0 9 4l6-9l-5 16M21 5l-4-9l8 5l6-10l-6 16" fill="#b6ed5b" stroke="#276236" stroke-width="2"/>';
const drum='<path fill="#bf4335" d="M-17-17Q-22-10-16 5H16Q22-10 17-17Z"/><ellipse cy="-17" rx="17" ry="7" fill="#ffdb75"/><path d="M-17-8H17M-16-1H16" stroke="#ffbc45" stroke-width="3"/>';
function landing(id){
 const lights=[sprouts,pink,drum,tower][id];
 return `<g transform="translate(200 411)" stroke="#503839" stroke-width="1.8">
 ${id===3?'<path fill="#ffdc67" opacity=".6" d="M0-28L-87-19V-6ZM0-28L87-19V-6Z"/>':''}
 ${[-1,1].map(side=>`<g transform="translate(${side*68} 23)"><ellipse rx="33" ry="9" fill="#f7be69"/>${lights}</g>`).join('')}
 ${Array.from({length:10},(_,i)=>`<circle cx="${i*18-81}" cy="${37+9*Math.sin(i*3)}" r="3.5" fill="#ffe564"/>`).join('')}</g>`;
}
// Mặt cắt minh hoạ. Vạch trắng giữ mực nước lúc đi.
function bridgeWater(delta,animate){
 const height=12+delta*2;
 return `<path d="M-44 20V-1M44 20V-1" stroke="#69323b" stroke-width="6"/>
 <rect x="-41" y="${20-height}" width="82" height="${height}" fill="#46e3fa" opacity=".87">
 ${animate?`<animate attributeName="height" from="12" to="${height}" dur="1.1s"/><animate attributeName="y" from="8" to="${20-height}" dur="1.1s"/>`:''}</rect>
 <path d="M-41 8H41" stroke="white" stroke-dasharray="5 5" stroke-width="2"/>
 <path d="M-47 20H47" stroke="#673b32" stroke-width="4"/>`;
}
function island(i,x,y,lit){
 return `<g transform="translate(${x} ${y})" stroke="#254946" stroke-linejoin="round" stroke-width="1.6">
 <ellipse cy="7" rx="66" ry="15" fill="#0b6977" stroke="#92eee2" stroke-width="3"/>
 <path d="M-58 6Q-56-9-30-9Q-17-26 22-13Q49-14 58 5Q22 24-58 6Z" fill="#ffd980"/>
 <ellipse cy="-3" rx="45" ry="10" fill="#96c759"/>
 <g transform="translate(-29 -3) scale(.78)">${tree}</g>
 ${[sprouts,pink,drum,roof,tower,junk][i]}
 <g transform="translate(31 0) scale(.7)">${i%2?pink:tree}</g>
 ${lit?'<path d="M37 3V-34L57-26L37-19" fill="#ff5648" stroke="#ffdf75" stroke-width="3"/>':''}</g>`;
}
export const junk=`<g stroke="#5c3433" stroke-width="2.4" stroke-linejoin="round">
 <path d="M-26 2Q-3 8 28 0L17 11H-17Z" fill="#eb7841"/><path d="M0 2V-34" stroke="#ffd55c"/>
 <path d="M-2-31Q-18-22-20-4L-2-1Z" fill="#fff3b7"/><path d="M3-25L20-4L3-2Z" fill="#ff7951"/>
 <path d="M-13-18L-3-16M-17-11L-3-9" stroke="#d68c56"/></g>`;
export const emblem='<svg viewBox="-32 -36 64 54" aria-hidden="true">'+junk+'</svg>';
const route=(a,b)=>`200,38 ${a?304:96},125 ${b?304:96},285 200,411`;
export function water(counts,s,move,blocked,id,change){
 const hub=!s;
 const [a,b]=s?.route??[null,null];
 const line=(points,color,width,dash='')=>`<polyline points="${points}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const path=route(a,b);
 const here=s?.leg===1?'200 411':'200 38';
 const back=s?.leg===2;
 return `<svg aria-hidden="true" viewBox="0 0 400 480" preserveAspectRatio="none">
 <defs><pattern id="ripples79" width="48" height="30" patternUnits="userSpaceOnUse"><path d="M0 6q12-8 24 0t24 0M15 20q8-5 16 0" fill="none" stroke="#dcfff1" opacity=".21" stroke-width="2"/></pattern></defs>
 <rect width="400" height="480" fill="url(#ripples79)"/>
 ${[0,1].map(i=>`<g transform="translate(${400*i} 0) scale(${i?-1:1} 1)">
 <path d="M0 0H112L85 23L32 35L15 143L34 193L10 309L43 390L97 424L136 480H0" fill="#ebc67b" stroke="#96f2d0" stroke-width="6"/>
 <path d="M0 0H90L20 31L0 119M0 339L43 419L116 480H0" fill="#337961"/>
 <g transform="translate(27 40)">${tree}</g><g transform="translate(48 445)">${tree}</g></g>`).join('')}
 ${hub?line('96,71 304,71 96,224 304,224 96,377 304,377','#ffefab',4,'5 10'):
 [0,1].map(i=>[0,1].map(j=>line(route(i,j),'#d4fff2',2,'5 7')).join('')).join('')+
 (a!==null&&b!==null?line(path,'#174957',10)+line(path,'#ffda68',6):'')}
 ${hub?counts.map((n,i)=>island(i,i%2?304:96,67+153*Math.floor(i/2),n)).join(''):
 island(2,200,38,true)+island([0,1,2,4][id],200,411,s.leg)+(s.leg?landing(id):'')+[0,1,2,3].map(i=>{
 const x=i%2?304:96,y=i<2?125:285;
 const on=s.route[i>>1]===i%2;
 return `<g transform="translate(${x} ${y})">${bridgeWater(s.leg?change:0,move&&!back)}<path d="M-49 7Q0-43 49 7" fill="none" stroke="#512e36" stroke-width="15"/>
 <path d="M-49 4Q0-46 49 4" fill="none" stroke="${on?blocked===(i>>1)?'#ff6657':'#ffe263':'#ffd7a4'}" stroke-width="8"/>
 ${on?'<circle r="8" fill="#ffe263" stroke="#663426" stroke-width="3"/>':''}</g>`;
 }).join('')}
 ${hub?`<g transform="translate(200 160)">${junk}</g>`:`<g transform="translate(${move?"0 0":here})">${move?
 `<animateMotion dur="2.3s" fill="freeze" path="M${(back?path.split(' ').reverse().join(' '):path).replaceAll(' ',' L')}" additive="replace"/>`:''}${junk}</g>`}
 </svg>`;
}
