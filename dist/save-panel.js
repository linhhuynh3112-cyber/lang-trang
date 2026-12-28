import {PLANETS} from './world.js';
import {previousSave,encodeSave,decodeSave} from './store.js';
import {cleanGames,collectGames,mergeGames,starsIn,storageKept} from './game-progress.js';
import {noteStars} from './road-rules.js';
import {ask} from './ask.js';
import {icon} from './icons.js';
import {archive,listHistory,removeSnapshot,exclusive,assertCurrent,replaceSave,message,noSpace,limits} from './save-history.js';

const names={manual:'Mốc của em',safety:'Trước khi thay làng',auto:'Tự động',previous:'Lượt trước'};
const date=at=>at?new Date(at).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'medium'}):'Chưa ghi ngày';
const summary=s=>PLANETS[s.active].name+' · '+(s.counts.math+s.counts.en+s.counts.vi)+' bài · '+Object.keys(s.worlds[s.active].buildings).length+' công trình';
const funds=s=>s.wallet.math+' vàng · '+s.wallet.vi+' năng lượng · '+s.wallet.en+' ngoại giao';
// One file holds the village and the stars of every game on this device.
const fileOf=raw=>encodeSave({...decodeSave(raw),games:collectGames()});
export function download(raw,label='lang'){
 const href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
 const a=document.createElement('a');
 a.href=href;a.download=label+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
}

