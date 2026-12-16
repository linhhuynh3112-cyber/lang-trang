const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const pos=(h,r)=>[180+r*Math.sin(h*Math.PI/6),180-r*Math.cos(h*Math.PI/6)];
const ray=(h,r)=>'M180 180L'+pos(h,r).join(' ');
const islands=[
 '<ellipse rx="32" ry="23" fill="#527631"/><ellipse cy="-4" rx="31" ry="22" fill="#96ce4a"/><path d="M0 8Q-25 5-20-12L-8-7Q-8-18 0-24Q8-17 8-7L20-12Q25 5 0 8" fill="#ff86a6"/><ellipse rx="7" ry="4" fill="#ffdb54"/>',
 '<ellipse rx="30" ry="17" fill="#ffd086"/><path d="M-4 5Q5-7 1-22" stroke="#883e29" stroke-width="7"/><path d="M1-22q-20-16-29 9l24-6q-16 3-11 21l17-19q5 14 22 16L7-21l23 4Q25-34 7-26L-5-41Z" fill="#6dd563"/>',
 '<path d="M-26 16H27V-2H-26" fill="#be692e"/><path d="M-20 8V-16H21V8" fill="#ffdb7f"/><path d="M-30-8L-11-28H17L30-8Z" fill="#ed6336"/><path d="M-8 8V-5H5V8" fill="#602b32"/>',
 '<circle r="26" fill="#fff4aa"/><path d="M-32 7Q-32-5-17 0Q-10-17 4-6Q6-14 17-12Q32-9 32 7Z" fill="#ba9ef7"/>'
];
export const beacon=`<svg aria-hidden="true" viewBox="0 0 40 48"><path d="M20 0V48" stroke="#ffcd67" stroke-width="4"/><path d="M10 6H30V40H10" fill="#ffa93b"/><ellipse cx="20" cy="23" rx="19" ry="15" fill="#e94731" stroke="#ffda74" stroke-width="2"/><ellipse cx="20" cy="23" rx="10" ry="15" fill="#ff9b38"/><path d="M20 12L27 23L20 34L13 23Z" fill="#fff7a4"/></svg>`;
export function lagoon(task,port,point,hint,landed,button,cloth){
 const {start,sign,buoys}=task,chosen=buoys[point],heading=chosen?.hour??start;
 const angle=heading*30,arc=chosen?`M${pos(start,87).join(' ')} A87 87 0 0 ${sign===1?1:0} ${pos(heading,87).join(' ')}`:'';
 const [x,y]=pos(heading,90);
 return `<div class="pt-sea">
 <svg aria-hidden="true" viewBox="0 0 360 360">
 ${repeat(4,i=>`<g transform="translate(${i%2?325:35} ${i<2?38:325}) scale(.86)" stroke="#293748" stroke-width="2" stroke-linejoin="round">${islands[(port+(i===2?1:0))%4]}</g>`)}
 <circle cx="180" cy="180" r="172" fill="#092739" stroke="#ffb846" stroke-width="4"/>
 <circle cx="180" cy="180" r="161" fill="var(--lagoon)" stroke="#ffe592" stroke-width="2"/>
 ${repeat(12,i=>`<g transform="rotate(${i*30} 180 180)"><path d="M180 21V35" stroke="#fcecaf" stroke-width="3"/><path d="M165 81q8 5 15 0t15 0" stroke="#ffffff38" stroke-width="2" fill="none"/></g>`)}
 ${buoys.map(b=>`<path d="${ray(b.hour,130)}" stroke="#b0faf4" stroke-width="2" stroke-dasharray="6 5"/>`).join('')}
 ${chosen?`<path d="${arc}L180 180Z" fill="#ffdd484d"/><path d="${arc}" stroke="#ffda48" stroke-width="6" fill="none"/><path d="${ray(heading,132)}" stroke="#fff6b3" stroke-width="4"/>`:''}
 ${hint?`<g transform="rotate(${start*30} 180 180) translate(180 180) scale(${sign} 1)"><path d="M0 0V-65H65V0Z M0 0H151" fill="#fffa" stroke="#fef7cb" stroke-width="3" stroke-dasharray="4 3"/><path d="M45-65V-45H65" stroke="#153548" fill="none" stroke-width="4"/></g>`:''}
 <path d="${ray(start,132)}" stroke="#ffbd48" stroke-width="7"/>
 <g transform="translate(${pos(start,132).join(' ')})"><rect x="-23" y="-14" width="46" height="28" rx="8" fill="#ffdd7b"/><text y="6" text-anchor="middle" font-size="16" fill="#44282c">Mốc</text></g>
 ${landed?`<path d="${ray(heading,94)}" stroke="#b2fbff" opacity=".65" stroke-width="12" stroke-dasharray="3 5"/>`:''}
 <g class="${landed?'pt-arrive':''}" style="--dx:${x-180}px;--dy:${y-180}px">
 <g transform="translate(180 180) rotate(${angle})" stroke-linejoin="round" stroke="#42242a" stroke-width="2">
 <ellipse cy="5" rx="24" ry="41" fill="#06264866" stroke="none"/>
 <path d="M-32-18L31 28M32-18L-31 28" stroke="#fcc168" stroke-width="6"/>
 <path d="M0-47Q-35-6-9 37H9Q35-6 0-47Z" fill="#fa8337"/>
 <path d="M0-38Q-26-2-7 31H7Q26-2 0-38Z" fill="#8e3831"/>
 <path d="M-10-27L0-47L10-27L0-31Z" fill="#fff5a9"/>
 <circle cy="3" r="16" fill="#fdda82"/><path d="M-15 4L0-7L15 4L0 17Z" fill="#ffbf53" stroke="#d18937"/>
 </g></g></svg>
 ${cloth?`<div class="pt-cloth ${landed?'pt-arrive':''}" style="--dx:${(x-180)/3.6}cqw;--dy:${(y-180)/3.6}cqw">${cloth}</div>`:''}
 ${buoys.map(({hour},i)=>{
  const [a,b]=pos(hour,129),letter='ABC'[i];
  return button('p'+i,letter,`aria-label="Phao ${letter}, hướng ${hour||12} giờ" aria-pressed="${i===point}" style="left:${a/3.6}%;top:${b/3.6}%" ${landed?'disabled':''}`);
 }).join('')}</div>`;
}
