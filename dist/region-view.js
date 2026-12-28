// The river region: eight villages on one ink map, this week's table and the latest news.
import {rivals,homeAt,table,news,ago,chase,villageLevel,challenger,racesToday,racePays,ourPoints,hourOfWeek,flagPrize} from './region.js';
import {K,R,G,P,at,ink,karst,bush,roofed,cloud,boat} from './ink.js';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const medalFill=['','#ffd45e','#dfe5e6','#d99a5b'];
// Roofs around one spot: the bigger the village, the more of them.
function hamlet(n,c){const spots=[[0,0],[-44,14],[42,16],[-20,34],[26,38],[-68,-8],[66,-6],[4,-30]],most=Math.min(8,2+Math.floor(n/1.7));
 return spots.slice(0,most).sort((a,b)=>a[1]-b[1]).map(([x,y],i)=>at(x,y,.34+(x===0&&y===0?.16:0),roofed(x===0&&y===0?c:i%2?'#8a5a3a':'#a9623f',P))).join('');}
export function regionMap(s,button,now=new Date()){
 const rows=table(s,now),rankOf=i=>rows.find(r=>r.team===i).rank,night=now.getHours()<6||now.getHours()>18;
 const spot=(i,x,y,name,colour,level)=>{const r=rankOf(i),act=i<0?'region-home':'region-visit';
  return `<button type="button" class="region-spot${i<0?' ours':''}" data-act="${act}" data-value="${i}" style="left:${x/10}%;top:${y/6.2}%" aria-label="${esc(name)}, hạng ${r}, cấp ${level}"><b style="background:${medalFill[r]||'#fff3d6'}">${r}</b><span>${esc(i<0?'Làng em':name.replace('Làng ',''))}</span></button>`;};
 const art=`<svg viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">${ink(5,`<path d="M0 0h1000v620H0z" fill="${night?'#7d8f6a':'#c4c77f'}" stroke="none"/><path d="M0 0h1000v64Q760 20 520 60T0 50z" fill="${night?'#2e4a63':'#f6d99a'}" stroke="none"/>
  ${at(110,84,.62,karst('#a7b07a','#8c9560'))}${at(300,72,.5,karst('#b4b683','#8c9560'))}${at(924,96,.7,karst('#a7b07a','#8c9560'))}${at(738,66,.44,karst('#b4b683','#8c9560'))}
  <path d="M-10 268Q90 236 150 300t170 22 110-110 176-14 60 150 154 14 200 62v118q-120 30-190-34t-150-22-150-62-20-110-88-20-70 126-190 34-190 20z" fill="${night?'#2f6f86':'#4aa6b8'}"/><g class="region-ripples" stroke="#d9f1ee" stroke-width="4" opacity=".7"><path d="M60 330q14-8 28 0M250 352q14-8 28 0M452 220q14-8 28 0M640 372q14-8 28 0M880 470q14-8 28 0M770 440q14-8 28 0"/></g>
  ${[[60,470,1],[120,560,1.2],[330,540,1],[420,480,.8],[520,470,.9],[930,560,1.1],[330,150,.8],[560,240,.7],[952,320,.9],[60,140,.7],[730,250,.8]].map(([x,y,k])=>at(x,y,k*.8,bush(night?'#3f6440':G))).join('')}
  ${rivals.map((r,i)=>at(r.at[0],r.at[1],1,hamlet(villageLevel(s,i,now),r.colour))).join('')}${at(homeAt[0],homeAt[1]+96,1.15,hamlet(Math.min(12,4+Object.keys(s.worlds[s.origin].buildings).length/6),R))}
  <g class="region-boat one">${at(0,0,.42,boat(true))}</g><g class="region-boat two">${at(0,0,.36,boat(false))}</g>${at(210,46,.4,cloud(P))}${at(650,34,.34,cloud(P))}`)}</svg>`;
 return `<div class="region-map${night?' night':''}">${art}${rivals.map((r,i)=>spot(i,r.at[0],r.at[1]+66,r.name,r.colour,villageLevel(s,i,now))).join('')}${spot(-1,homeAt[0],homeAt[1]+178,'Làng của em',R,0)}</div>`;
}
const flagRow=f=>[['vang','Cờ vàng','#ffd45e'],['bac','Cờ bạc','#dfe5e6'],['dong','Cờ đồng','#d99a5b']].map(([k,n,c])=>`<span class="week-flag"><svg viewBox="0 0 40 40" aria-hidden="true" stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M8 4v34" fill="none"/><path d="M8 6h28l-7 8 7 8H8z" fill="${c}"/></svg><b>${f[k]}</b><span class="sr-only">${n}</span></span>`).join('');
const weekLeft=(s,now)=>{const h=168-hourOfWeek(now,s.region.week);return h>47?'còn '+Math.ceil(h/24)+' ngày':h>1?'còn '+h+' giờ':'sắp kết thúc';};
export const duelLine=(s,now)=>{const i=challenger(s,now),r=rivals[i];return racesToday(s).includes(i)?null:{i,text:r.mayor+' '+r.name.replace('Làng ','làng ')+' thách em đua thuyền!'};};
export function regionPanel(s,button,now=new Date()){
 const rows=table(s,now),list=news(s,now,6),duel=duelLine(s,now),top=Math.max(1,rows[0].points);
 return {title:'Tám làng ven sông',glyph:'flag',style:'wide field-journal region-page',body:`
 ${regionMap(s,button,now)}
 ${duel?`<section class="region-duel" style="--c:${rivals[duel.i].colour}"><strong>${esc(duel.text)}</strong>${button('region-race','Nhận lời','button primary',duel.i)}</section>`:''}
 <div class="region-two"><section><h3>Phiên hội tuần này <small>${weekLeft(s,now)}</small></h3><p class="region-chase">${esc(chase(s,now))}${s.region.wind?` <b class="region-wind">Gió xuôi +${s.region.wind}</b>`:''}</p><ol class="region-table">${rows.map(r=>`<li class="${r.team<0?'ours':''}"><b style="background:${medalFill[r.rank]||'none'}">${r.rank}</b><span>${esc(r.name)}<i style="width:${Math.max(2,Math.round(r.points/top*100))}%;background:${r.team<0?R:rivals[r.team].colour}"></i></span><strong>${r.points}</strong></li>`).join('')}</ol>
  <p class="muted">Điểm kinh nghiệm em kiếm trong tuần là điểm của làng. Ngày em nghỉ, các làng cũng nghỉ tay. Ở nửa dưới bảng, em có gió xuôi: điểm tăng nhanh hơn. Hết Chủ nhật, hạng nhất nhận ${flagPrize(1)} mỗi loại tài nguyên và cờ vàng.</p><p class="week-flags">Cờ làng em: ${flagRow(s.region.flags)} · Thắng ${s.region.wins} trận đua</p></section>
 <section><h3>Tin trên sông</h3><ul class="region-news">${list.map(n=>`<li style="--c:${rivals[n.team].colour}"><p>${esc(n.text)}</p><small>${ago(n.at,now)}</small></li>`).join('')||'<li><p>Trời còn sớm, các làng chưa có tin gì.</p></li>'}</ul></section></div>
 ${button('neighbours','Hội thi Cờ Tri Thức','button secondary')}`};
}
export function rivalIntro(s,i,button,face,now=new Date()){
 const r=rivals[i],row=table(s,now).find(x=>x.team===i),mine=ourPoints(s),pays=racePays(s,i),list=news(s,now,40).filter(n=>n.team===i).slice(0,2);
 return `<div class="neighbour-intro">${face}<div><strong>Thị trưởng ${esc(r.mayor)}</strong><p>“${esc(r.greeting)}”</p></div></div>
 <div class="rival-facts"><span>Cấp <b>${villageLevel(s,i,now)}</b></span><span>Hạng <b>${row.rank}</b></span><span>${row.points>mine?'Hơn em':'Kém em'} <b>${Math.abs(row.points-mine)}</b> điểm</span><span>Nghề <b>${esc(r.craft)}</b></span></div>
 ${list.length?`<ul class="region-news">${list.map(n=>`<li style="--c:${r.colour}"><p>${esc(n.text)}</p><small>${ago(n.at,now)}</small></li>`).join('')}</ul>`:''}
 <div class="meet-actions">${button('region-race',pays?'Thách đua thuyền · +25 điểm':'Đua thuyền luyện tay','button primary',i)}</div>`;
}
