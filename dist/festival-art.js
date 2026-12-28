import {headOnly,wordmark} from './logo.js';
export const item=i=>'<i aria-hidden="true" class="fair-icon item-'+i+'"></i>';
export function motes(n=24){
 return '<div class="motes" aria-hidden="true">'+Array.from({length:n},(_,i)=>
  '<i style="left:'+((i*39)%99)+'%;top:'+((i*67)%98)+'%;animation-delay:-'+(i*.61)+'s"></i>').join('')+'</div>';
}
export function logo(){
 return `<h1 class="fair-logo village-logo" aria-label="Làng Trạng">${headOnly()}${wordmark()}<span>Từ học trò thành Trạng</span></h1>`;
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
