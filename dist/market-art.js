const svg=(box,art)=>`<svg viewBox="0 0 ${box}" aria-hidden="true" stroke="#522d37" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
const goods=[
 '<path fill="#ffc236" d="M32 12C69 8 62 61 17 56Q2 54 12 39Q15 10 32 12"/><path d="M31 13Q14 18 12 5Q30 2 31 13" fill="#65c555"/><path d="M20 34Q22 24 31 21" stroke="#fff498" stroke-width="5"/>',
 '<path fill="#fc4656" d="M32 19C1 4 0 45 20 57Q27 60 32 56Q50 66 57 36Q60 8 32 19"/><path fill="#89cf39" d="M32 21L30 5Q34 14 49 4Q49 17 33 15"/><ellipse fill="#ffb49c" stroke="none" cx="20" cy="28" rx="4" ry="6"/>',
 '<path d="M5 36Q40 54 47 14L46 6L55 6Q65 48 27 56Q8 57 5 36" fill="#ffe448"/><path d="M9 41Q42 61 54 20" fill="none" stroke="#df841a"/>',
 '<circle cx="32" cy="35" r="24" fill="#ff8d18"/><path d="M33 15Q33 2 52 4Q47 18 33 15" fill="#6bd15c"/><path d="M16 31L22 23" stroke="#ffe381" stroke-width="6"/><path d="M42 43h1m-7 6h1m9-11h1"/>',
 '<path d="M18 26L4 16L6 47L18 38Q42 61 60 32Q44 3 18 26" fill="#42dfda"/><circle cx="46" cy="29" r="5" fill="white"/><path d="M37 21Q27 31 37 44M25 29L22 35" fill="none"/>',
 '<path fill="#fcaa7b" d="M6 28L30 13L57 27V52H6Z"/><path d="M7 42H56" stroke="white" stroke-width="6"/><path fill="#fff0db" d="M6 28L30 13L57 27Q54 39 41 31Q35 41 22 32Q10 40 6 28"/><circle fill="#f2374f" cx="31" cy="13" r="8"/>',
 '<path fill="#62cd56" d="M31 59Q13 59 10 44L31 50L52 44Q48 57 31 59"/>'+Array.from({length:6},(_,i)=>`<ellipse transform="rotate(${60*i} 32 27)" cx="32" cy="14" rx="10" ry="12" fill="#ff85ac"/>`).join('')+'<circle cx="32" cy="27" r="10" fill="#ffdf4a"/>',
 '<path d="M31 47Q62 46 52 58" fill="none"/><path d="M32 4L57 20L31 49L6 20Z" fill="#ff6758"/><path d="M32 4V48L6 20H57" fill="#ffdc25"/>'
];
export const product=i=>svg('64 64',goods[i]||'');
const colours=['#fa3844','#2482ff','#2ab663','#ffdf21'];
export function ferry(colour,n){
 return svg('160 105',`
 <ellipse cx="79" cy="94" rx="65" ry="6" opacity=".36" fill="#063953" stroke="none"/>
 <path fill="#fff9de" d="M31 72V44H114V73Z"/><path fill="#dc7241" d="M16 50Q75 0 130 50Z"/>
 <path stroke="#ffcd58" d="M40 42L68 31M56 43L72 32M95 43L79 31"/>
 <path d="M119 77V6" stroke-width="5"/><path d="M119 6Q133 1 154 9L147 31L119 27Z" fill="${colours[colour]}"/>
 ${Array.from({length:n},(_,i)=>`<g transform="translate(${n===1?72:52+i*39} 59)"><path d="M0-17V15"/><ellipse rx="12" ry="13" fill="#ff9d19"/><path d="M0-6V6" stroke="#fffcaf" stroke-width="9"/></g>`).join('')}
 <path fill="#88403a" d="M4 63Q69 84 155 63Q145 92 122 93H30Q9 86 4 63"/>
 <path d="M13 74Q68 91 146 74" fill="none" stroke="#ffc467" stroke-width="6"/>`);
}
export const hull=svg('380 85',`
 <ellipse cx="190" cy="73" rx="162" ry="9" fill="#054767" opacity=".52" stroke="none"/>
 <path d="M5 7Q170 38 375 7Q345 65 303 69H80Q34 66 5 7" fill="#7d3733" stroke-width="6"/>
 <path d="M14 18Q178 47 367 18L354 36Q182 59 26 36Z" fill="#fd9541"/>
 <path d="M53 51Q192 68 326 51" fill="none" stroke="#e28648" stroke-width="5"/>
 <g fill="#fffbc5"><ellipse cx="42" cy="29" rx="12" ry="8"/><ellipse cx="338" cy="29" rx="12" ry="8"/></g>
 <circle cx="38" cy="29" r="4"/><circle cx="342" cy="29" r="4"/>`);
export const shore=svg('600 180',`
 <path fill="#19776d" stroke="none" d="M0 70Q70 26 118 121L210 54L330 134L438 60L533 107L600 26V172H0Z"/>
 ${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${i*90} ${i%3*12})"><path fill="#fcd179" d="M4 137V87H77V137Z"/><path fill="${i%2?'#ae4644':'#346485'}" d="M-7 93L18 64H58L88 93Z"/><path fill="#573343" d="M13 137V110H31V137M46 104H65V118H46Z"/><path d="M12 137V156M68 137V156" stroke-width="6"/></g>`).join('')}
 <path d="M0 7Q150 77 300 13Q450 77 600 7" fill="none"/>
 ${Array.from({length:10},(_,i)=>`<g transform="translate(${30+i*60} ${[24,38,43,38,24][i%5]})"><path d="M0 0V26"/><ellipse cy="12" rx="10" ry="12" fill="${i%2?'#fc5045':'#ffd247'}"/></g>`).join('')}`);

// A passing sampan stays behind the stationary basket controls.
export const sampan=svg('200 100',`
 <g fill="none" stroke="#fffacc" opacity=".85"><path d="M2 80H32M10 88H56M46 95H132M127 90H192"/></g>
 <path d="M20 54Q58 9 92 61L91 70H22Z" fill="#ffd675"/><path d="M31 56Q57 22 82 56V68H31Z" fill="#743c3c"/>
 <path d="M101 62Q102 19 128 41L142 67" fill="#fc645c"/>
 <circle cx="115" cy="28" r="19" fill="#ffce90"/><path d="M93 25Q92 4 119 7L105 24V37Z" fill="#48233d"/>
 <circle cx="114" cy="29" r="2"/><circle cx="127" cy="28" r="2"/><path d="M117 37Q121 40 125 36" fill="none"/>
 <path d="M80 25L111 2L147 18Z" fill="#fce089"/><path d="M109 11L100 18" stroke="#cf8143"/>
 <path d="M8 52Q112 76 190 52L162 80H53Q27 76 8 52" fill="#91483e"/>
 <path d="M23 63Q110 83 177 63" fill="none" stroke="#f5a541" stroke-width="5"/>
 <g class="fm-oar"><path d="M128 51L167 90" stroke-width="5"/><path d="M147 73L157 68L177 87L164 97Z" fill="#fda45c"/></g>
 <path d="M111 48L131 52" stroke="#fbb988" stroke-width="8"/>`);
