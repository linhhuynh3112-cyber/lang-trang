// The stall panel: three clay jars, one market session and the money notebook.
import {wares,kindsOf,most,tags,things,goals,works,lessons,borrowings,wage,repair,stallOf,tickets,nextTicket,weather,costOf,interestOn,worksDone,
 trade,settle,finish,closeSession,borrow,move,buyThing,buyGoal,give} from './stall-rules.js';
import {helpLimit,helpsToday} from './helping.js';


let draft;
const reset=tab=>{draft={tab,buy:{greens:4},price:{},sign:null,answer:'',save:0,share:0,want:null,note:'',tone:''};};
reset('market');
export const openStall=tab=>reset(tab||'market');
const ink='stroke="#2b211c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const ware={
 greens:`<path d="M20 44q-14-14-8-30 10 4 10 20 0-22 10-28 8 10 0 28 6-14 16-16 2 16-14 26z" fill="#5c9a3f" ${ink}/><path d="M16 40h22v7H16z" fill="#c33d27" ${ink}/>`,
 cakes:`<path d="M28 8 50 44H6z" fill="#7fae4b" ${ink}/><path d="M28 8v36M17 27l22 0" fill="none" stroke="#c33d27" stroke-width="3"/>`,
 kites:`<path d="M28 4 46 24 28 40 10 24z" fill="#c33d27" ${ink}/><path d="M28 4v36M10 24h36" ${ink}/><path d="M28 40q-10 4-2 8t-4 8" fill="none" ${ink}/>`,
 hats:`<path d="M28 6 44 18 40 48H16L12 18z" fill="#c9a354" ${ink}/><path d="M22 20v26m6-28v28m6-26v26" fill="none" ${ink}/>`,
 gom:`<path d="M8 18h40q-2 24-14 28H22Q10 42 8 18z" fill="#2f6fa8" ${ink}/><path d="M12 28q6-6 11 0t11 0 10 0" fill="none" stroke="#f7ecd2" stroke-width="3"/>`,
 lua:`<path d="M10 8h36v32q-9 8-18 0t-18 0z" fill="#d8406a" ${ink}/><path d="M16 18h24M16 28h24" stroke="#f3c94f" stroke-width="3"/>`,
 tranh:`<path d="M10 6h36v44H10z" fill="#f7ecd2" ${ink}/><path d="M20 36q-4-16 8-16 4-8 10-4l4 3-5 2q2 17-9 17z" fill="#c33d27" ${ink}/>`,
 non:`<path d="M3 38 28 10l25 28q-25 11-50 0z" fill="#f3e2ad" ${ink}/><path d="M14 30q14 5 28 0" fill="none" ${ink}/>`
};
const pic=(art,cls='')=>`<svg class="ware ${cls}" viewBox="0 0 56 56" aria-hidden="true">${art}</svg>`;
const xu=n=>`<b class="xu">${n} xu</b>`;
const jar=(id,name,n,colour,max)=>{
 const h=Math.min(1,n/max)*40;
 return `<div class="jar ${id}"><svg viewBox="0 0 80 84" aria-hidden="true"><clipPath id="jar-${id}"><path d="M22 14q-18 14-16 36 2 26 16 28h36q14-2 16-28 2-22-16-36z"/></clipPath>
  <path d="M22 14q-18 14-16 36 2 26 16 28h36q14-2 16-28 2-22-16-36z" fill="#d8b48a"/><g clip-path="url(#jar-${id})"><rect y="${78-h}" width="80" height="${h+6}" fill="${colour}"/>${Array.from({length:Math.min(9,Math.ceil(n/max*9))},(_,i)=>`<circle cx="${16+i%5*12}" cy="${74-h+(i>4?9:0)}" r="6" fill="#f3c94f" stroke="#2b211c" stroke-width="2"/>`).join('')}</g>
  <path d="M22 14q-18 14-16 36 2 26 16 28h36q14-2 16-28 2-22-16-36zM18 6h44v9H18z" fill="none" ${ink}/><path d="M18 6h44v9H18z" fill="${colour}" ${ink}/></svg><strong>${name}</strong>${xu(n)}</div>`;
};
export function stallPicture(s,sky='sun'){
 const m=stallOf(s);
 const own=id=>m.owned.includes(id);
 return `<svg class="stall-pic" viewBox="0 0 390 150" role="img" aria-label="Sạp hàng của em"><rect width="390" height="150" fill="${sky==='rain'?'#9fb7b5':'#f3d58d'}"/>
  ${sky==='rain'?Array.from({length:22},(_,i)=>`<path d="M${i*19} ${(i*37)%60}l-6 16" stroke="#1f5a6b" stroke-width="3"/>`).join(''):`<circle cx="338" cy="34" r="17" fill="#c33d27" ${ink}/>${Array.from({length:8},(_,i)=>`<path d="M338 9v-7" transform="rotate(${i*45} 338 34)" ${ink}/>`).join('')}`}
  <path d="M0 124q100-12 200 0t190 0v26H0z" fill="#7d9a55" ${ink}/>
  <path d="M92 44v84M292 44v84" ${ink} stroke-width="7"/><path d="M76 92h232v32H76z" fill="#b9743a" ${ink}/><path d="M76 104h232" ${ink}/>
  ${Array.from({length:7},(_,i)=>`<path d="M${72+i*34.3} 22h34.3v24q-17 16-34.3 0z" fill="${own('awning')?['#1f5a6b','#f7ecd2'][i%2]:['#c33d27','#f7ecd2'][i%2]}" ${ink}/>`).join('')}
  ${kindsOf(s).slice(0,5).map((k,i,all)=>`<g transform="translate(${all.length>4?90+i*41:100+i*48} 48) scale(${all.length>4?.72:.86})">${ware[k]}</g>`).join('')}
  ${own('lantern')?`<path d="M58 46v12" ${ink}/><ellipse cx="58" cy="72" rx="14" ry="15" fill="#e9853c" ${ink}/><path d="M58 87v14" ${ink}/>`:''}
  ${own('cat')?`<path d="M322 124v-30q0-14 12-14l3-9 7 7 7-7 3 9q10 2 10 14v30z" fill="#f7ecd2" ${ink}/><path d="M360 84q12-8 8-24" fill="none" ${ink} stroke-width="7"/><path d="M336 92h1m12 0h1m-9 7q3 3 6 0" ${ink}/>`:''}
  ${m.goals.includes('bike')?`<g fill="none" ${ink}><circle cx="24" cy="120" r="13"/><circle cx="58" cy="120" r="13"/><path d="M24 120 34 100h16l8 20M34 100l8 20h16"/></g>`:''}</svg>`;
}
const act=(button,op,label,cls='button secondary',extra='')=>button('stall',label,cls,op).replace('<button ','<button '+extra+' ');
const stepper=(button,op,n,max,label)=>`<div class="step-count" role="group" aria-label="${label}">${act(button,op+'|-1','−','round-step',n?`aria-label="Bớt 1, ${label}"`:'disabled aria-label="Bớt"')}<output>${n}</output>${act(button,op+'|1','+','round-step',n<max?`aria-label="Thêm 1, ${label}"`:'disabled aria-label="Thêm"')}</div>`;
const said=()=>draft.note?`<p class="stall-note ${draft.tone}" role="status">${draft.note}</p>`:'';

