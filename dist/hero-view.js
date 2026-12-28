// The mayor's own page, and the court under the banyan tree.
import {xp,levelOf,strengthOf,crafts,craftStep,pointsLeft,nextCost,canLearn,heroName,character,caseOpen,caseNow,casesOf,deeds} from './hero.js';
import {virtues} from './hero-cases.js';
import {cast} from './story-book.js';
import {actor} from './cast-art.js';
import {K,R,Y,B,G,P,W,roofed,karst,bush,cloud,at,ink} from './ink.js';
import {rank} from './road-rules.js';
import {closet,itemAt,guides} from './adventure.js';
import {CURRENCIES} from './world.js';
import {icon} from './icons.js';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pic=(body,box='0 0 64 64')=>`<svg class="craft-pic" viewBox="${box}" aria-hidden="true" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
export const craftArt={
 tri:pic(`<path d="M6 12h52v40H6z" fill="${W}"/><path d="M12 18h40v28H12z" fill="${P}"/><path d="M12 28h40"/><path d="M22 18v28M32 18v28M42 18v28" stroke-width="2"/><g fill="${R}"><ellipse cx="22" cy="23" rx="5" ry="3"/><ellipse cx="32" cy="36" rx="5" ry="3"/><ellipse cx="42" cy="34" rx="5" ry="3"/><ellipse cx="22" cy="41" rx="5" ry="3"/><ellipse cx="42" cy="41" rx="5" ry="3"/></g>`),
 van:pic(`<path d="M8 50h34v8H8z" fill="${B}"/><path d="m50 6 8 6-24 30-9-7z" fill="${W}"/><path d="m25 35 9 7q-4 12-18 12 2-14 9-19z" fill="${K}"/><path d="m40 19 9 7" stroke="${Y}"/>`),
 giao:pic(`<path d="M6 10h36v24H24l-9 9v-9H6z" fill="${Y}"/><path d="M28 30h30v20h-6v8l-9-8H28z" fill="${P}"/><path d="M14 18h20M14 25h13M36 40h14" stroke-width="2.5"/>`),
 kheo:pic(`<path d="m14 54 24-28 6 6-22 28q-8 2-8-6z" fill="${W}"/><path d="M26 14 40 6l18 18-8 10-8-8-6 4z" fill="#a9b3b5"/><path d="M8 20q6-8 14-4m-8 18q-6-2-6-8" stroke="${Y}"/>`),
 nghia:pic(`<path d="M32 56Q4 38 8 20q8-14 24 0 16-14 24 0 4 18-24 36z" fill="${R}"/><path d="M16 42q8-8 16 0 8-8 16 0" stroke="${P}"/><path d="M18 20q2-4 6-4" stroke="${P}"/>`)
};
// Five strengths as a five-petal drum star. Words carry the numbers too.
function wheel(list){
 const p=(i,r)=>{const a=-Math.PI/2+i*Math.PI*.4;return [(Math.cos(a)*r).toFixed(1),(Math.sin(a)*r).toFixed(1)].join(' ');},ringAt=r=>'M'+[0,1,2,3,4].map(i=>p(i,r)).join('L')+'z';
 return `<svg class="hero-wheel" viewBox="-172 -112 344 212" role="img" aria-label="${list.map(x=>x.name+' bậc '+x.grade).join(', ')}" fill="none" stroke="${K}" stroke-width="2"><path d="${ringAt(80)}" fill="${P}" stroke-width="4"/>${[60,40,20].map(r=>`<path d="${ringAt(r)}" opacity=".28"/>`).join('')}${list.map((_,i)=>`<path d="M0 0L${p(i,80)}" opacity=".28"/>`).join('')}
  <path class="hero-star" d="M${list.map((x,i)=>p(i,8+x.grade*7.2)).join('L')}z" fill="${Y}" fill-opacity=".85" stroke="${R}" stroke-width="5" stroke-linejoin="round"/>
  <g fill="${K}" stroke="none" text-anchor="middle" font-size="14" font-weight="800">${list.map((x,i)=>{return `<text x="${[0,86,54,-54,-86][i]}" y="${[-90,-34,84,84,-34][i]}" text-anchor="${['middle','start','middle','middle','end'][i]}">${x.name} ${x.grade}</text>`;}).join('')}</g></svg>`;
}
const medal=n=>`<span class="hero-medal" aria-label="Cấp ${n}"><small>Cấp</small><b>${n}</b></span>`;
export function heroPanel(s,button,portrait,naming=false){
 const l=levelOf(xp(s)),name=heroName(s),kind=character(s),left=pointsLeft(s),c=closet(s),open=caseOpen(s),done=guides.map((g,i)=>s.journal?.[i]?.done?g.item:'').filter(Boolean);
 const worn=c.worn.map((id,slot)=>id===null?`<span class="gear none">${['Mũ','Áo','Đồ cầm tay'][slot]}<small>còn trống</small></span>`:(i=>`<span class="gear">${esc(i.name)}<small>+${i.bonus[1]}% ${CURRENCIES[i.bonus[0]].toLowerCase()}</small></span>`)(itemAt(s.seed,id)));
 return {title:'Thị trưởng',glyph:'journal',style:'wide field-journal hero-page',body:`
 <section class="hero-card"><div class="hero-pic">${portrait}${medal(l.level)}</div><div class="hero-id">
  ${naming||!name?`<label for="hero-name">Thị trưởng tên gì?<small>Dùng biệt danh thôi nhé, đừng gõ họ tên thật.</small></label><div class="hero-naming"><input id="hero-name" maxlength="14" autocomplete="off" value="${esc(name)}" placeholder="Ví dụ: Sóc Nâu">${button('hero-name','Đặt tên','button primary')}</div>`:
   `<h3>${esc(name)} <button type="button" class="text-button" data-act="hero-rename">Đổi</button></h3><p>${rank(s)}${kind?' · Thị trưởng '+kind.name.toLowerCase():''}</p>`}
  <div class="hero-bar" role="progressbar" aria-label="Kinh nghiệm" aria-valuemin="0" aria-valuemax="${l.need}" aria-valuenow="${l.into}"><i style="width:${Math.round(l.into/l.need*100)}%"></i><span>${l.into}/${l.need} điểm kinh nghiệm</span></div></div></section>
 ${open?`<section class="hero-call"><div class="call-face" aria-hidden="true">${actor(caseNow(s).who)}</div><div><small>Việc làng hôm nay</small><strong>${esc(caseNow(s).title)}</strong></div>${button('hero-case','Ra gốc đa phân xử','button primary')}</section>`:'<p class="hero-quiet">Hôm nay dưới gốc đa đã yên. Mai có việc mới cần em phân xử.</p>'}
 <div class="hero-two"><section>${wheel(strengthOf(s))}</section>
 <section class="hero-crafts"><h3>Nghề tay phải ${left?`<b class="hero-points">${left} điểm</b>`:''}</h3>${crafts.map(x=>{const k=craftStep(s,x.id),cost=nextCost(s,x.id);
  return `<article class="${k?'known':''}">${craftArt[x.id]}<div><strong>${x.name}</strong><span class="pips" aria-label="Bậc ${k} trên 3">${[1,2,3].map(i=>`<i class="${i<=k?'on':''}"></i>`).join('')}</span><small>${k?x.say(x.steps[k-1]):''}${k&&cost?'<br>':''}${cost?'Bậc sau: '+x.say(x.steps[k]).toLowerCase():''}</small></div>${cost?`<button type="button" class="button ${canLearn(s,x.id)?'primary':'secondary'}" data-act="hero-learn" data-value="${x.id}" ${canLearn(s,x.id)?'':'disabled'}>${cost} điểm</button>`:'<b class="craft-top">Bậc nhất</b>'}</article>`;}).join('')}
  <p class="muted">Mỗi cấp cho một điểm.</p></section></div>
 <section class="hero-gear"><h3>Đồ đang mang</h3><div>${worn.join('')}</div>${button('tailor','Tiệm may & tủ đồ','button secondary')}${button('journal','Nhật ký phiêu lưu','button secondary')}${done.length?`<p>Kỷ vật: ${done.join(', ')}.</p>`:''}</section>
 <details class="town-record"><summary>Điểm kinh nghiệm từ đâu</summary><ul class="hero-deeds">${deeds.map(([label,worth,count])=>[label,worth,count(s)]).filter(x=>x[2]>0).map(([label,worth,n])=>`<li><span>${label}</span><b>${n} × ${worth}</b></li>`).join('')||'<li><span>Làm đúng bài đầu tiên để có điểm.</span></li>'}</ul></details>`};
}
const banyan=ink(6,`<path d="M0 0h800v420H0z" fill="#f6d99a" stroke="none"/><circle cx="640" cy="92" r="42" fill="#f7b267" stroke="none"/>${at(170,250,1.2,karst('#c9c08e','#a99d6c'),' ')}${at(560,262,1.05,karst('#bdb988','#a99d6c'),' ')}${at(300,70,.7,cloud('#fff3d6'))}<path d="M-10 300q200-34 410-8t410-6v150H-10z" fill="#a9b56a"/>${at(600,238,1.7,roofed(R,P))}
 <path d="M150 380q-10-90-6-150-34-20-50-60l22-6q14 30 40 34 4-40-10-70l26-6q18 34 16 72 26-12 32-44l22 6q-8 42-46 64 0 80 14 160z" fill="${W}"/><path d="M168 250v90m22-80v70" stroke-width="3"/>${at(80,120,1.5,bush(G))}${at(190,70,1.9,bush('#4c7a37'))}${at(290,136,1.4,bush(G))}<path d="M66 176v70m44-60v90m150-84v80m44-90v64" stroke="#7d5a34" stroke-width="4"/>`);
export function casePanel(s,button,result){
 const c=result?.c||caseNow(s),who=c.who,tally=casesOf(s);
 return {title:'Dưới gốc đa',glyph:'people',style:'wide field-journal case-page'+(result?'':' asking'),body:`
 <div class="case-scene"><svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${banyan}</svg><div class="case-who talking">${actor(who)}</div><p class="case-say"><b>${cast[who]}</b>${esc(result?result.choice.then:c.say)}</p></div>
 <h3 tabindex="-1">${esc(c.title)}</h3>
 ${result?`<div class="case-end"><b class="virtue ${result.choice.virtue}">+1 ${virtues[result.choice.virtue].name}</b><b class="virtue xp">+15 kinh nghiệm</b>${Object.entries(result.gift).map(([k,n])=>`<b class="virtue">+${n} ${CURRENCIES[k].toLowerCase()}</b>`).join('')}</div><p>Em đã phân xử ${tally.n} việc: Nhân ${tally.nhan}, Trí ${tally.tri}, Dũng ${tally.dung}.${tally.n<3?' Đủ 3 việc, cả làng sẽ biết em là thị trưởng thế nào.':''}</p>${button('hero','Về trang thị trưởng','button primary')}`:
  `<p class="muted">Cách nào cũng được. Em là thị trưởng, em quyết.</p><div class="case-choices">${c.choices.map((x,i)=>button('hero-settle',`<span>${esc(x.act)}</span>`,'button secondary',c.id+':'+i)).join('')}</div>`}`};
}
export {medal};
