const svg=(box,art)=>`<svg aria-hidden="true" viewBox="0 0 ${box}" fill="#ffcf54" stroke="#461c32" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">${art}</svg>`;
const lotus='<path d="M0 0Q-23 2-25-17Q-12-18 0-6Q12-18 25-17Q23 2 0 0" fill="#ef4479"/><path fill="#ffabd2" d="M0 0Q-18-9 0-30Q18-9 0 0"/>';
const lantern='<path d="M0-37V30M-5 27h10" stroke="#ffd855"/><rect x="-9" y="-22" width="18" height="44"/><ellipse rx="19" ry="18" fill="#ff412d"/><ellipse rx="10" ry="18" fill="#ff9132" stroke="#ffe786"/><path stroke="#fffab4" d="M0-11V11"/>';
export const theatre=svg('500 300',`
 <circle cx="405" cy="53" r="37" fill="#fff2ac" stroke="none"/>
 <path d="M0 132Q67 34 137 131L245 86L393 110Q450 55 500 96V207H0" fill="#245572" stroke="none"/>
 <path d="M81 98H419V198H81Z" fill="#692032"/>
 <path d="M125 105H375V195H125Z" fill="#201530"/>
 <path d="M122 107H378Q367 133 338 129Q303 154 250 127Q197 154 162 129Q133 133 122 107" fill="#db3941" stroke="#ffc25c"/>
 ${[90,136,364,410].map(x=>`<g transform="translate(${x} 103)"><rect width="16" height="100" fill="#db4124"/><path stroke="#ffc24a" d="M3 6V94M-3 13H20M-3 83H20"/></g>`).join('')}
 ${[[250,42,.61],[250,86,1]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-211-35Q-171-4-113-36H113Q171-4 211-35L186 16Q0 35-186 16Z" fill="#9a252e"/><path fill="#0a786a" d="M-224-40Q-180 0-110-41H110Q180 0 224-40Q190 35 0 13Q-190 35-224-40"/>${Array.from({length:19},(_,i)=>`<path d="M${(i-9)*12} -30l${(i-9)*6} 35" stroke="#36baa1"/>`).join('')}<path d="M-221-40Q-192 39 0 14Q192 39 221-40" fill="none" stroke="#ffc342" stroke-width="8"/></g>`).join('')}
 <g transform="translate(250 83)">${lotus}</g>
 <path d="M0 193H500V300H0Z" fill="#067b8a" stroke="none"/>
 ${[0,1,2,3,4].map(i=>`<path fill="none" stroke="#53e1cb" opacity=".62" d="M0 ${203+i*21}q25 6 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0"/>`).join('')}
 ${[54,446].map(x=>`<g transform="translate(${x} 130)">${lantern}<g transform="translate(0 138)">${lotus}</g></g>`).join('')}`);
export function doll(i){
 const colour=['#f9f1cc','#69ce58','#5dd5b5'][i];
 return svg('120 130',`<g fill="${colour}">
 ${i===2?'<path fill="#985431" d="M29 62Q-11 78 15 119H52Z"/><path d="M16 77L26 89L10 99M27 89L27 112" stroke="#ffb941" fill="none"/>':''}
 <path d="M26 124Q20 59 58 55Q98 56 95 124Z" fill="${['#2974c1','#63bf36','#ce3b31'][i]}"/>
 <path d="M35 77L85 108L80 117L29 87Z" fill="#ffcf44"/>
 <path d="M31 83L18 93Q1 77 7 100Q14 116 35 99M87 85L102 88Q114 68 115 91Q117 108 89 103"/>
 <path d="M15 47C15 3 103 3 104 47Q109 79 60 79Q9 79 15 47"/>
 ${i===1?'<circle cx="36" cy="26" r="17"/><circle cx="84" cy="26" r="17"/>':'<path d="M19 24L60 2L106 24Q60 32 19 24" fill="#ffce65"/>'}
 </g>${[37,83].map(x=>`<g transform="translate(${x} ${i===1?27:44})"><circle r="8" fill="#351527"/><circle cx="-2" cy="-3" r="3" fill="white" stroke="none"/><ellipse cy="${i===1?27:14}" rx="8" ry="4" fill="#ff8c80" stroke="none"/></g>`).join('')}
 ${i===0?'<path d="M40 57Q60 42 80 57Q60 81 40 57Z"/>':'<path d="M48 56Q60 70 72 56" fill="#f54058"/>'}
 <path stroke="#9affef" d="M5 122Q25 117 57 122T115 122" fill="none" stroke-width="5"/>`);
}
export const props=[
 svg('120 100','<path d="M18 36V80Q60 99 102 80V36" fill="#c62232"/><path d="M21 46L40 78L60 48L80 78L99 46" stroke="#ffda5b" fill="none"/><ellipse cx="60" cy="37" rx="42" ry="14"/><g class="beat"><path d="M8 4L51 33" stroke-width="7"/><circle cx="51" cy="33" r="8" fill="#f64d33"/></g>'),
 svg('120 100','<path d="M2 46Q60 68 118 46L98 82H22Z" fill="#b44926"/><path stroke="#ffdf6e" d="M15 59Q60 74 105 59" fill="none"/><path class="beat" d="M81 31L97 84L112 90L106 69Z"/>'),
 svg('120 100',`<g transform="translate(60 54) scale(1.4)">${lantern}</g>`)];