function market(s,m,button){
 const left=tickets(s),o=m.open;
 if(o?.step==='count')return count(m,button);
 if(o?.step==='split')return split(m,button);
 if(o?.step==='done')return closing(m,button);
 if(!left){
  const jobsLeft=helpLimit(s)-helpsToday(s).length;
  return `<section class="scroll-note"><h3>Chợ đang nghỉ</h3><p>Làm đúng thêm <b>${nextTicket(s)} câu</b> luyện tập${jobsLeft?' hoặc phụ một việc trong làng':''} là mở được phiên mới.</p>
   <div class="actions">${button('learn','Vào luyện tập','button primary')}${jobsLeft?button('villagers','Tìm việc để phụ','button secondary'):''}</div></section>`;
 }
 const w=weather(s),cost=costOf(draft.buy),stocked=kindsOf(s).some(k=>(draft.buy[k]||0)+(m.stock[k]||0));
 return `<section class="sky-odds"><h3>Trời phiên này</h3><div role="img" aria-label="${w.sunny} phần nắng, ${10-w.sunny} phần mưa trong 10 phần">${Array.from({length:10},(_,i)=>`<i class="${i<w.sunny?'sun':'rain'}"></i>`).join('')}</div><p>Trong 10 phiên giống thế này thì khoảng ${w.sunny} phiên nắng, ${10-w.sunny} phiên mưa. Em chưa biết chắc được đâu nhé.</p></section>
  <h3>Nhập hàng và đặt giá</h3>
  ${kindsOf(s).map(k=>{const max=most(s,k),g=wares[k],n=draft.buy[k]||0,tag=draft.price[k]||'fair',old=m.stock[k]||0;
   return `<article class="ware-row">${pic(ware[k])}<div><strong>${g.name}</strong><small>Nhập ${g.cost} xu · bán ${g.price+tags[tag].step} xu${old?' · còn '+old+' từ phiên trước':''}</small><p>${g.note}</p></div>${stepper(button,'buy|'+k,n,max,g.name)}
    ${n||old?`<div class="price-tags" role="group" aria-label="Giá ${g.name}">${Object.entries(tags).map(([id,t])=>act(button,'price|'+k+'|'+id,t.name+'<small>'+(g.price+t.step)+' xu</small>','price-tag',`aria-pressed="${tag===id}"`)).join('')}</div>`:''}</article>`;}).join('')}
  <div class="till ${cost>m.spend?'over':''}"><span>Vốn nhập hàng ${xu(cost)}</span><span>Hũ tiêu có ${xu(m.spend)}</span></div>
  ${said()}${act(button,'trade','Mở sạp bán hàng','button primary wide-button',stocked&&cost<=m.spend?'':'disabled')}
  ${m.owe?`<p class="stall-note">Em đang nợ ${xu(m.owe)}. Hết phiên này tiền bán hàng sẽ trả nợ trước.</p>`:`<details class="loan"><summary>Thiếu vốn? Hỏi vay quỹ làng</summary><p>Vay thì phải trả nhiều hơn số đã vay. Em nghĩ xem phiên này có lãi đủ để trả không.</p><div class="actions">${Object.entries(borrowings).map(([a,b])=>act(button,'borrow|'+a,'Vay '+a+', trả '+b)).join('')}</div></details>`}`;
}
function count(m,button){
 const o=m.open;
 return `<section class="ledger"><h3>${o.sky==='sun'?'Trời nắng!':'Trời mưa!'} Khách đã ghé sạp</h3>
  <table><thead><tr><th>Món</th><th>Bán</th><th>Tiền thu</th></tr></thead><tbody>${o.rows.map((r,i)=>`<tr style="--i:${i}"><th scope="row">${pic(ware[r.k],'small')}${wares[r.k].name}</th><td>${r.sold}/${r.n}</td><td>${r.sold} × ${r.each}${r.scrap?' + '+r.scrap:''} = ${r.sold*r.each+r.scrap}</td></tr>`).join('')}</tbody></table>
  ${o.rows.filter(r=>r.left||r.want>r.n).map(r=>`<p>${r.left?wares[r.k].name+' còn '+r.left+' '+wares[r.k].unit+(wares[r.k].keeps?', cất lại bán phiên sau.':r.scrap?', bà con mua lại 1 xu mỗi món.':', để lâu nên hỏng.'):wares[r.k].name+' hết sớm, còn '+(r.want-r.n)+' khách hỏi mua.'}</p>`).join('')}
  <div class="till"><span>Tiền thu ${xu(o.take)}</span><span>Vốn ${xu(o.cost)}</span></div>
  <h3>Phiên này em lãi hay lỗ?</h3><div class="price-tags signs">${[[1,'Lãi'],[0,'Hòa vốn'],[-1,'Lỗ']].map(([v,t])=>act(button,'sign|'+v,t,'price-tag',`aria-pressed="${draft.sign===v}"`)).join('')}</div>
  ${draft.sign?`<label class="stall-sum">Số tiền ${draft.sign>0?'lãi':'lỗ'} <input id="stall-answer" inputmode="numeric" autocomplete="off" maxlength="4" value="${draft.answer}"> xu</label>`:''}
  ${said()}${act(button,'settle','Ghi vào sổ','button primary wide-button',draft.sign===null?'disabled':'')}</section>`;
}
function split(m,button){
 const o=m.open,rest=o.free-draft.save-draft.share;
 return `<section class="ledger"><h3>Lãi ${o.free} xu. Em chia vào hũ nào?</h3><p>${o.paid?'Đã trả nợ quỹ làng '+o.paid+' xu. ':''}Tiền vốn đã về hũ tiêu để phiên sau nhập hàng. Em tự quyết phần lãi nhé.</p>
  <div class="split-row"><span>Để dành</span>${stepper(button,'cut|save',draft.save,draft.save+rest,'hũ để dành')}</div>
  <div class="split-row"><span>Sẻ chia</span>${stepper(button,'cut|share',draft.share,draft.share+rest,'hũ sẻ chia')}</div>
  <div class="split-row"><span>Hũ tiêu nhận phần còn lại</span>${xu(rest)}</div>
  ${m.save?`<p>Hũ để dành đang có ${m.save} xu, cuối phiên được quỹ làng trả thêm ${interestOn(m.save)} xu.</p>`:'<p>Cứ mỗi 10 xu nằm sẵn trong hũ để dành, cuối phiên sau quỹ làng trả thêm 1 xu.</p>'}
  ${said()}${act(button,'finish','Chia xong','button primary wide-button')}</section>`;
}
function closing(m,button){
 const o=m.open;
 return `<section class="ledger"><h3>${o.gain>0?'Phiên này lãi '+o.gain+' xu':o.gain<0?'Phiên này lỗ '+-o.gain+' xu':'Phiên này hòa vốn'}</h3>
  <p>${o.gain<0?'Buôn bán có phiên lỗ. Em xem lại món nào ế nhất rồi nhập ít đi nhé.':o.gain?'Để dành '+o.save+' xu, sẻ chia '+o.share+' xu.':'Tiền thu vừa bằng tiền vốn.'}${o.earned?' Quỹ làng trả thêm '+o.earned+' xu cho tiền em gửi.':''}</p>
  ${m.log.length>1?`<div class="gain-bars" role="img" aria-label="Lãi lỗ các phiên gần đây: ${m.log.join(', ')}">${m.log.map(n=>`<div><b>${n>0?'+':''}${n}</b><i class="${n<0?'down':''}" style="height:${4+Math.min(46,Math.abs(n)*1.6)}px"></i></div>`).join('')}</div>`:''}
  ${o.trouble?`<div class="scroll-note"><h3>Chuyện bất ngờ!</h3><p>Gió làm rách mái sạp. Sửa hết ${repair} xu. ${m.save<repair&&m.spend<repair?'Em chưa đủ tiền nên bà con xúm lại vá giúp. Lần sau nhớ để dành một ít nhé.':'Em lấy tiền từ hũ nào?'}</p>
   <div class="actions">${m.save<repair&&m.spend<repair?act(button,'close|none','Cảm ơn bà con','button primary'):act(button,'close|save','Hũ để dành','button primary',m.save<repair?'disabled':'')+act(button,'close|spend','Hũ tiêu','button secondary',m.spend<repair?'disabled':'')}</div></div>`:act(button,'close|none','Dọn sạp','button primary wide-button')}${said()}</section>`;
}
function jars(s,m,button){
 const next=works.find(([n])=>m.given<n),lock=m.open?'disabled':'';
 return `<section class="ledger"><h3>Chuyển tiền giữa các hũ</h3><div class="actions left">${act(button,'move|spend|save|5','Cất 5 xu để dành','button primary',m.spend<5||lock?'disabled':'')}${act(button,'move|spend|share|2','Bỏ 2 xu sẻ chia','button secondary',m.spend<2||lock?'disabled':'')}${act(button,'move|save|spend|5','Rút 5 xu ra tiêu','button secondary',m.save<5||lock?'disabled':'')}</div>
  <p>Hũ để dành được trả thêm 1 xu cho mỗi 10 xu sau mỗi phiên. Trong trò chơi, tiền lãi lớn hơn ngoài đời nhiều để em dễ thấy.</p>${said()}</section>
  <h3>Món lớn em muốn để dành</h3>${Object.entries(goals).map(([id,g])=>{const got=m.goals.includes(id),lack=Math.max(0,g.price-m.save);
   return `<article class="goal-row${got?' got':''}"><div><strong>${g.name}</strong><p>${g.why}</p><div class="saving-bar" role="img" aria-label="${got?g.price:Math.min(m.save,g.price)} trên ${g.price} xu"><i style="width:${got?100:Math.min(100,m.save/g.price*100)}%"></i></div><small>${got?'Đã mua bằng tiền để dành':lack?'Còn thiếu '+lack+' xu. Mỗi phiên cất 5 xu thì cần khoảng '+Math.ceil(lack/5)+' phiên.':'Đủ tiền rồi!'}</small></div>${got?'':act(button,'goal|'+id,'Mua · '+g.price+' xu','button secondary',lack?'disabled':'')}</article>`;}).join('')}
  <section class="scroll-note"><h3>Hũ sẻ chia</h3><p>${next?'Làng đang góp mua '+next[1].toLowerCase()+': '+m.given+'/'+next[0]+' xu.':'Ba món dùng chung đã đủ. Cảm ơn em!'}${worksDone(m)?' Đã có: '+works.slice(0,worksDone(m)).map(x=>x[1].toLowerCase()).join(', ')+'.':''}</p>${act(button,'give','Góp '+m.share+' xu cho làng','button primary',m.share?'':'disabled')}</section>`;
}
function shop(m,button){
 return `<p>Trước khi mua, em nghĩ xem: sạp <b>cần</b> món này để bán hàng tốt hơn, hay em <b>muốn</b> có cho vui? Cả hai đều được mua, chỉ cần biết mình đang chọn gì.</p>${said()}
  ${Object.entries(things).map(([id,t])=>{const got=m.owned.includes(id),short=Math.max(0,t.price-m.spend);
   return `<article class="goal-row${got?' got':''}"><div><strong>${t.name}</strong><small>${got?(t.need?'Món cần. ':'Món muốn. ')+t.why:t.price+' xu'+(short?' · hũ tiêu còn thiếu '+short+' xu':'')}</small></div>${got?'':`<div class="price-tags">${act(button,'thing|'+id+'|1','Cần','price-tag',short?'disabled':'')}${act(button,'thing|'+id+'|0','Muốn','price-tag',short?'disabled':'')}</div>`}</article>`;}).join('')}`;
}
function notebookOf(m){
 return `<p>Mỗi điều được đóng dấu khi em đã tự làm qua một lần.</p><div class="money-notes">${Object.entries(lessons).map(([id,[name,text]])=>{const got=m.learned.includes(id);return `<article class="${got?'got':''}"><strong>${name}</strong><p>${got?text:'Em chưa gặp chuyện này.'}</p></article>`;}).join('')}</div>`;
}
export function stallPanel(s,button){
 const m=stallOf(s),tabs=[['market','Phiên chợ'],['jars','Ba cái hũ'],['shop','Sắm đồ'],['notes','Sổ tiền']];
 return {title:'Sạp hàng của em',caption:'Còn '+tickets(s)+' phiên chợ · Tiền công mỗi việc '+wage+' xu',glyph:'market',style:'folk-page stall-page',body:`
  ${stallPicture(s,m.open?.sky)}
  <div class="jars">${jar('spend','Tiêu',m.spend,'#c33d27',40)}${jar('save','Để dành',m.save,'#1f5a6b',90)}${jar('share','Sẻ chia',m.share,'#5c9a3f',20)}</div>
  <div class="stall-tabs" role="group" aria-label="Phần của sạp">${tabs.map(([id,t])=>act(button,'tab|'+id,t,'stall-tab',`aria-pressed="${draft.tab===id}"`)).join('')}</div>
  <div class="stall-body">${draft.tab==='market'?market(s,m,button):draft.tab==='jars'?jars(s,m,button):draft.tab==='shop'?shop(m,button):notebookOf(m)}</div>`};
}
const learnedNote=ids=>ids?.length?' Sổ tiền có thêm: '+ids.map(i=>lessons[i][0].toLowerCase()).join(', ')+'.':'';
// Local choices redraw at once. Anything that moves money is saved first.
export function stallAct(value,{state,transact,redraw,sound,answer}){
 const [op,a,b,c]=value.split('|'),say=(note,tone='')=>{draft.note=note;draft.tone=tone;};
 if(answer!==undefined)draft.answer=answer.replace(/\D/g,'');
 const run=(change,good)=>transact(change,r=>{if(r?.correct===false)good(r);else{say('');good(r);}redraw(value);});
 const m=stallOf(state);
 say('');
 switch(op){
  case 'tab':draft.tab=a;break;
  case 'buy':draft.buy[a]=Math.max(0,Math.min(most(state,a),(draft.buy[a]||0)+Number(b)));break;
  case 'price':draft.price[a]=b;break;
  case 'sign':draft.sign=Number(a);break;
  case 'cut':draft[a]=Math.max(0,draft[a]+Number(b));if(draft.save+draft.share>m.open.free)draft[a]--;break;
  case 'trade':return run(s=>trade(s,draft.buy,draft.price),r=>{draft.sign=null;draft.answer='';draft.buy={};sound('festival');say(learnedNote(r.news).trim());});
  case 'settle':{
   if(draft.sign&&!draft.answer){say('Em viết số tiền vào ô nhé.','bad');break;}
   const sign=draft.sign,n=sign?Number(draft.answer):0;
   return run(s=>settle(s,sign,n)??{},r=>{if(r.correct===false){sound('wrong');say('Chưa khớp sổ. So tiền thu với vốn: số nào lớn hơn, và hơn bao nhiêu?','bad');}else{sound('good');draft.save=draft.share=0;}});
  }
  case 'finish':{const cut={save:draft.save,share:draft.share};return run(s=>finish(s,cut),()=>sound('good'));}
  case 'close':return run(s=>closeSession(s,a),()=>{sound('wood');say(a==='save'?'May mà em có tiền để dành cho chuyện bất ngờ.':'','ok');});
  case 'borrow':return run(s=>borrow(s,Number(a)),()=>{sound('wood');say('Đã vay '+a+' xu. Cuối phiên em trả '+borrowings[a]+' xu.');});
  case 'move':return run(s=>move(s,a,b,Number(c)),()=>sound('good'));
  case 'goal':return run(s=>buyGoal(s,a),()=>{sound('festival');say('Em đã mua '+goals[a].name.toLowerCase()+' bằng chính tiền mình để dành!','ok');});
  case 'give':return run(s=>give(s),()=>{sound('good');say('Cảm ơn em! Làng dùng tiền này cho việc chung.','ok');});
  case 'thing':{const need=b==='1';return run(s=>buyThing(s,a,need)??{},r=>{if(r.correct===false){sound('wrong');say('Nghĩ lại nhé: '+things[a].why,'bad');}else{sound('good');say(things[a].name+' là món em '+(need?'cần':'muốn')+'. '+things[a].why,'ok');}});}
  default:return;
 }
 sound('wood');redraw(value);
}