export function openSaves(state,expected,warning){
 const dialog=document.createElement('dialog');
 dialog.className='panel save-panel';dialog.setAttribute('aria-labelledby','save-title');
 dialog.innerHTML=`<div class="panel-inner">
  <header class="panel-heading"><span class="panel-icon">${icon('book')}</span><div><h2 id="save-title">Sổ lưu làng</h2></div><button type="button" class="round-button" data-op="close" aria-label="Đóng">${icon('close')}</button></header>
  <div class="panel-toast" role="status"></div>
  <div class="panel-body">
   <div class="save-current"></div>
   <div class="save-tools"><button class="button secondary" data-op="import">Mở tệp từ máy</button>
   <input type="file" accept="application/json,.json" hidden></div>
   <p>Game lưu trên trình duyệt này. Tệp tải về có cả làng và sao của các trò. Hãy tải trước khi đổi máy hoặc xóa dữ liệu trình duyệt.</p>
   <p data-kept></p>
   <section class="save-list"></section>
  </div></div>`;
 // The folk frame is written for panels inside the game, so carry that name here too.
 const frame=document.createElement('div');frame.className='game save-frame';frame.append(dialog);document.body.append(frame);
 const notice=dialog.querySelector('[role=status]'),list=dialog.querySelector('.save-list');
 const file=dialog.querySelector('input');
 const tools=dialog.querySelector('.save-tools');
 const current=dialog.querySelector('.save-current');
 function add(parent,tag,text){
  const item=document.createElement(tag);item.textContent=text;parent.appendChild(item);return item;
 }
 function action(parent,op,label,primary=false){
  const b=add(parent,'button',label);b.dataset.op=op;b.className='button '+(primary?'primary':'secondary');
 }
 if(state){
  add(current,'strong','Đang chơi · '+date(state.savedAt));
  add(current,'p',summary(state));add(current,'small',funds(state));
  const label=document.createElement('input');
  label.type='text';label.maxLength=48;label.placeholder='Tên mốc (không bắt buộc)';
  label.setAttribute('aria-label',label.placeholder);
  tools.prepend(label);
  action(tools,'manual','Lưu mốc mới',true);action(tools,'export','Tải bản hiện tại');
 }else{
  add(current,'strong',warning||'Em có thể mở lại làng cũ từ tệp hoặc mốc bên dưới.');
  if(expected!==null&&expected!==undefined)action(tools,'damaged','Tải dữ liệu gốc');
 }
 const choices=new Map();
 let busy=false;
 async function refresh(){
  choices.clear();list.replaceChildren();
  let rows=[];
  try{rows=await listHistory();}
  catch{add(list,'p','Không mở được lịch sử trên máy này. Em vẫn có thể dùng tệp đã tải về.');}
  const prior=previousSave();
  if(prior)rows.unshift({kind:'previous',at:prior.savedAt,raw:encodeSave(prior)});
  for(const kind of ['manual','previous','safety','auto']){
   const group=rows.filter(r=>r.kind===kind);
   if(!group.length&&kind!=='manual')continue;
   add(list,'h3',names[kind]+(kind==='previous'?'':' · '+group.length+'/'+limits[kind]));
   if(kind==='manual')add(list,'p','Mốc của em được giữ cho tới khi em xóa.');
   if(kind==='auto')add(list,'p','Giữ bản mới nhất trong mỗi khoảng 10 phút có thay đổi.');
   for(const row of group){
    const card=add(list,'article',''),id=String(choices.size);
    card.dataset.snapshot=id;
    let s;
    try{s=decodeSave(row.raw);}catch{}
    choices.set(id,{row,s});
    if(row.label)add(card,'h4',row.label);
    add(card,'strong',date(row.at));
    if(s){
     add(card,'p',summary(s));add(card,'small',funds(s)+(s.pending?' · Đang làm bài':''));
     action(card,'restore','Khôi phục');
    }else add(card,'p','Mốc bị hỏng. Không thể khôi phục.');
    action(card,'download','Tải tệp');
    if(kind==='manual')action(card,'remove','Xóa');
   }
  }
  if(!rows.length)add(list,'p','Chưa có bản dự phòng.');
 }
 async function apply(s,label,fromFile=false){
  const games=cleanGames(s.games);delete s.games;
  const extra=!fromFile?'':Object.keys(games).length?'Kèm '+starsIn(games)+' sao của các trò. Sao đang có trên máy này được giữ.\n':'Tệp này chưa có sao của các trò. Sao đang có trên máy này được giữ.\n';
  if(!await ask({title:'Khôi phục bản này?',text:label+'\n'+summary(s)+'\n'+funds(s)+'\n'+extra+(state?'Làng hiện tại sẽ được sao lưu trước khi thay.':''),yes:'Khôi phục'}))return;
  // Stars go first: they only ever add, so a failure here leaves the village alone.
  if(Object.keys(games).length){
   const {countStars}=await import('./fest-games.js');
   const total=()=>Object.values(countStars()).reduce((n,x)=>n+x,0);
   if(mergeGames(games,total))throw Error(noSpace);
   const stars=countStars();
   // Stars joined from two devices are not new ones for this village.
   if(s.starred)noteStars(s,stars,false);
  }
  await exclusive(()=>replaceSave(s,expected));
  location.reload();
 }
 async function run(fn){
  if(busy)return;
  busy=true;notice.textContent='';
  try{await fn();}catch(e){notice.textContent=message(e);}
  finally{busy=false;}
 }
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
 dialog.addEventListener('close',()=>frame.remove(),{once:true});
 dialog.addEventListener('click',e=>{
  const op=e.target.closest('[data-op]')?.dataset.op;
  if(!op)return;
  if(op==='close'&&!busy){dialog.close();return;}
  if(busy)return;
  if(op==='import'){file.click();return;}
  const choice=choices.get(e.target.closest('article')?.dataset.snapshot);
  run(async()=>{
   if(op==='manual'){
    const label=tools.querySelector('input[type=text]');
    await exclusive(async()=>{assertCurrent(expected);await archive(state,'manual',label.value);});
    label.value='';
    await refresh();notice.textContent='Đã lưu mốc mới.';
   }
   if(op==='export')download(fileOf(encodeSave(state)));
   if(op==='damaged')download(expected,'du-lieu-goc');
   if(op==='restore')await apply(choice.s,[choice.row.label,date(choice.row.at)].filter(Boolean).join(' · '));
   if(op==='download')download(choice.s?fileOf(choice.row.raw):choice.row.raw);
   if(op==='remove'&&await ask({title:'Xóa mốc này?',text:date(choice.row.at)+'\nLàng đang chơi không thay đổi.',yes:'Xóa mốc',no:'Giữ lại',danger:true})){
    await removeSnapshot(choice.row.id);await refresh();notice.textContent='Đã xóa mốc.';
   }
  });
 });
 file.addEventListener('change',()=>{
  const selected=file.files[0];file.value='';
  if(selected)run(async()=>{
   if(selected.size>12000000)throw Error('Tệp lớn hơn 12 MB. Hãy chọn tệp lưu làng.');
   const draft=decodeSave(await selected.text());
   await apply(draft,'Tệp đã chọn · '+date(draft.savedAt),true);
  });
 });
 dialog.showModal();run(refresh);
 storageKept().then(kept=>{dialog.querySelector('[data-kept]').textContent=kept?'Trình duyệt đã nhận giữ dữ liệu lâu dài.':'Trình duyệt chưa hứa giữ dữ liệu lâu dài. Nên cài Làng Trạng ra màn hình chính và thỉnh thoảng tải tệp về.';});
}
