export const item=i=>'<i aria-hidden="true" class="fair-icon item-'+i+'"></i>';
export function motes(n=24){
 return '<div class="motes" aria-hidden="true">'+Array.from({length:n},(_,i)=>
  '<i style="left:'+((i*39)%99)+'%;top:'+((i*67)%98)+'%;animation-delay:-'+(i*.61)+'s"></i>').join('')+'</div>';
}
export function logo(){
 const rice=Array.from({length:6},(_,i)=>`<g transform="translate(${49-i*6} ${185-i*10}) rotate(${-46+i*6})">
 <ellipse rx="4" ry="10" transform="translate(-5 -7) rotate(-40)"/><ellipse rx="4" ry="10" transform="translate(6 -11) rotate(34)"/></g>`).join('');
 return `<h1 class="fair-logo" aria-label="Làng Trạng">
 <svg aria-hidden="true" viewBox="0 0 500 312" fill="none">
 <defs>
 <linearGradient id="sunny" x2="0" y2="1"><stop stop-color="#fffec7"/><stop offset=".4" stop-color="#ffe961"/><stop offset="1" stop-color="#ffac16"/></linearGradient>
 <linearGradient id="pearl" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#fff0b2"/></linearGradient>
 <g id="ear" fill="#ffe25d" stroke="#90411b" stroke-width="2"><path d="M66 204Q30 169 18 134" stroke-width="6"/>${rice}</g>
 <g id="title" font-weight="800" text-anchor="middle" letter-spacing="-5" stroke-linejoin="round" paint-order="stroke">
  <text x="245" y="104" font-size="131">Làng</text>
  <text x="245" y="214" font-size="150">Trạng</text>
 </g>
 </defs>
 <use href="#ear"/><use href="#ear" transform="translate(500) scale(-1 1)"/>
 <use href="#title" stroke="#fff3af" stroke-width="27" y="5"/>
 <use href="#title" stroke="#102f43" stroke-width="21" y="7"/>
 <use href="#title" stroke="#104658" stroke-width="20"/>
 <use href="#title" stroke="#c86b18" stroke-width="6" y="4"/>
 <g font-weight="800" text-anchor="middle" letter-spacing="-5">
 <text x="245" y="104" font-size="131" fill="url(#pearl)">Làng</text>
 <text x="245" y="214" font-size="150" fill="url(#sunny)">Trạng</text></g>
 <g stroke="#7e311f" stroke-linejoin="round" stroke-width="4">
 <path d="M105 264L46 268L64 288L50 310L136 299L364 299L450 310L436 288L454 268L395 264" fill="#b62924"/>
 <path d="M92 252Q250 237 408 252L405 301Q250 288 95 301Z" fill="#e94429"/>
 <path d="M97 256Q250 241 403 256M99 296Q250 284 401 296" stroke="#ffb539" stroke-width="3"/>
 </g>
 <text x="250" y="281" font-size="26" font-weight="800" letter-spacing="2" fill="#fff8cf" text-anchor="middle">HỘI ĐÈN TRĂNG</text>
 </svg></h1>`;
}
export function speaker(on){
 return `<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="${on?'M16 8q4 4 0 8m3-11q7 7 0 14':'M16 10l5 5m0-5-5 5'}"/></svg>`;
}
export function toggleChimes(audio){
 const on=!audio.mix.muted&&audio.mix.feedback.on;
 if(!on&&audio.mix.muted)audio.update('muted','on',false);
 audio.update('feedback','on',!on);
}
export function soundButton(audio){
 const on=!audio.mix.muted&&audio.mix.feedback.on;
 return `<button class="fair-round" type="button" data-act="chimes" aria-label="Âm hiệu" aria-pressed="${on}" title="Âm hiệu">${speaker(on)}</button>`;
}
export const skiff=`<div class="skiff" aria-hidden="true"><div>${item(6)}
<svg viewBox="0 0 154 65" fill="none" stroke-linejoin="round">
 <ellipse cx="77" cy="50" rx="64" ry="10" fill="#073153" opacity=".55"/>
 <path d="M10 50Q60 71 144 48M3 43L25 48M121 53L152 45" stroke="#acf8ff" stroke-width="3" stroke-linecap="round"/>
 <path d="M5 5Q79 32 149 5Q128 47 108 48H46Q23 46 5 5Z" fill="#a94728" stroke="#572333" stroke-width="4"/>
 <path d="M7 5Q77 32 147 5M28 32Q78 47 126 32" stroke="#ffc050" stroke-width="6"/>
 <path d="M48 10L109 43" stroke="#673221" stroke-width="7"/><path d="M50 9L107 40" stroke="#ffd676" stroke-width="3"/>
 <path d="M98 40L104 30L138 44L129 57Z" stroke="#64311c" fill="#e79038" stroke-width="3"/></svg></div></div>`;
