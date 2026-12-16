import {rows} from './kite-route.js';

const sails=[
 '<path fill="#ff6243" d="M49 75L19 99L50 95L80 99Z"/><path d="M50 5Q8 20 34 72L50 86L67 72Q92 20 50 5" fill="#ff603b"/><path fill="#ffd058" d="M27 44Q50 60 73 44L78 58Q50 78 22 58Z"/><circle cx="39" cy="30" r="8" fill="white"/><circle cx="61" cy="30" r="8" fill="white"/><path d="M37 30h4m18 0h4" stroke-width="7"/>',
 '<path fill="#ffad23" d="M48 41Q1 -14 4 28Q6 48 26 54Q-2 92 32 82L50 65Q76 99 89 76L75 54Q102 32 94 10Q76 4 52 41Z"/><path d="M50 28V77M30 21L50 44L75 18" fill="none"/><g fill="#e34361"><circle cx="24" cy="32" r="9"/><circle cx="76" cy="32" r="9"/></g>',
 '<path fill="#40cfc1" d="M50 26L4 6L13 40L42 56L29 91L50 78L71 91L58 56L87 40L96 6Z"/><path fill="#fff3bb" d="M48 6L62 25L53 68L36 31Z"/><path d="M14 23L33 37M86 23L67 37M50 19L52 19"/>',
 '<path fill="#6be0a7" d="M19 12L42 29L61 29L84 10L78 43L91 65L66 58L54 84L30 64L7 68L22 43Z"/><path d="M24 38L46 46L29 50ZM76 38L54 46L71 50Z" fill="white"/><path fill="#ff9443" d="M30 60Q50 48 70 60L50 86Z"/><path d="M24 62Q-3 52 7 31M73 62Q99 50 91 33" fill="none"/>'
];
export const sail=i=>`<svg viewBox="0 0 100 128" aria-hidden="true" stroke="#432749" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
 <g fill="none" stroke-width="5" class="kd-tail"><path stroke="#ffec79" d="M50 55Q92 99 37 103T14 124"/><path stroke="#f85447" d="M43 60Q77 87 33 97T25 123"/></g>${sails[i]}</svg>`;
export const sky=`<svg class="kd-hills" viewBox="0 0 500 220" preserveAspectRatio="none" aria-hidden="true">
 <path fill="#43538a" opacity=".36" d="M0 100L70 19L94 21L162 85L231 6L250 10L314 70L342 53L380 80L450 22L500 66V220H0Z"/>
 <path fill="#185173" opacity=".65" d="M0 128Q66 51 153 113T330 119T500 70V220H0Z"/>
 <path fill="#146864" d="M0 128Q99 76 221 143Q340 196 500 112V220H0Z"/>
 <path fill="#ffe685" d="M0 157Q67 110 220 169T500 141V220H0Z"/>
 <path fill="#63bfbf" d="M176 220Q355 190 238 172Q170 160 220 143Q200 161 279 170Q410 188 317 220Z"/>
 <path fill="#263556" d="M0 135L74 150V121L48 118L103 90L158 118L133 121V161L217 192L0 220ZM330 220L500 145V220Z"/>
 <path fill="#ffc65b" d="M86 128H98V143H86ZM109 128H121V143H109Z"/>
 </svg>`;
export function course(run,path,report){
 const lanes=rows(path);
 const points=[[6,54],...lanes.map((r,j)=>[19+j*31,r?69:30])];
 const end=points.map(p=>p.slice());
 if(report?.stop>=0){
  const k=report.stop;
  end.length=k+2;
  end[k+1]=end[k].map((v,i)=>v+(points[k+1][i]-v)*report.fraction);
 }
 const marks=run.pairs.map((pair,j)=>pair.map((n,r)=>{
  const chosen=lanes[j]===r;
  return `<button data-gate="${j*2+r}" aria-pressed="${chosen}" aria-label="Chặng ${j+1} ${r?'dưới':'trên'}, ${n} mét" style="left:${points[j+1][0]}%;top:${r?69:30}%">
  <span>${chosen?'✓ ':''}${n} m</span></button>`;
 }).join('')).join('');
 const line=p=>p.map(x=>x.join(',')).join(' ');
 return {end,html:`<svg class="kd-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <polyline points="${line(points)}" stroke="#493257" stroke-width="2.2"/>
 <polyline points="${line(end)}" stroke="#fff4ab" stroke-width="1.15" stroke-dasharray="${report?'none':'2 1'}"/></svg>
 ${marks}${lanes.map((_,j)=>`<b style="left:${points[j+1][0]}%">${run.gust===j?'↝ Gió ':''}${j+1}</b>`).join('')}`};
}
