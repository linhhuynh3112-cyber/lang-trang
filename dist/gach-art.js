const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const palette=[['#276f77','#ffcb70'],['#533967','#fb9a75'],['#a44341','#ffcb66'],['#2c4776','#9cd9cb']];
const lantern='<path d="M0 0v65" stroke="#ffbf5c" stroke-width="4"/><ellipse cy="31" rx="18" ry="22" fill="#d42f37" stroke="#852239" stroke-width="3"/><ellipse cy="31" rx="9" ry="21" fill="#ffa932"/><path d="M-10 8h20M-10 54h20" stroke="#fff99f" stroke-width="5"/>';
export function gate(id,win){
 const [sky,sun]=palette[id];
 return `<svg class="gh-gate" aria-hidden="true" viewBox="0 0 600 175">
 <defs><linearGradient id="gh-sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${sun}"/></linearGradient></defs>
 <rect x="-400" width="1400" height="175" fill="url(#gh-sky)"/>
 <circle cx="412" cy="73" r="51" fill="#fff3be"/>
 <path d="M-200 80Q-25 34 92 108L182 60L266 110L374 90L480 128L562 41L781 120V190H-200" fill="#194c59"/>
 ${[0,600].map((x,i)=>`<g transform="translate(${x} 0) scale(${i?-1:1} 1)">
 <path d="M88 155v-92h110v92" fill="#b54735" stroke="#4b2431" stroke-width="8"/>
 <path d="M99 95h88v60H99" fill="#ffce69"/><path d="M118 158v-42q23 -34 47 0v42" fill="#562431"/>
 <path d="M36 53Q91 91 139 17Q181 83 244 54L212 90H67Z" fill="#183444" stroke="#ffbf55" stroke-width="6"/>
 ${repeat(6,j=>`<ellipse cx="${j*27}" cy="${165-j%3*12}" rx="34" ry="25" fill="${j%2?'#427e54':'#075950'}"/>`)}
 <path d="M0 20Q72 33 50 175M48 26Q88 27 102 46M43 90Q22 61 2 74" fill="none" stroke="#44322a" stroke-width="11"/>
 ${repeat(11,j=>`<circle cx="${j*47%114-14}" cy="${j*31%80-13}" r="32" fill="${['#144d44','#237455','#729f46'][j%3]}"/>`)}
 <g transform="translate(52 54)">${lantern}</g><g transform="translate(202 78) scale(.72)">${lantern}</g></g>`).join('')}
 <path d="M0 0Q300 62 600 0" stroke="#3d1b32" stroke-width="4" fill="none"/>
 ${repeat(9,j=>`<path transform="translate(${110+j*47} ${29-1.18*(j-4)**2})" d="M-17 0h34L0 32Z" fill="${['#ffc85b','#e9563d','#76d7ba'][j%3]}" stroke="#f9eb9d" stroke-width="2"/>`)}
 <g class="gh-cat" stroke="#522338" stroke-width="5" stroke-linejoin="round">
 <path d="M249 146L254 64L282 87Q300 81 318 87L351 62L352 132Q354 166 306 165Q250 168 249 146" fill="#ffeabb"/>
 <path d="M255 102L258 73L284 93Q271 117 255 102" fill="#e47c38" stroke="none"/>
 <path d="M313 92L348 69L349 116Q322 124 313 92" fill="#725063" stroke="none"/>
 <path d="M270 125q6 -12 13 0m34 0q6 -12 13 0M288 139q6 9 12 0q6 9 12 0" fill="none" stroke-linecap="round"/>
 <path d="M297 134h6l-3 3Z"/><path d="M261 134h10m56 0h10" stroke="#ff8977" stroke-width="8"/>
 <path d="M244 158q-2 -21 19 -10l4 16h-21Zm89 6q3 -27 23 -12v12Z" fill="#fff0cb"/></g>
 ${win?repeat(22,j=>`<path class="gh-flower" transform="translate(${(j*83)%600} ${(j*31)%130+13})" d="M0 -14L4 -3L13 0L4 4L0 15L-4 3L-14 0L-4 -4Z" fill="#fff799" style="animation-delay:${j*.043}s"/>`):''}
 </svg>`;
}
export const fish=`<svg viewBox="0 0 100 85" aria-hidden="true">
 <ellipse cx="48" cy="50" rx="46" ry="29" fill="none" stroke="#9df3ce" stroke-width="3"/>
 <g class="gh-fish"><path d="M27 42Q0 12 9 46L5 66L29 53Q72 82 86 39Q63 17 27 42" fill="#fff4cb" stroke="#154457" stroke-width="3"/>
 <path d="M29 43q17 -27 29 7l-17 8m20 -26q15 -4 22 9l-18 12Z" fill="#ef512d"/><circle cx="71" cy="40" r="4" fill="#132942"/></g>
 <path d="M14 21Q19 -6 49 15L32 19L51 25Q20 42 14 21" fill="#a0d86a"/></svg>`;
export function glaze(k,id){
 const [bg,fg]=[['#195c7a','#8ff3d3'],['#a33449','#ffbd68'],['#186456','#ffd65c']][k];
 return `<svg aria-hidden="true" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/>
 <path d="M0 0Q44 0 50 31Q56 0 100 0Q100 47 70 50Q100 56 100 100Q56 100 50 69Q43 100 0 100Q0 56 30 50Q0 44 0 0" fill="none" stroke="${fg}" stroke-width="4"/>
 ${repeat(4+id,j=>`<path transform="rotate(${j*360/(4+id)} 50 50)" d="M50 50Q18 29 50 12Q82 29 50 50" fill="${fg}" stroke="#fff0c2" stroke-width="3"/>`)}
 <circle cx="50" cy="50" r="12" fill="#f78c38" stroke="#fff5c7" stroke-width="5"/></svg>`;
}
