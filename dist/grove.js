// Read-only comparison. Buying and serving still go through the normal transactions.
import {activeVillage,getCost,key,canAfford,PLANETS,checkEra} from './world.js';
import {modelSrc,villageStyle} from './camp-art.js';
import {previewPlan,startPlan} from './plot-plan.js';
import {survey,behaviour} from './wildlife.js';
import {goods,forecast,planShift,availableTurns} from './village-economy.js';
import {walletGap} from './project-board.js';
import {community,currentStage,timeline} from './inventions.js';
import {periods} from './human-history.js';

function meal(s){
 const f=forecast(s);
 return {one:planShift(f,'food',{one:true}),all:planShift(f,'food')};
}
export function grove(s){
 const v=activeVillage(s),sites=survey(v);
 let index=sites.findIndex(t=>t.kind==='butterfly');
 if(index<0)index=0; // Older notebooks may only have water or rocks.
 const site=sites[index],before=meal(s),price=getCost('garden');
 const result={index,site,before,price};
 // Do not cover a sign. Try adjacent tiles first, then the rest of the feeding range.
 const near=[];
 for(let r=1;r<=2;r++){
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
   if(Math.abs(dx)+Math.abs(dy)===r)near.push({x:site.x+dx,y:site.y+dy});
  }
 }
 const existing=near.map(({x,y})=>v.buildings[key(x,y)]).find(b=>b?.type==='garden');
 if(existing)return {...result,existing};
 const plan=startPlan(s,'garden');
 for(const tile of near){
  if(sites.some(t=>t.x===tile.x&&t.y===tile.y))continue;
  const draft=previewPlan(s,plan,tile);
  if(draft.error)continue;
  const next={...s,worlds:{...s.worlds,[s.active]:draft.village}};
  checkEra(next);
  return {...result,tile,steps:draft.route.length,after:meal(next)};
 }
 return result;
}

const butterfly=`<svg aria-hidden="true" viewBox="0 0 100 78" fill="#ffb632" stroke="#523023" stroke-width="3" stroke-linejoin="round">
 <path d="M49 46Q19 56 11 21T49 46M51 46Q81 56 89 21T51 46"/>
 <path fill="#f57b42" d="M49 46C4 36 32 92 49 46M51 46C96 36 68 92 51 46"/>
 <path d="M50 40Q50 22 40 22M50 40Q50 22 60 22M50 34V56" fill="none" stroke-linecap="round"/>
 <g fill="#fffaab" stroke="none"><circle cx="23" cy="23" r="6"/><circle cx="77" cy="23" r="6"/><circle cx="33" cy="34" r="4"/><circle cx="67" cy="34" r="4"/></g></svg>`;
