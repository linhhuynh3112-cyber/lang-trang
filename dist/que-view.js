// Chuyện quê: the lunar day, the next feast, a saying to finish, the picture book and the
// village band, where every pad answers a finger straight away.
import {cards,groups,cardArt,cardById} from './que-cards.js';
import {queOf,sayingsLeft,sayingNow,dailySayings} from './que.js';
import {lunarOf,lunarText,feastNow,nextFeasts,feasts} from './lich-am.js';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dayText=d=>d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
export function quePanel(s,button,{reply=null,open='',look=''}={},now=new Date()){
 const q=queOf(s),l=lunarOf(now),feast=feastNow(now),next=nextFeasts(now,3),left=sayingsLeft(s),x=reply?.x||sayingNow(s),shown=cardById[open];
 return {title:'Chuyện quê',glyph:'book',style:'wide field-journal que-page',body:`
 <section class="que-day"><div class="que-leaf"><small>Tháng ${now.getMonth()+1}</small><b>${now.getDate()}</b><span>${l.day}/${l.month} âm</span></div><div><strong>Hôm nay là ${lunarText(l)}</strong>${feast?`<p>${feast.left>0?'Còn '+feast.left+' ngày nữa là '+feast.name:feast.left===0?'Hôm nay là '+feast.name+'!':'Đang trong những ngày '+feast.name}. ${esc(feast.story)}</p>`:`<p>${next[0].name} còn ${next[0].left} ngày nữa, vào ${dayText(next[0].date)}.</p>`}
  ${feast&&!q.le.includes(feast.key)?button('que-feast','Vào hội '+feast.name+' · +8 mỗi loại','button primary',feast.key):''}</div></section>
 ${feast?`<ul class="que-things">${feast.things.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
 <details class="town-record"><summary>Lịch lễ hội trong năm</summary><ul class="que-feasts">${next.length?feasts.map(f=>{const d=nextFeasts(now,20).find(n=>n.id===f.id);return `<li><strong>${f.name}</strong><span>${f.moon?'Âm lịch '+f.moon[1]+'/'+f.moon[0]:'Dương lịch '+f.sun[0]+'/'+f.sun[1]}${d?' · '+dayText(d.date):''}</span></li>`;}).join(''):''}</ul></details>
 <div class="que-looks"><strong>Ngắm trước sân làng ngày hội</strong><div>${[['tet','Ngày Tết'],['den','Đêm Trung thu'],['co','Ngày hội cờ'],['hoa','Mùa hoa']].map(([k,n])=>button('que-look',n,'button secondary small'+(look===k?' picked':''),k)).join('')}${look?button('que-look','Trở lại hôm nay','text-button',''):''}</div></div>
 <section class="que-saying"><h3>Tục ngữ thiếu chữ <small>${left>0||reply?.correct?`${dailySayings-left}/${dailySayings} câu hôm nay`:'Mai có câu mới'}</small></h3>
  ${left>0||reply?.correct?`<blockquote>${esc(x.line).replace('___','<b>'+(reply?.correct?esc(x.words[x.right]):'…')+'</b>')}</blockquote>${reply?.correct?`<p role="status">${esc(x.why)}</p>${reply.card?`<div class="que-new">${cardArt(cardById[reply.card])}<div><small>Em có thêm một tranh</small><strong>${cardById[reply.card].name}</strong><p>${cardById[reply.card].fact}</p></div></div>`:''}${left>0?button('que-next','Câu tiếp theo','button primary'):''}`:
   `<div class="que-words">${x.words.map((w,i)=>`<button type="button" class="button secondary${reply?.missed?.includes(i)?' off':''}" data-act="que-word" data-value="${x.n}:${i}" ${reply?.missed?.includes(i)?'disabled':''}>${esc(w)}</button>`).join('')}</div>${reply?'<p role="status">Chưa khớp. Đọc to cả câu rồi chọn lại nhé.</p>':'<p class="muted">Đúng thì được 3 năng lượng và một bức tranh cho Sổ quê.</p>'}`}`:'<p>Em đã giải đủ ba câu hôm nay.</p>'}</section>
 <section class="que-band"><div>${['nhac-tranh','nhac-bau','nhac-sao','nhac-trung'].map(id=>cardArt(cardById[id])).join('')}</div>${button('que-music','Vào dàn nhạc làng','button primary')}</section>
 <h3>Sổ quê <small>${q.cards.length}/${cards.length} tranh</small></h3>${shown?`<div class="que-new">${cardArt(shown)}<div><small>${groups[shown.group]}</small><strong>${shown.name}</strong><p>${shown.fact}</p></div></div>`:''}
 ${Object.entries(groups).map(([g,name])=>`<h4>${name}</h4><div class="que-cards">${cards.filter(c=>c.group===g).map(c=>q.cards.includes(c.id)?`<button type="button" data-act="que-card" data-value="${c.id}" aria-pressed="${open===c.id}">${cardArt(c)}<span>${c.name}</span></button>`:`<div class="hid" aria-label="Tranh chưa mở">${cardArt(c)}<span>?</span></div>`).join('')}</div>`).join('')}`};
}
export const band=[
 {id:'tranh',name:'Đàn tranh',card:'nhac-tranh',colour:'#b9743a'},{id:'bau',name:'Đàn bầu',card:'nhac-bau',colour:'#c33d27'},{id:'sao',name:'Sáo trúc',card:'nhac-sao',colour:'#5c8a3f'},
 {id:'trung',name:'T’rưng',card:'nhac-trung',colour:'#d99a1e'},{id:'com',name:'Trống cơm',card:'nhac-tromcom',colour:'#a3552f'},{id:'chieng',name:'Chiêng',card:'nhac-chieng',colour:'#1f7a8c'}
];
// Hò xự xang xê cống: five steps to the octave, so any two pads sound well together.
export const steps=[0,2,5,7,9,12,14,17],names=['Hò','Xự','Xang','Xê','Cống','Hò','Xự','Xang'];
export function bandPanel(button,m){
 const b=band.find(x=>x.id===m.inst),drum=['com','chieng'].includes(b.id);
 return {title:'Dàn nhạc làng',glyph:'sound',style:'wide field-journal band-page',body:`
 <div class="band-picks">${band.map(x=>`<button type="button" data-act="que-inst" data-value="${x.id}" aria-pressed="${x.id===b.id}">${cardArt(cardById[x.card])}<span>${x.name}</span></button>`).join('')}</div>
 <p class="band-fact">${cardById[b.card].fact}</p><p class="band-say" role="status">${esc(m.say||'Chạm hoặc vuốt qua các phím. Năm cung nào đi với nhau cũng hay.')}</p>
 <div class="band-pads" style="--c:${b.colour}">${steps.map((_,i)=>`<button type="button" data-note="${i}" style="--i:${i}" aria-label="${drum?'Mặt trống '+(i+1):names[i]}"><span>${drum?i+1:names[i]}</span></button>`).join('')}</div>
 <div class="actions">${button('que','Về Chuyện quê','button secondary')}${button('que-echo',m.seq?'Nghe lại':'Chơi: Tễu gảy, em nhắc lại','button primary')}</div>`};
}
