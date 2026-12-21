import {aboard} from './twin-game.js';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const put=(x,y,k,art)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+art+'</g>';
const lamp='<path d="M0-23V30" stroke="#ffc85a" stroke-width="4"/><ellipse rx="15" ry="18" fill="#f54342" stroke="#ffcd57" stroke-width="2"/><ellipse rx="8" ry="18" fill="#ffab39"/><path d="M-9-17h18M-9 17h18" stroke="#ffe296" stroke-width="4"/>';
const lotus='<ellipse rx="33" ry="7" fill="#3bb693"/>'+repeat(5,i=>'<path transform="rotate('+(i*34-68)+')" d="M0 1Q-17-14 0-31Q17-14 0 1" fill="'+(i%2?'#ff86ad':'#ffd9bf')+'" stroke="#cf4372" stroke-width="2"/>');
const house='<path d="M-40-50H40V0H-40" fill="#963b40"/>'+repeat(3,i=>'<rect x="'+(i*25-32)+'" y="-43" width="14" height="32" rx="6" fill="#ffb643"/>')+
 '<path d="M-56-61Q-36-43 0-86Q36-43 56-61L40-47H-40Z" fill="#142440" stroke="#ffca76" stroke-width="4"/>';
function scenery(id){
 if(id===0)return put(135,205,1.18,house)+'<path d="M502 205Q445 178 493 94L457 90Q464 165 421 205" fill="#462345"/>'+
  repeat(12,i=>'<circle cx="'+(470+64*Math.cos(i))+'" cy="'+(93+36*Math.sin(i))+'" r="40" fill="'+(i%2?'#16415a':'#205868')+'"/>');
 if(id===1)return repeat(8,i=>put(28+78*i,205+i%3*6,1+i%2*.4,lotus));
 if(id===2)return repeat(5,i=>put(i*155,208,.7+i%3*.38,'<path d="M-60 0L-42-32L-33-99L-18-118L5-108L21-56L50 0Z" fill="#17495e"/><path d="M-41-44L-31-100L-19-115L-4-106L-20-96Z" fill="#468186"/>'));
 return repeat(7,i=>put(45+86*i,206,.8+i%3*.15,house));
}
const skies=[['#1e1955','#fe8359'],['#132b65','#cd77a0'],['#082c5a','#3dccca'],['#3c164a','#eb476c']];
export function river(id){
 const [night,dawn]=skies[id];
 return `<svg class="tw-water" viewBox="0 0 600 520" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="tw-sky" x2="0" y2="1"><stop stop-color="${night}"/><stop offset="1" stop-color="${dawn}"/></linearGradient>
 <linearGradient id="tw-river" x2="0" y2="1"><stop stop-color="#21718b"/><stop offset=".6" stop-color="#104470"/><stop offset="1" stop-color="#091d41"/></linearGradient></defs>
 <rect width="600" height="225" fill="url(#tw-sky)"/>
 ${repeat(36,i=>'<circle cx="'+(i*89%600)+'" cy="'+(i*43%173)+'" r="'+(i%3+1)/1.4+'" fill="#fff0cb"/>')}
 <g transform="translate(302 94)"><g class="tw-moon"><circle r="76" fill="#fff3a3" opacity=".13"/><circle r="54" fill="#fff4bd"/></g></g>
 <path d="M0 137L46 90L144 153L225 114L333 178L415 123L490 163L565 82L610 126V220H0" fill="#482955" opacity=".65"/>
 <path d="M0 175Q101 110 212 176T411 159T600 173V215H0" fill="#183552"/>
 ${scenery(id)}
 <rect y="206" width="600" height="314" fill="url(#tw-river)"/>
 ${repeat(18,i=>'<rect x="'+(260+16*Math.sin(i)-i*2)+'" y="'+(210+16*i)+'" width="'+(80+4*i)+'" height="7" rx="4" fill="#ffe297" opacity="'+(.5-i*.022)+'"/>')}
 ${repeat(47,i=>'<path d="M'+(i*173%600)+' '+(217+i*41%296)+'h'+(12+i%6*6)+'" stroke="#91f5da" opacity=".4" stroke-width="3" stroke-linecap="round"/>')}
 <path d="M-20 3Q110 118 225 8M375 8Q495 118 620 3" fill="none" stroke="#37203b" stroke-width="5"/>
 ${repeat(6,i=>put([30,101,174,426,499,570][i],i%3===1?80:60,.83,lamp))}
 <path d="M496 193V474" stroke="#ffe789" stroke-dasharray="7 7" stroke-width="4"/>
 ${put(496,165,1,'<circle r="29" fill="#c83c2f" stroke="#ffce58" stroke-width="6"/><circle r="21" fill="#ffdfa3"/><path d="M-11 0H11M0-11V11" stroke="#b54426" stroke-width="6"/>')}
 ${repeat(8,i=>put(17+84*i,499+i%3*9,.55+i%3*.23,lotus))}
 <g class="tw-prize">${repeat(8,i=>put(53+61*i,126+(i%3)*18,.65,lamp))}</g></svg>`;
}
const dragon='<path d="M61 1Q87-17 65-44L49-69L75-59L81-77L93-54L119-45L110-27L93-30L100-11L83 5Z" fill="#ffae28" stroke="#802243" stroke-width="4"/><path d="M79-37Q59-40 53-56L47-41L67-20" fill="#f44135"/><circle cx="89" cy="-48" r="8" fill="white"/><circle cx="92" cy="-47" r="5"/><path d="M105-37Q124-40 125-59" stroke="#ffe58b" fill="none" stroke-width="3"/>';
const child='<circle cy="-36" r="19" fill="#49233c"/><circle cy="-33" r="16" fill="#ffd1a0"/><path d="M-27-44L0-65L27-44Q0-38-27-44" fill="#fed274" stroke="#90462a" stroke-width="3"/><circle cx="-5" cy="-34" r="2.5"/><circle cx="7" cy="-34" r="2.5"/><path d="M-3-28q4 5 8 0" fill="none" stroke="#853332" stroke-width="2"/><path d="M-15 0Q-15-33 0-19Q15-33 15 0" fill="#ffbb27"/>';
export function ship(which,mask,lights){
 const cargo=lights.filter((_,i)=>aboard(mask,i)===!which);
 return `<svg class="tw-boat" viewBox="-135 -112 270 154" aria-hidden="true">
 <ellipse rx="116" ry="10" cy="24" fill="#52ebd0" opacity=".43"/>
 <path d="M-119-37Q-79-79 64-72" stroke="#fbc377" stroke-width="4" fill="none"/>
 ${cargo.map((_,i)=>put(-91+27*i,-62-12*Math.sin(i*.64),.8,'<g class="tw-cargo">'+lamp+'</g>')).join('')}
 ${put(-59,0,.86,child)}${put(-6,0,1,child)}
 <path d="M-118-20Q-37 5 102-16L71 18H-79Z" fill="${which?'#b12469':'#b33229'}" stroke="#ffca65" stroke-width="5"/>
 <path d="M-70 8H61" stroke="#ffec95" stroke-dasharray="5 7" stroke-width="6"/>
 ${which?put(86,-8,1.3,lotus):dragon}
 <path class="tw-oar" d="M-18-14L-57 25" stroke="#ffe091" stroke-width="7" stroke-linecap="round"/></svg>`;
}

export function bunting(flags){
 if(!flags.some(Boolean))return '';
 return '<div class="tw-prizes" role="img" aria-label="Đèn rước về sân: '+flags.filter(Boolean).join(', ')+'">'+
  flags.map((v,i)=>v?'<svg viewBox="-25 -28 50 64" aria-hidden="true">'+lamp+'<text y="6" text-anchor="middle" fill="#5c1031" font-size="18">'+['◈','✿','★','◒'][i]+'</text></svg>':'').join('')+'</div>';
}
