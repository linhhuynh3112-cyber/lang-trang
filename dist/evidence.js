import {scenes} from './evidence-grade4.js';

const triple=[0,1,2];
const index=i=>triple.includes(i);
const permutation=a=>Array.isArray(a)&&a.length===3&&triple.every(i=>a.includes(i));
const complete=(scene,p)=>p.clue===scene.key&&p.reason===0;
const checkToken=(id,p)=>id+'-check-'+p.clue+'-'+p.reason;

export function validEvidence(s,q){
 const results=s.results??{};
 if(typeof results!=='object'||Array.isArray(results))return false;
 if(!Object.entries(results).every(([id,mark])=>scenes[id]&&s.order.slice(0,s.index).includes(id)&&['alone','guided'].includes(mark)))return false;
 const p=s.proof;
 if(p===undefined)return true; // also covers previously saved cards
 const scene=scenes[q?.id];
 return !!(scene&&s.solved&&p&&permutation(p.reasons)&&permutation(p.clues)&&
  [p.clue,p.reason].every(i=>i===null||index(i))&&typeof p.help==='boolean'&&
  typeof p.done==='boolean'&&(!p.done||complete(scene,p))&&typeof p.retry==='boolean'&&
  (!p.retry||(p.help&&!p.done&&index(p.clue)&&index(p.reason)&&!complete(scene,p))));
}

// Match the exact displayed pair before scoring. A delayed click from a second
// tab must not grade the other tab's newer selection or skip the next card.
export function evidenceMove(q,s,token,shuffle){
 const scene=scenes[q.id];
 if(!scene||!s.solved)return null;
 const p=s.proof;
 if(!p)return token===q.id+'-apply'
  ?{...s,proof:{clue:null,reason:null,clues:scene.parts?shuffle(triple):triple,reasons:shuffle(triple),help:false,done:false,retry:false}}:s;
 if(p.done)return token===q.id+'-next'?null:s;
 for(const field of ['clue','reason']){
  const i=triple.find(n=>token===q.id+'-'+field+'-'+n);
  if(index(i))return {...s,proof:{...p,[field]:i,retry:false}};
 }
 if(!index(p.clue)||!index(p.reason)||token!==checkToken(q.id,p)||p.retry)return s;
 if(complete(scene,p))return {...s,proof:{...p,done:true}};
 return {...s,proof:{...p,retry:true,help:true}};
}

export function evidenceSummary(s){
 const marks=Object.values(s.results??{});
 if(!marks.length)return '';
 const alone=marks.filter(x=>x==='alone').length;
 return '<div class="proof-score"><strong>Cảnh mới · '+marks.length+' lượt</strong><br>Tự làm đúng ngay '+alone+' · Sau gợi ý '+(marks.length-alone)+'</div>';
}
function strip(scene,i){
 const n=scene.parts[i],total=scene.total;
 const squares=Array.from({length:total},(_,j)=>'<i class="'+(j<n?'ink':'')+'"></i>').join('');
 return '<strong>'+scene.names[i]+'</strong><span class="proof-strip" aria-hidden="true">'+squares+'</span><b>'+n+'/'+total+'</b>';
}
export function evidenceBody(q,p,btn,next){
 const c=scenes[q.id];
 const label=i=>c.parts?strip(c,i):c.clues[i];
 if(p.done)return '<div class="hl-note" role="status"><strong>✓ '+(p.help?'Đã sửa sau gợi ý':'Tự làm đúng ngay')+'</strong>'+
  '<div class="proof-pair">'+label(c.key)+'</div>'+c.reasons[0]+'</div>'+next;
 const pick=(field,i,text)=>{
  const on=p[field]===i;
  return '<button type="button" class="proof-pair" data-act="explore-do" data-value="'+q.id+'-'+field+'-'+i+'" aria-pressed="'+on+'">'+
   '<span aria-hidden="true">'+(on?'✓':'○')+'</span>'+text+'</button>';
 };
 const wrongClue=p.clue!==c.key;
 const message=p.retry?'<div class="hl-note retry" role="status">'+
  (wrongClue?(p.reason===0?'Giữ lý do. ':'Xem lại cả hai phần. ')+c.hint:'Giữ căn cứ. '+c.why)+'</div>':'';
 return '<div class="proof-work">'+message+
  '<fieldset><legend>1 · Chọn '+(c.parts?'dải ô đậm':'câu làm căn cứ')+'</legend>'+
  p.clues.map(i=>pick('clue',i,label(i))).join('')+'</fieldset>'+
  '<fieldset><legend>2 · Vì sao?</legend>'+p.reasons.map(i=>pick('reason',i,c.reasons[i])).join('')+'</fieldset>'+
  (index(p.clue)&&index(p.reason)&&!p.retry?btn('Kiểm tra cặp đã chọn',checkToken(q.id,p),'button primary'):
   '<small>'+(p.retry?'Đổi phần chưa khớp rồi thử lại.':p.clue===null?'Chọn căn cứ ở bước 1.':'Chọn thêm một lý do ở bước 2.')+'</small>')+'</div>';
}