export function groveInvite(s,button){
 const t=survey(activeVillage(s)).find(t=>t.kind==='butterfly');
 return button('grove',`${t?butterfly:`<img src="${modelSrc('garden',villageStyle(s))}" alt="">`}<span><strong>${t?'Bên cánh bướm':'Bên dấu chân'}</strong>Tính phần ăn, tìm dấu thiên nhiên</span><b aria-hidden="true">›</b>`,'grove-link');
}
function balance({one},goal){
 if(one.error)return 'Dùng bớt hàng trước khi mở ca.';
 if(!one.sent)return 'Chưa giao được. Kiểm tra kho và lối đi.';
 const gap=goal?goal.cost-one.after[goal.input]:0;
 const hint=goal?`<small>${gap>0?'Còn thiếu '+gap+' '+goods[goal.input].name.toLowerCase():'Đủ phần góp'} sau ca này.</small>`:'';
 return `<div class="grove-sum"><span>Kho <b>${one.before.food}</b></span> + <span>Thu <b>${one.output.food}</b></span> − <span>Giao <b>1</b></span> = <span>Còn <b>${one.after.food}</b></span></div>${hint}`;
}
export function grovePanel(s,name,button){
 const {site,tile,existing,price,steps,before,after}=grove(s),v=activeVillage(s);
 const turns=availableTurns(s),stage=currentStage(s),period=periods[stage.period],story=community(s);
 const goal=s.history?.done.includes(stage.period)?null:period;
 const {math,vi}=s.wallet,canBuy=canAfford(s.wallet,price);
 const next=timeline(s).find(t=>!t.open),isWing=site.kind==='butterfly';
 const here=site.found?site.name:site.label;
 const action=(op,label,main=false)=>button(op,label,'button '+(main?'primary':'secondary'));
 const built=existing&&before.one.sites?.find(b=>b.x===existing.x&&b.y===existing.y);
 const sunny=behaviour(v,site,{hour:0,sky:'sun'});
 return {title:isWing?'Bên cánh bướm':'Bên dấu chân',glyph:'leaf',style:'wide grove',body:`
 <header class="grove-head"><small>${PLANETS[s.active].name} · ${stage.name}</small>
 <h3>${existing?'Bữa nay dư mấy giỏ?':'Thêm vườn hay giữ vàng?'}</h3>
 <p>Ví chung · ${math} vàng · ${vi} năng lượng</p></header>
 <p>${goal?'<strong>'+period.activity+'</strong> · Để dành '+period.cost+' '+goods[period.input].name.toLowerCase()+'. ':''}Nếu giao 1 phần ăn, kho còn bao nhiêu? ${turns?'Còn '+turns+' lượt.':'Hết lượt. Trả lời đúng một câu để mở ca.'}</p>
 <div class="grove-options"><article>
 <h3>${isWing?butterfly:''}${site.found?'Thăm lại ':'Tìm dấu ở '}${here}</h3>
 <p>Giữ nguyên ví và lượt. ${site.found?site.role:site.clue}</p>
 ${balance(before,goal)}
 ${action('grove-find',site.found?'Xem lại trên bản đồ':'Đi theo dấu')}
 </article><article>
 <h3><img src="${modelSrc('garden',villageStyle(s))}" alt="">${name}</h3>
 ${existing?`<p>Đã có ở (${existing.x}, ${existing.y}). ${built?'Góp '+built.made.food+' giỏ mỗi ca.':'Thiếu lối đi từ nhà.'}</p>
 ${site.found&&isWing?'<p>Sáng nắng · '+sunny.text+'</p>':''}
 ${action('grove-visit','Ghé vườn',true)}`:tile?`
 <p>${steps} ô đường đi · Tốn ${price.math} vàng và ${price.vi} năng lượng. ${canBuy?'Còn '+(math-price.math)+' vàng và '+(vi-price.vi)+' năng lượng.':walletGap(s,price)}</p>
 ${balance(after,goal)}${canBuy?action('grove-plan','Thử đặt trên bản đồ',true):action('learn','Luyện để xây',true)}`:
 '<p>Không có ô phù hợp trong vòng hai ô. Chọn chỗ khác trong Xây dựng.</p>'+action('build','Chọn nơi khác')}
 </article></div>
 <section class="grove-meal"><strong>Ca thường với vườn hiện có</strong>
 ${before.all.sent?`<p>Giao tối đa (${before.all.sent} phần) còn ${before.all.after.food} giỏ. Chỉ giao 1 còn ${before.one.after.food} giỏ.</p>`:''}
 ${turns?action('grove-serve','Xem ca trước khi giao'):action('learn','Học để mở ca')}
 ${goal?action('grove-activity','Xem việc cần góp'):'<p>✓ Đã xong việc chung của thời này.</p>'}</section>
 <details><summary>Làng đổi thay · ${stage.name}</summary>
 <p>Cấp kỹ thuật ${s.era+1}/4 · ${period.name} · ${name}</p>
 <p>${story.society} ${story.culture}</p><p>${period.economy}</p>
 ${stage.invention?'<p><b>'+stage.invention+'</b> · '+stage.benefit+'</p>':''}
 ${next?'<p>Tiếp theo · '+next.name+'</p>':''}${action('development','Xem hành trình của làng')}</details>
 ${action('build','Về Xây dựng')}`};
}
