import {item} from './festival-art.js';
import {print} from './folk-art.js';
import {capacity,activeVillage,PLANETS} from './world.js';
import {availableTurns} from './village-economy.js';

// Original miniature signs for the village dock. Keep a text label on every sign.
const signs={
 village:'<path fill="#efbc71" d="M7 17h26v17H7z"/><path fill="#b84b2c" d="M2 20 8 8l12-5 12 5 6 12-18-6Z"/><path fill="#ffe39b" d="m6 21 14-9 14 9v3l-14-7-14 7Z"/><path fill="#7c4029" d="M17 34v-9a3 3 0 0 1 6 0v9Z"/><path d="M5 34h30M10 25v4m20-4v4"/>',
 build:'<path fill="#d8994d" d="m6 30 20-20 5 5-20 20q-6 1-5-5Z"/><path fill="#88b9b7" d="M12 10 20 3l8 5 9 10-7 7-6-6 1-3-6-6Z"/><path fill="#fff0ca" d="m25 21 9-8 4 5-9 8Z"/><path d="m12 24 5 5m-8-2 5 5"/>',
 learn:'<path fill="#356c62" d="m2 11 18 2 18-2v23l-18 3-18-3Z"/><path fill="#fff2bd" d="M20 33Q13 28 4 30V6q9-2 16 3 7-5 16-3v24q-9-2-16 3Z"/><path d="M20 10v22M8 13l7 1m-7 5 7 1m-7 5 6 1" stroke="#af7241"/><path fill="#dc5938" d="M25 7h6v15l-3-3-3 3Z"/>',
 quest:'<path fill="#ffdf8f" d="M7 6h24v25H7z"/><path fill="#f2ad4d" d="M8 4h22a3 3 0 1 1 0 6H8a3 3 0 1 1 0-6ZM8 28h22a3 3 0 1 1 0 6H8a3 3 0 1 1 0-6Z"/><path d="M12 15h13m-13 5h8"/><path fill="#de5330" d="m25 26-2 11 5-3 5 3-2-11Z"/><circle cx="28" cy="24" r="6" fill="#ee7444"/><path d="m25 24 2 2 4-4" stroke="#fff3ca"/>',
 world:'<path fill="#ffe2a1" d="m3 10 11-4 12 4 11-4v25l-11 4-12-4-11 4Z"/><path fill="#77b99a" d="M4 22 14 12l12 11 10-6v13l-10 4-12-4-10 4Z"/><path d="M14 7v23m12-19v23" opacity=".45"/><path fill="#ec653d" d="M34 10q0 6-8 14-8-8-8-14a8 8 0 1 1 16 0Z"/><circle cx="26" cy="10" r="3" fill="#fff3bf"/>',
 carrot:'<path fill="#70b953" d="M24 17Q17 4 24 2q4 0 3 9 6-12 10-7 3 4-8 10 11-2 9 3-2 5-14 0Z"/><path fill="#fc8d27" d="M3 36q5-19 14-24 7-4 12 5 4 8-24 21Z"/><path d="m13 16 5 4m2 8 3 2M8 25l4 3" stroke="#ac4920"/>',
 compass:'<circle cx="20" cy="20" r="17" fill="#ffedbc"/><path fill="#d34b32" d="m29 7-4 16-10-6Z"/><path fill="#308c84" d="m11 33 4-16 10 6Z"/><circle cx="20" cy="20" r="2" fill="#fff7da"/>'
};
export const sign=name=>'<svg class="village-sign" aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="#50321e" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+signs[name]+'</svg>';
const destinations=[
 ['village','Làng em'],['build','Xây dựng'],['learn','Luyện tập'],
 ['quest','Nhiệm vụ'],['world','Bản đồ']
];

export function dock(button){
 return '<nav class="dock" aria-label="Các chức năng chính">'+destinations.map(([act,label],i)=>
  button(act,item(i)+'<span>'+label+'</span>','dock-button')).join('')+'</nav>';
}

export function villageMenu(state,name,button){
 const v=activeVillage(state),plots=Object.values(v.buildings);
 const beds=plots.filter(b=>b.type==='house').reduce((sum,b)=>sum+capacity(b,state.race),0);
 const links=[
  ['road','road','Đường thành Trạng','Câu đố và ba khoa thi'],
  ...(state.dino?[['dino','dino','Ba sừng','Chăm và chơi cùng bạn']]:[]),
  ['guild',v.guild||'gom','Nghề của làng','Gốm, lụa, tranh hay nón'],
  ['stall-open','stall','Sạp hàng','Buôn bán, để dành, sẻ chia'],
  ['commons','commons','Sổ làng','Xem kho, mở ca, giao hàng'],
  ['villagers','people','Cư dân','Trò chuyện và phụ việc'],
  ['que','lua','Chuyện quê','Lễ hội, tục ngữ, dàn nhạc'],
  ['explore-quests','quiz','Đố vui quanh làng','4 nhiệm vụ phụ'],
  ['development','flag','Phát triển làng','Mở thời kỳ mới'],
  ['coordinates','stone','Chọn tọa độ','Tìm một ô trên bản đồ'],
  ['model','table','Sa bàn 3D','Xoay và ngắm cả làng']
 ];
 return {title:'Làng em',glyph:'home',style:'village-menu',body:`
  <div class="village-summary ${v.planet}">
   <small>${PLANETS[v.planet].name}</small><h3>${name}</h3>
   <p>${plots.length} công trình · ${beds} chỗ ở · ${availableTurns(state)} lượt</p>
  </div>
  <div class="village-lane">${links.map(([action,cut,label,detail])=>button(action,
   print(cut)+'<strong>'+label+'</strong><small>'+detail+'</small>','village-spot')).join('')}</div>`};
}

// The keyboard can pan the visual viewport without resizing the layout viewport.
export function fitPanels(view=window.visualViewport){
 if(!view)return;
 const root=document.documentElement;
 function update(){
  if(view.scale!==1)return; // Let the browser handle pinch zoom.
  root.style.setProperty('--visual-height',view.height+'px');
  root.style.setProperty('--visual-top',view.offsetTop+'px');
  root.classList.toggle('short-view',view.height<500);
  const field=document.activeElement;
  if(field?.matches('dialog input[inputmode="numeric"]'))field.scrollIntoView({block:'nearest'});
 }
 view.addEventListener('resize',update);
 view.addEventListener('scroll',update);
 update();
}

export function navigateDock(event){
 const item=event.target.closest('.dock-button');
 if(!item||event.altKey||event.ctrlKey||event.metaKey)return;
 const items=[...item.parentElement.children],i=items.indexOf(item);
 const target={Home:0,End:items.length-1,ArrowLeft:(i+items.length-1)%items.length,ArrowRight:(i+1)%items.length}[event.key];
 if(target===undefined)return;
 event.preventDefault();
 items[target].focus();
}

// Keep the second step accessible on keyboards that only offer a Done key.
export function submitField(event){
 if(event.key!=='Enter'||event.isComposing||!event.target.matches('input[inputmode="numeric"]'))return;
 const panel=event.target.closest('dialog');
 const next={
  'coord-x':'#coord-y','coord-y':'[data-act="coordinate-confirm"]',
  'valve-0':'#valve-1','valve-1':'[data-value="water-check:"]',
  'parcel-0':'#parcel-1','parcel-1':'[data-value^="bakery-check:"]',
  'lesson-number':'[data-act="check-answer"]'
 }[event.target.id];
 if(!next||!panel)return;
 event.preventDefault();
 if(event.repeat)return;
 const target=panel.querySelector(next);
 if(target?.matches('input')){target.focus();target.select();}
 else target?.click();
}
