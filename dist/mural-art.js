// Tranh giấy vẽ riêng cho bốn phố. Mỗi nhân vật mang được mọi đạo cụ.
const line='#45243a';
const ink='stroke="'+line+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="3"';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const skin='#ffcb94',gold='#ffcd57',red='#e54c39';
const paint=(d,c)=>`<path d="${d}" fill="${c}" ${ink}/>`;
function backdrop(id){
 const [top,low]=[['#54c1cc','#ffec99'],['#da6570','#ffe197'],['#488ac0','#ffb691'],['#36224f','#ec6770']][id];
 return `<defs><linearGradient id="mu-sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs>
 <path fill="url(#mu-sky)" d="M-240-320H700V248H-240Z"/>
 <circle cx="104" cy="71" r="56" fill="#fff6bc" opacity=".27"/><circle cx="104" cy="71" r="41" fill="#ffefab"/>
 ${repeat(3,j=>`<path transform="translate(${j*193-70} ${40+j%2*46})" fill="#fff4c5" opacity=".75" d="M0 0Q0-18 35-13Q49-43 72-13Q94-15 108 0Z"/>`)}
 <path fill="#4c6373" d="M-160 216Q-49 0 87 160Q154 72 230 160Q356 27 578 197V280H-160Z"/>
 ${repeat(6,i=>`<g transform="translate(${i*101-90} ${166+i%2*16})">
 ${paint('M0 0H96V74H0Z','#af4836')}
 ${paint('M-18-9Q3 0 22-22H74Q92 0 114-9L96 10H0Z','#175360')}
 <path d="M-5-4Q10 0 24-16H72Q91 0 103-4" stroke="#eab64c" stroke-width="4" fill="none"/>
 ${repeat(4,k=>`<rect x="${10+21*k}" y="20" width="14" height="33" rx="6" fill="#ffcd57"/>`)}</g>`)}
 <path d="M-240 237H700V620H-240Z" fill="#137477"/>
 ${repeat(22,i=>`<path d="M${i*83%440} ${242+i*7%45}h24" stroke="#ffc168" stroke-width="3"/>`)}
 <path d="M-240 292H700V660H-240Z" fill="#bf603c"/><path d="M-240 295H700M-240 340H700M-240 410H700M30 295L-70 420M410 295L510 420" stroke="#f7ad61" stroke-width="6"/>
 ${[-1,1].map(k=>`<g transform="translate(${220+215*k} 0) scale(${k} 1)">
 <path d="M0-100V300M-12 5L-69 34V70" stroke="#522e39" stroke-width="13" fill="none"/>
 ${repeat(4,j=>`<circle cx="${16-j*14}" cy="${j*24-70}" r="52" fill="${j%2?'#11605a':'#238064'}"/>`)}
 <path d="M-69 47V122" stroke="#ffba39" stroke-width="6"/><ellipse cx="-69" cy="76" rx="22" ry="25" fill="#e54c39" ${ink}/><ellipse cx="-69" cy="76" rx="10" ry="23" stroke="#ffe488" fill="none" stroke-width="3"/>
 </g>`).join('')}`;
}
export function prop(i){
 return [
 `${paint('M-47 1H47L41 47Q0 59-41 47Z',red)}
 <ellipse rx="48" ry="15" fill="#ffe1a3" ${ink}/><path d="M-39 24H39" stroke="#ffde78" stroke-width="7" stroke-dasharray="6"/>
 <g class="mu-hit"><path d="M-44 2L-9-5M44 2L9-5" stroke="#46243a" stroke-width="8"/><path d="M-44 2L-9-5M44 2L9-5" stroke="#ffcf58" stroke-width="4"/></g>`,
 `<path d="M44 0L117-90" stroke="#613343" stroke-width="6"/><g transform="translate(34 0)"><g class="mu-star"><circle cx="83" cy="-90" r="39" fill="#ff9e48" ${ink}/>
 ${paint('M83-133L94-104L124-103L100-84L109-55L83-72L57-55L66-84L42-103L72-104Z',red)}
 <circle cx="83" cy="-90" r="10" fill="#fff499"/></g></g>`,
 `<path d="M44 0Q140-36 116-156" fill="none" stroke="#fff5c6" stroke-width="3"/>
 <g transform="translate(20 0)"><g class="mu-kite">${paint('M96-193L144-161L96-126L48-161Z',gold)}
 ${paint('M96-193V-126L48-161Z','#ff6845')}<path d="M96-126q40 20 19 49t21 40" stroke="#be274c" stroke-width="7" fill="none"/></g></g>`,
 `<g class="mu-fan">${paint('M38 14L-12-38Q27-99 104-41Z','#fc7281')}
 ${repeat(7,j=>`<path d="M38 14l${j*16-47} ${-48-Math.sin(j*.52)*21}" stroke="#ffe58c" stroke-width="3"/>`)}
 <circle cx="41" cy="-37" r="9" fill="#fff4b7"/></g>`
 ][i];
}
export function actor([p,a]){
 const coat=['#ffc43c','#f95360','#358adb','#1c9887'][p];
 return `<ellipse rx="87" ry="13" cy="3" fill="#632839" opacity=".48"/>
 ${[-1,1].map(k=>`<g transform="scale(${k} 1)">${paint('M6-49H36V-16Q60-11 44 0H9Z','#352742')}</g>`).join('')}
 ${paint('M-51-27L-37-107Q0-127 37-107L51-27Q0-16-51-27Z',coat)}
 ${paint('M-27-108L0-77L27-108Z','#fff2b9')}
 <path d="M0-79V-31" stroke="#6c3041" stroke-width="3"/>
 <g class="mu-head">
 ${p===1?'<circle cx="-56" cy="-181" r="26" fill="#361e37"/><circle cx="56" cy="-181" r="26" fill="#361e37"/>':''}
 <ellipse cy="-159" rx="73" ry="65" fill="#362138" ${ink}/>
 ${paint('M-59-169Q-51-200-14-184Q1-159 29-170L24-184L59-163Q79-94 0-95Q-79-94-59-169Z',skin)}
 ${[-1,1].map(k=>`<g transform="scale(${k} 1)"><ellipse cx="26" cy="-142" rx="9" ry="14" fill="#301d37"/><circle cx="24" cy="-148" r="4" fill="white"/><ellipse cx="42" cy="-124" rx="10" ry="6" fill="#ff8a71"/></g>`).join('')}
 ${paint('M-10-121Q0-116 10-121Q0-99-10-121Z',red)}
 ${[paint('M0-215Q-49-245-16-243L0-224Q31-257 30-228Z','#8dc440'),'<circle cx="53" cy="-182" r="14" fill="#ff7478"/><circle cx="53" cy="-182" r="6" fill="#ffe484"/>',paint('M-72-188Q0-209 72-188L69-177Q0-194-69-177Z','#3cbded'),paint('M-100-183L0-247L100-183Q0-165-100-183Z','#ffdc87')][p]}</g>
 ${[-1,1].map(k=>`<g transform="scale(${k} 1)">${paint('M34-101Q56-105 63-68L42-60L26-85Z',coat)}<circle cx="44" cy="-65" r="14" fill="${skin}" ${ink}/></g>`).join('')}
 <g transform="translate(0 -67)">${a==null?"":prop(a)}</g>`;
}
export function picture(id,pair,prints){
 const cast=pair?`<g transform="translate(196 328)">${actor(pair)}</g>`:
 prints.map((p,i)=>`<g transform="translate(${66+i*101} ${i%2?324:285}) scale(.45)" opacity="${p?1:.42}">${actor(p||[i,i])}</g>`).join('');
 return `<svg aria-hidden="true" viewBox="0 0 440 370" overflow="visible">${backdrop(id??3)}${cast}</svg>`;
}
