const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const palm=`<path d="M0 0Q8-36-4-55" fill="none" stroke="#804433" stroke-width="8"/>
<path fill="#218055" d="M-5-55Q-31-76-35-40Q-25-52-5-52Q-22-46-18-24Q-6-35-2-52Q17-43 24-27Q32-61 0-56Q20-65 33-54Q26-79-5-55"/>
<circle cx="-3" cy="-49" r="6" fill="#c39942"/><circle cx="6" cy="-47" r="5" fill="#e8bf53"/>`;
const house=`<path d="M-23 0V-35H23V0Z" fill="#ffd293"/><path d="M-32-30Q-16-38-10-50H12Q21-36 32-30L27-25H-29Z" fill="#d65c3c"/>
<path d="M-23-31H24M-16-38H17" stroke="#ffad50" stroke-width="3"/><path d="M-10 0V-21H10V0" fill="#693548"/>`;
const cargo=[
 '<g fill="#89ce54"><circle cx="-19" cy="-12" r="7"/><circle cx="-5" cy="-12" r="7"/><circle cx="-12" cy="-21" r="7"/></g>',
 '<path fill="#4086b0" d="M-20-6V-23H-4V-6Z"/><circle cx="-12" cy="-27" r="8" fill="#ffd692"/><path d="M-21-29Q-12-44-4-29Z" fill="#472d3b"/>',
 '<path stroke="#9bc35b" stroke-width="6" d="M-41-9L6-15M-38-17L5-23"/>',
 '<path d="M-16-5V-33"/><ellipse cx="-16" cy="-21" rx="10" ry="13" fill="#ff7752"/><path d="M-22-21H-10" stroke="#ffe88a" stroke-width="4"/>'
];
const boat=place=>`<path d="M-48-7Q0 3 48-8L33 6H-31Z" fill="#ae492e"/><path d="M-42-5Q-2 4 44-6" stroke="#ffdb67" stroke-width="3"/>
${cargo[place]}
<path d="M19-6V-20H34V-6Z" fill="#ff8156"/><circle cx="26" cy="-27" r="10" fill="#ffcd89"/><path d="M11-31L26-42L41-31Z" fill="#ffe3a0"/>
<path d="M25-26h2m4 0h2M39-21L26 17" stroke-width="3"/>`;
const y=n=>310-n*13;
// This marker is the child's forecast, independent of the actual water and the goal.
function prediction(level){
 const h=y(Math.max(0,Math.min(12,level)));
 const above=level>12,below=level<0;
 const label=above?'Tràn':below?'Cạn':'Dự tính '+level;
 return `<g data-prediction="${level}">
 <path d="M0 ${h}h24m68 0h24" stroke="#922930" stroke-width="6"/>
 <path d="M0 ${h}h24m68 0h24" stroke="#fff3da" stroke-width="2"/>
 <g transform="translate(0 9)">
 <rect width="116" height="29" rx="7" fill="#922930"/>
 <text x="58" y="21" font-size="17" text-anchor="middle" fill="#fff3da">${label}</text>
 </g></g>`;
}
function basin(i,d,goal,old,grown,motion,bad,passed,place,estimate){
 const top=y(d),from=y(old),shift=motion&&old!==d;
 const slide=shift?`<animateTransform attributeName="transform" type="translate" from="0 ${from}" to="0 ${top}" dur=".46s"/>`:'';
 return `<g transform="translate(${7+i*130} 0)">
 <rect y="151" width="116" height="160" rx="5" fill="#173e51" stroke="#4b3336" stroke-width="5"/>
 <svg y="151" width="116" height="159" overflow="hidden">
 <rect y="${top-151}" width="116" height="164" fill="url(#water80)">
 ${shift?`<animate attributeName="y" from="${from-151}" to="${top-151}" dur=".46s"/>`:''}</rect></svg>
 <g transform="translate(0 ${top})">${slide}
 <path d="M0 0H116" stroke="#b9ffea" stroke-width="4"/>
 ${i===0&&!passed?`<g transform="translate(58 -4)" stroke="#552d36" stroke-width="2" stroke-linejoin="round">${boat(place)}</g>`:''}
 ${i===2?repeat(5,j=>`<path d="M${16+j*21} 0q-2-13-10-17q8 1 10 9q0-17 11-21q-6 14-8 29" fill="${grown?'#ffdf49':'#a9f36a'}" stroke="#205246" stroke-width="2"/>`):''}</g>
 ${repeat(12,j=>`<path d="M0 ${y(j+1)}h${j%3===2?14:7}" stroke="#fff6cb" stroke-width="2"/>`)}
 <path d="M0 ${y(goal)}H116" stroke="#56294b" stroke-width="6"/><path d="M0 ${y(goal)}H116" stroke="${bad?'#ff7461':'#ffe76a'}" stroke-width="4" stroke-dasharray="9 3"/>
 ${estimate===null?'':prediction(estimate)}
 <rect y="316" width="116" height="34" rx="10" fill="${bad?'#9c2532':'#123651'}"/>
 <text x="58" y="340" font-size="21" text-anchor="middle" font-weight="900" fill="#fff5c9">${bad?'! ':''}${d} dm</text></g>`;
}
export function landscape(q,s,old,motion,bad){
 const evening=s.step>0,done=s.step===2;
 const grown=done||(q.field&&evening),passed=done||(!q.field&&evening);
 const goal=evening?q.final:q.first;
 return `<svg viewBox="0 0 390 356" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="sky80" x2="0" y2="1"><stop stop-color="${done?'#27204f':evening?'#a45274':'#38aece'}"/><stop offset="1" stop-color="${done?'#7563b1':evening?'#ffae6b':'#fff7ab'}"/></linearGradient>
 <linearGradient id="water80" x2="0" y2="1"><stop stop-color="#23cfc5"/><stop offset="1" stop-color="#137aa3"/></linearGradient></defs>
 <rect width="390" height="153" fill="url(#sky80)"/>
 <circle cx="${evening?304:89}" cy="43" r="27" fill="#fff3aa" stroke="#ffdf9870" stroke-width="13"/>
 <path d="M0 66Q32 18 83 62T160 51T234 66T321 52T390 37V120H0" fill="#277575"/>
 <path d="M0 76Q55 65 185 78T390 70V130H0Z" fill="#18acac"/>
 ${repeat(19,i=>`<path d="M${i*71%380} ${82+i*7%36}h20" stroke="#a9f3d6" stroke-width="2"/>`)}
 ${s.step===1&&q.change[0]>0?repeat(4,i=>`<g transform="translate(${70+i*84} ${22+i%2*13})" fill="#e2edf6"><ellipse rx="32" ry="9"/><circle cy="-7" r="13"/></g>`):''}
 ${passed?`<g transform="translate(108 96) scale(.6)" stroke="#512d38" stroke-width="2">${boat(q.place)}${motion&&q.field===done?'<animateTransform attributeName="transform" type="translate" from="-90 0" to="0 0" additive="sum" dur="1s"/>':''}</g>`:''}
 <path d="M0 97Q90 150 234 98L390 78V161H0Z" fill="${grown?'#feb73f':'#92bd56'}"/>
 ${repeat(4,i=>`<path d="M240 ${110+i*12}l150-17" stroke="${grown?'#ffea72':'#d3e66c'}" stroke-width="5"/>`)}
 <g stroke="#443341" stroke-width="2" stroke-linejoin="round">
 <g transform="translate(35 119)">${palm}</g><g transform="translate(346 89) scale(.8)">${palm}</g>
 <g transform="translate(273 100) scale(.78)">${house}</g>
 <path d="M142 171V111H248V171" stroke="#603940" stroke-width="9" fill="none"/>
 <path d="M123 114L154 83H236L267 114L247 122H140Z" fill="#cf5036"/><path d="M142 107H248M154 95H236" stroke="#ffb850" stroke-width="5"/>
 <g transform="translate(195 134)"><circle r="26" fill="#8f4829" stroke="#ffcf77" stroke-width="5"/>
 <g>${motion?'<animateTransform attributeName="transform" type="rotate" from="0" to="120" dur=".55s"/>':''}
 ${repeat(6,i=>`<path transform="rotate(${i*60})" d="M0 0V-25" stroke-width="4" stroke="#f9bf68"/>`)}<circle r="8" fill="#ffe581"/></g></g></g>
 ${done&&motion&&q.change[0]>0?repeat(36,i=>`<path d="M${i*53%390} ${i*37%100}l-5 15" stroke="#b8f8ff" stroke-width="3" opacity="0"><animate attributeName="opacity" values="1;1;0" dur="1.4s"/><animateTransform attributeName="transform" type="translate" from="0 -75" to="-35 115" dur="1.4s"/></path>`):''}
 ${done?repeat(24,i=>`<circle cx="${i*29%390}" cy="${i*13%75}" r="2" fill="#fff9bb"/>`):''}
 ${s.depth.map((d,i)=>basin(i,d,goal[i],old[i],grown,motion,bad.includes(i)&&!(s.step===1&&!s.ready),passed,q.place,
  s.step===1&&!s.ready&&bad.includes(i)&&s.answers[i/2]?Number(s.answers[i/2])+q.change[i]:null)).join('')}</svg>`;
}
