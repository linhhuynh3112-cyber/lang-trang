import {questions} from './extra-grade4.js';
import {scenes} from './evidence-grade4.js';
import {validEvidence,evidenceBody,evidenceMove,evidenceSummary} from './evidence.js';
import {sign} from './navigation.js';

const missions=[
 ['Lịch sử','Theo dấu kinh thành','Giúp Mực gắn tên người và địa danh vào cuốn sử làng.','Mực đã gắn đủ thẻ cho trang Đền Hùng và Thăng Long.','quest'],
 ['Địa lí','Chuyến đò qua sông','Chỉ cho Mầm cách đọc bản đồ để tìm đúng bến.','Mầm đã nhận ra dòng sông và hướng chèo trên bản đồ.','compass'],
 ['Khoa học','Máng tre dẫn nước','Cùng Vừng tìm hiểu nước để đưa nước về vườn.','Vừng hạ đầu máng phía vườn. Nước chảy tới luống rau rồi!','world'],
 ['Công nghệ','Vườn hoa trên hiên','Giúp Mầm chọn đồ trồng hoa và chăm chậu mới.','Mầm đặt chậu thoát nước tốt lên hiên và tưới nhẹ cho hạt.','carrot']
];
const groups=['Toán','Tiếng Việt','Tiếng Anh','Nhiệm vụ phụ'];
export const decks=[];
for(const q of questions){
 const mission=missions.find(m=>m[0]===q.subject);
 const group=mission?3:groups.indexOf(q.subject);
 const title=mission?mission[1]:q.skill;
 let deck=decks.find(d=>d.group===group&&d.title===title);
 if(!deck){
  deck={group,title,mission,id:q.id,items:[]};
  decks.push(deck);
 }
 deck.items.push(q);
}
const hints={
 'Cộng có nhớ':'Đặt các chữ số cùng hàng thẳng cột. Cộng từ phải qua trái và nhớ sang hàng kế tiếp.',
 'Tìm lượng ban đầu':'Vẽ một đoạn chỉ số hiện có. Bớt phần vừa nhận để tìm đoạn còn lại.',
 'Nhân với số có một chữ số':'Mỗi ngày làm bằng nhau. Cộng lượng một ngày nhiều lần hoặc dùng phép nhân.',
 'Chia rồi so sánh':'Tìm phần của một vườn trước. Sau đó bớt số hạt đã gieo ở vườn ấy.',
 'Khối lượng':'Đổi về cùng đơn vị trước. Một yến, một tạ và một tấn lần lượt bằng 10, 100 và 1 000 kg.',
 'Diện tích':'Mỗi cạnh chia thành 10 phần thì có 10 hàng, mỗi hàng 10 ô. Hãy đổi về cùng đơn vị.',
 'Thời gian':'Một phút có 60 giây. Một thế kỉ có 100 năm. Xem đề hỏi đơn vị nào.',
 'So sánh phân số':'Các phần có cùng mẫu số và cùng một đơn vị. Em hãy so số phần được lấy.',
 'Cộng phân số cùng mẫu':'Giữ kích thước mỗi phần, gộp số phần. Đủ cả số phần bằng nhau thì được một đơn vị.',
 'Nhân phân số':'Nhân hai tử số với nhau, rồi nhân hai mẫu số với nhau. Thử rút gọn.',
 'Danh từ':'Tìm tên gọi đúng nhóm được hỏi. Loại từ tả đặc điểm hoặc hoạt động.',
 'Nhận diện động từ':'Thử hỏi “làm gì?”. Nếu đề cần một cặp, hãy kiểm tra cả hai từ.',
 'Chủ ngữ và vị ngữ':'Tách phần gọi tên người hoặc vật với phần nói về họ. Đọc lại cả câu.',
 'Đọc và tìm bằng chứng':'Đọc lại theo thứ tự sự việc. Chi tiết nào trong lời kể chứng minh lựa chọn của em?',
 'Theo dấu tổ tiên':'Nhớ chuyện các vua dựng nước Văn Lang và nơi có Đền Hùng.',
 'Lời nhắn từ kinh thành':'Nhớ chuyện nhà Lý dời đô từ Hoa Lư và tên gọi gợi hình rồng bay lên.',
 'Dẫn đường qua bản đồ':'Tên cho biết nội dung, chú giải giải nghĩa kí hiệu. Quay mặt về bắc, tay phải chỉ đông.',
 'Bến nước của Mầm':'Hình dung lúc rót, nghiêng máng, lau hoặc khuấy. Em sẽ quan sát thấy điều gì?',
 'Vườn hoa trên hiên':'Hạt cần nằm yên và rễ cần cả không khí. Hãy chọn cách nhẹ tay, tránh úng.',
 'Đáp lời và chọn từ':'Tìm từ hỏi hoặc dấu hiệu thời gian, số lượng. Nếu là vật, hãy hình dung công dụng của nó.',
 'Đọc truyện và suy luận':'Tìm lại người, đồ vật hoặc mốc giờ trong cả hai câu. Chú ý điều xảy ra sau cùng.',
 'Đọc nối ý và hoàn thành thư':'Đọc cả đoạn. Tìm ý chính và xem hai phần nối nhau theo thời gian, nguyên nhân hay đang tả người.'
};
export const hint=q=>hints[q.skill];
function shuffle(list){
 const a=[...list];
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
export function start(deck,ids=deck.items.map(q=>q.id)){
 return {order:shuffle(ids),index:0,missed:[],choices:shuffle([0,1,2]),tried:[],solved:false};
}
export const current=(deck,s)=>deck.items.find(q=>q.id===s.order[s.index]);
export function valid(deck,s){
 if(!s||!Array.isArray(s.order)||!s.order.length||!Number.isInteger(s.index)||s.index<0||s.index>s.order.length||typeof s.solved!=='boolean')return false;
 const subset=(list,all)=>Array.isArray(list)&&new Set(list).size===list.length&&list.every(x=>all.includes(x));
 const q=current(deck,s);
 return validEvidence(s,q)&&subset(s.order,deck.items.map(q=>q.id))&&subset(s.missed,s.order.slice(0,s.index+1))&&
  subset(s.choices,[0,1,2])&&s.choices.length===3&&subset(s.tried,s.choices)&&
  (q?s.tried.every(i=>q.choices[i]!==q.answer)&&s.missed.includes(q.id)===!!s.tried.length:!s.solved&&!s.tried.length);
}
export function move(deck,s,token){
 const q=current(deck,s);
 if(!q)return s;
 const step=evidenceMove(q,s,token,shuffle);
 if(step)return step;
 if(token===q.id+'-next'&&s.solved){
  const {proof,...rest}=s;
  const next={...rest,index:s.index+1,tried:[],solved:false,choices:shuffle([0,1,2])};
  if(proof){
   next.results={...s.results,[q.id]:proof.help?'guided':'alone'};
   if(proof.help&&!s.missed.includes(q.id))next.missed=[...s.missed,q.id];
  }
  return next;
 }
 const i=s.choices.find(n=>token===q.id+'-'+n);
 if(i===undefined||s.solved||s.tried.includes(i))return s;
 if(q.choices[i]===q.answer)return {...s,solved:true};
 return {...s,tried:[...s.tried,i],missed:s.tried.length?s.missed:[...s.missed,q.id]};
}

// Keep each skill independent of the shared game save, its revision and payouts.
export function explorationBook(state){
 const prefix='lang-trang:hl4:'+state.seed+':'+state.worlds[state.origin].foundedAt+':';
 let group=0,deck,warning='';
 const memory=new Map();
 function read(d){
  if(memory.has(d))return memory.get(d);
  try{
   const data=JSON.parse(localStorage.getItem(prefix+d.id));
   if(valid(d,data?.run))return {run:data.run,stamp:data.stamp===true};
  }catch{warning='Chỉ lưu tạm trong lần mở này.';}
  return {run:null,stamp:false};
 }
 function save(d,run){
  const data={run,stamp:read(d).stamp||run.index===d.items.length};
  try{localStorage.setItem(prefix+d.id,JSON.stringify(data));}
  catch{memory.set(d,data);warning='Chỉ lưu tạm trong lần mở này.';}
 }
 function action(value){
  if(['0','1','2','3'].includes(value)){group=Number(value);deck=null;return;}
  const selected=decks.find(d=>d.group===group&&d.id===value);
  if(selected){
   deck=selected;
   if(!read(deck).run)save(deck,start(deck));
  }else if(deck){
   const {run}=read(deck);
   if(!run){deck=null;return;}
   if(run.index===run.order.length&&value==='again')save(deck,start(deck));
   else if(run.index===run.order.length&&value==='review'&&run.missed.length)save(deck,start(deck,run.missed));
   else{
    const next=move(deck,run,value);
    if(next!==run)save(deck,next);
   }
  }
 }
 function panel(button,escape){
  const btn=(label,value,cls='button secondary')=>button('explore-do',label,cls,value);
  const list=decks.filter(d=>d.group===group);
  const stamped=list.filter(d=>read(d).stamp).length;
  let body='';
  if(!deck){
   body='<div class="hl-tabs">'+groups.map((label,i)=>btn((i===group?'✓ ':'')+label,i,'button '+(i===group?'primary':'secondary'))).join('')+'</div>'+
    '<p>Đã có '+stamped+'/'+list.length+' dấu · Luyện thêm, không cộng vào ví.</p><div class="hl-list">'+list.map(d=>{
     const {run,stamp}=read(d);
     const sub=scenes[d.id]?'Tìm căn cứ ở cảnh mới':d.mission?d.mission[0]:group===2?d.items[0].difficulty:'';
     const status=run?(current(d,run)?'Tiếp câu '+(run.index+1)+'/'+run.order.length:'Xem kết quả'):d.items.length+' câu';
     return btn('<span><strong>'+d.title+'</strong><small>'+[sub,status].filter(Boolean).join(' · ')+'</small></span>'+(stamp?'<b>✓ Có dấu</b>':'›'),d.id,'hl-route');
    }).join('')+'</div>';
  }else{
   const {run:s}=read(deck);
   if(!s){deck=null;return panel(button,escape);}
   const q=current(deck,s),m=deck.mission,back=btn('‹ '+groups[group],group,'text-button');
   body=back+'<div class="hl-banner">'+sign(m?m[4]:'learn')+'<div><strong>'+deck.title+'</strong>'+
    (m?'<small>'+(q?m[2]:m[3])+'</small>':'')+'</div></div>';
   if(!q){
    body+='<h3>✓ '+(s.order.length===deck.items.length?'Dấu hoàn thành · '+deck.title:'Đã ôn xong')+'</h3><p>Đúng ngay '+(s.order.length-s.missed.length)+'/'+s.order.length+' câu · Tự sửa '+s.missed.length+' câu.</p>'+evidenceSummary(s)+
     (s.missed.length?btn('Ôn lại '+s.missed.length+' câu đã sửa','review','button primary'):'')+btn('Chơi lại cả lượt','again')+btn('Chọn thử thách khác',group);
   }else if(s.proof){
    body+='<p>Cảnh mới · '+(s.index+1)+'/'+s.order.length+' · Vận dụng</p><h3>'+escape(scenes[q.id].task)+'</h3>'+
     evidenceBody(q,s.proof,btn,btn(s.index+1===s.order.length?'Xem kết quả':'Câu tiếp theo',q.id+'-next','button primary'));
   }else{
    const en=group===2?' lang="en"':'';
    body+='<p>Câu '+(s.index+1)+'/'+s.order.length+' · '+q.difficulty+'</p><h3'+en+'>'+escape(q.prompt)+'</h3>';
    if(s.solved){
     body+='<div class="hl-note" role="status"><strong>Đúng rồi! <span'+en+'>'+escape(q.answer)+'</span></strong><p>'+escape(q.explanation)+'</p><small>'+escape(group===2?'Tự soạn theo dạng đọc và viết · '+q.difficulty:q.source)+'</small></div>'+
      (scenes[q.id]?btn('Thử cảnh mới · Tìm căn cứ',q.id+'-apply','button primary'):
       btn(s.index+1===s.order.length?'Xem kết quả':'Câu tiếp theo',q.id+'-next','button primary'));
    }else{
     if(s.tried.length)body+='<div class="hl-note retry" role="status">Thử lại nhé. '+hint(q)+'</div>';
     body+=s.choices.map(i=>s.tried.includes(i)?'<div class="hl-miss">Chưa đúng · <s'+en+'>'+escape(q.choices[i])+'</s></div>':btn('<span'+en+'>'+escape(q.choices[i])+'</span>',q.id+'-'+i)).join('');
    }
   }
  }
  return {title:'Sổ khám phá',caption:'Lớp 4 · 100 câu',glyph:'book',style:'hl-book',body:(warning?'<p role="alert">'+warning+'</p>':'')+body};
 }
 return {action,panel};
}
