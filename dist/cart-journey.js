import {validRoute,guiding,guide} from './sign-route.js';
import {validWood,woodMove,inWorkshop} from './wood.js';
import {noteFor} from './supper.js';
import {validMail,openLetter,currentLetter,directions,tip,checkLetter} from './mail.js';
import {original} from './basket-lesson.js';
import {beginSet,clue,current,explain,pending,validRecords} from './basket-record.js';
// Each accepted move carries the village and trip revision drawn on screen.
export const dishes=['Canh cà rốt cong','Súp nắng đầu mùa','Canh vườn của Mầm'];
export const activities=['portions','water','shelf','message','sign','order'];
export const loads={food:'rau vườn',books:'học liệu',craft:'dụng cụ'};
export const planets={earth:'Trái Đất',moon:'Mặt Trăng',mars:'Sao Hỏa'};
const stages=['intro','load','road','arrived'];
export const signTexts=['Qua nhà mái xanh','Rẽ ở cây bàng','Rẽ ở bờ ao'];
const natural=n=>Number.isSafeInteger(n)&&n>=0;
export function initialTrip(){return {rev:0,round:0,stage:'intro',slots:[0,0,0],force:1,catcher:1,sail:0,path:0,steps:0,delivered:false,task:'',pieces:[],done:[],dish:-1,promise:'',keepsakes:[],cargo:'food'};}
export function trip(s){return s.worlds[s.active].cartTrip??initialTrip();}
export function validTrip(t){
 if(t===undefined)return true;
 return !!t&&validMail(t)&&natural(t.rev)&&natural(t.round)&&stages.includes(t.stage)&&Array.isArray(t.slots)&&t.slots.length===3&&t.slots.every(n=>[-1,0,1].includes(n))&&validRecords(t)&&
 [1,2,3].includes(t.force)&&[1,2,3].includes(t.catcher)&&[0,1].includes(t.sail)&&[0,1].includes(t.path)&&natural(t.steps)&&t.steps<=3&&typeof t.delivered==='boolean'&&
 (t.task===''||activities.includes(t.task))&&Array.isArray(t.pieces)&&t.pieces.length<=12&&t.pieces.every(n=>natural(n)&&n<8)&&
 validWood(t)&&validRoute(t)&&
 (t.task!=='shelf'||(t.pieces.length<=1||t.pieces.length===4)&&t.pieces.every((n,i)=>n<=[5,2,2,1][i]))&&
 Array.isArray(t.done)&&t.done.length<=activities.length&&new Set(t.done).size===t.done.length&&t.done.every(n=>activities.includes(n))&&
 [-1,0,1,2].includes(t.dish)&&['','basket','table'].includes(t.promise)&&Array.isArray(t.keepsakes)&&t.keepsakes.length<=2&&new Set(t.keepsakes).size===t.keepsakes.length&&t.keepsakes.every(n=>['basket','table'].includes(n))&&Object.hasOwn(loads,t.cargo)&&
 (t.supper===undefined||(t.delivered&&t.keepsakes.length>0&&['retry','shared'].includes(t.supper)))&&
 (t.sign===undefined||[1,2].includes(t.sign))&&(t.card===undefined||Object.hasOwn(loads,t.card))&&(t.feedback===undefined||typeof t.feedback==='string'&&t.feedback.length<260);
}
export function weights(s,t){return current(t)?.kg??original(s.seed,t.round);}
export function tilt(s,t){return weights(s,t).reduce((sum,n,i)=>sum+n*t.slots[i],0);}
export function landing(t){return t.force;}
export function shelter(s){
 const works=Object.values(s.worlds[s.active].buildings).filter(b=>b.type==='workshop');
 return works.some(b=>b.x>=0)?0:1;
}
export function orderSize(s,t){return 2+(t.round%2);}
// Shelf pieces hold wedge, ruler origin, confirmed ends and second shelf flag.
// Older drafts contain just the wedge. Keep their original height and choice.
export function shelfReading(t){
 const [wedge=0,origin=1,ends=0,second=0]=t.pieces;
 return {wedge,origin,ends,second};
}
export function targetDepth(s){
 const t=trip(s);
 return 2+(s.seed+(t.task==='shelf'?shelfReading(t).second:0))%3;
}
function shelfTip(t){
 const {ends}=shelfReading(t);
 if(!ends)return 'Dò từ đường sàn sang thước. Vạch đầu có thể khác 0.';
 if(ends===1)return 'Dò ngang từ đáy chân kệ khi giữ ngang, không đo đến mặt kệ.';
 return 'Đếm các khoảng giữa hai vạch, hoặc lấy số trên trừ số dưới.';
}
export function hint(s,t){
 if(t.task==='message')return directions(t);
 if(t.task)return ({shelf:shelfTip(t),sign:'Nếu chỉ thấy màu mái, người đi đường có phân biệt được hai ngôi nhà không?',order:'Đếm cốc mẫu rồi so từng chiếc với túi của em.',portions:'Vừng chỉ vào từng lá chuối. Mỗi lá đã có đúng một bát chưa?',water:'Mầm ghép mỗi cây với một giọt. Bên nào thừa, bên nào thiếu?'})[t.task];
 if(t.stage==='load')return 'Mầm đặt một ngón tay dưới trục xe. Bên nào đang kéo tay Mầm xuống?';
 return ({earth:'Nhìn tấm ván nối hai bờ trước khi đẩy.',moon:'Một nấc lực đưa kiện qua một cột mốc. Hãy cho Neo đứng ở nơi kiện sẽ rơi.',mars:'Cờ chỉ chiều gió. Dọc tường chắn gió, xe có thể giương buồm mà giữ được hàng.'})[s.active];
}
export function yardTargets(task){
 if(task==='water')return [2,3];
 if(task==='portions')return [3,2];
}
export function taskFeedback(s,t){
 const p=t.pieces;
 if(t.task==='shelf'){
  const {wedge,ends}=shelfReading(t);
  if(ends!==2)return shelfTip(t);
  if(!wedge)return 'Chọn độ dày bằng hiệu hai số em vừa đọc.';
  if(wedge<targetDepth(s))return 'Bên phải còn thấp. Thử miếng dày hơn nhé.';
  if(wedge>targetDepth(s))return 'Bên phải cao quá. Thử miếng mỏng hơn nhé.';
  return '';
 }
 if(t.task==='sign'){
  if(p.length!==2||p[0]!==0)return 'Em hãy viết màu mái trước rồi thêm một dấu mốc.';
  if(p[1]!==1)return 'Khách đang đứng cạnh ao. Em cần dẫn khách đến lớp dưới tán bàng.';
  return '';
 }
 if(t.task==='message')return directions(t);
 if(t.task==='order'){
  const wrong=p.findIndex(size=>size!==0);
  if(wrong>=0)return '“Small, please.” Cốc số '+(wrong+1)+' còn lớn. Em chạm vào cốc để đổi cỡ nhé.';
  const count=orderSize(s,t);
  if(p.length<count)return 'Còn thiếu cốc. Em đọc lại số lượng trong lời khách nhé.';
  if(p.length>count)return 'Túi thừa cốc. Em lấy bớt ra nhé.';
  return '';
 }
 const targets=yardTargets(t.task)??[3,2],counts=[p.filter(n=>n===0).length,p.filter(n=>n===1).length];
 const off=counts.findIndex((n,i)=>n!==targets[i]);
 return off<0?'':(t.task==='water'?'Luống ':'Bàn ')+(off+1)+(counts[off]<targets[off]?' vẫn còn thiếu.':' đang nhận quá nhiều.');
}
function deliver(s,t){
 t.stage='arrived';t.feedback='Vừng đã dỡ hàng. Em có thể xếp lại xe để thử một cách khác.';
 if(t.delivered)return;
 t.delivered=true;
 // The three display baskets represent one crate of produce from the introductory harvest.
 const v=s.worlds[s.active],first=s.active===s.origin&&s.era===0;
 if(first&&(v.shipments?.[1]?.food||0)<6){
  const ledger=v.shipments??={},row=ledger[1]??={};row.food=(row.food||0)+1;
  t.feedback='Vừng đã đặt một kiện rau cạnh bếp. Bữa cơm đầu làng có thêm một phần nguyên liệu.';
 }else{
  const stock=s.supplies??={food:0,books:0,craft:0};stock.food++;
  t.feedback='Vừng vừa nhận một kiện rau và ghi vào kho chung.';
 }
}
export function cartMove(s,planet,revision,op,value){
 if(planet!==s.active)return 'Em hãy mở lại chuyến xe ở làng hiện tại.';
 const t=trip(s);
 if(t.rev!==revision)return 'Chuyến xe đã thay đổi. Em hãy xem lại xe.';
 const n=Number(value),v=s.worlds[planet];
 if(op==='guide'||guiding(t)){
  const error=guide(t,s.seed,op,value);
  if(error)return error;
  t.rev++;v.cartTrip=t;return '';
 }
 if(op==='workshop'||inWorkshop(t)){
  const error=woodMove(s.seed,t,op,value);
  if(error)return error;
  if(op!=='hint')t.feedback='';
  t.rev++;v.cartTrip=t;return '';
 }
 const editingCup=t.task==='order'&&(op==='swap'||op==='remove');
 const measuring=t.task==='shelf'&&(op==='mark'||op==='slide');
 if(t.task&&!measuring&&!editingCup&&!['back','undo','remove','take','transfer','piece','check','hint'].includes(op))return 'Em hãy cất đồ trên bàn trước.';
 if(t.task==='message'&&!t.mail)openLetter(t,true);
 if(t.mail?.receipt){
  if(op==='mail-close'){openLetter(t);t.feedback='';t.rev++;return '';}
  if(op!=='check')openLetter(t);
 }
 let feedback='';
 const row=planet==='earth'?current(t):null;
 if(pending(row)&&['place','depart','hint'].includes(op))return 'Em dự đoán trước khi thử nhé.';
 if(op==='start'&&t.stage==='intro'){
  t.stage='load';
  if(planet==='earth')beginSet(t,s.seed);
 }
 else if(op==='guess'&&t.stage==='load'&&pending(row)&&['-1','0','1'].includes(value)){
  row.guess=n;
  feedback='Đã giữ dự đoán đầu tiên. Giờ em xếp ba giỏ cho xe cân nhé.';
 }
 else if(op==='place'&&t.stage==='load'&&!t.task){
  const [i,side]=String(value).split(',').map(Number);
  if(![0,1,2].includes(i)||![-1,0,1].includes(side))return 'Hãy chọn giỏ và một bên xe.';
  t.slots[i]=side;
 }else if(op==='depart'&&t.stage==='load'){
  if(t.slots.includes(0))feedback='Còn giỏ dưới đất. Mầm giữ xe cho em xếp tiếp.';
  else{
   if(row)row.tries++;
   const delta=tilt(s,t);
   if(delta)feedback=row?'Dây buộc chùng một bên. '+(delta>0?'Phải nặng hơn trái':'Trái nặng hơn phải')+
    ' '+Math.abs(delta)+' kg. Thử chuyển một giỏ nhé.':'Dây buộc chùng một bên. Em có thể chuyển ngay một giỏ.';
   else{
    t.stage='road';
    if(row){row.done=true;feedback=explain(row);}
   }
  }
 }else if(t.stage==='road'&&['force','catcher','sail','path'].includes(op)){
  const settings={earth:['path'],moon:['force','catcher'],mars:['sail','path']};
  if(!settings[planet].includes(op))return 'Dụng cụ này thuộc tuyến khác.';
  const choices=op==='force'||op==='catcher'?[1,2,3]:[0,1];
  if(!choices.includes(n))return 'Vị trí chưa hợp lệ.';
  t[op]=n;
 }else if(op==='push'&&t.stage==='road'){
  if(planet==='moon'&&(landing(t)!==t.catcher||landing(t)===1))feedback=landing(t)===1?'Kiện chạm mép khe. Thử đẩy xa thêm một cột mốc.':'Kiện hạ xuống ở cột '+landing(t)+'. Neo đang đứng ở cột '+t.catcher+'.';
  else if(planet==='mars'&&t.sail&&t.path!==shelter(s))feedback='Gió tạt ngang buồm. Hạ buồm hoặc đi sát tường để giữ kiện.';
  else{
   let stride=1;
   if((planet==='earth'&&t.path===0)||(planet==='mars'&&t.sail))stride=2;
   if(planet==='earth'&&value==='along')stride=3;
   t.steps=Math.min(3,t.steps+stride);
   if(t.steps===3)deliver(s,t);
   else feedback='Xe đã tới cột mốc '+t.steps+' trên 3.';
  }
 }else if(op==='replay'&&t.stage==='arrived'&&!t.task){
  Object.assign(t,{round:t.round+1,stage:'load',steps:0,slots:[0,0,0],force:1,catcher:1,sail:0,path:0});
  if(planet==='earth')beginSet(t,s.seed);
 }else if(op==='dish'&&t.delivered&&[0,1,2].includes(n))t.dish=n;
 else if(op==='promise'&&!t.promise&&t.delivered&&['basket','table'].includes(value)&&!t.keepsakes.includes(value))t.promise=value;
 else if(op==='keep'&&t.promise&&value===t.promise){
  t.keepsakes.push(t.promise);t.promise='';feedback=value==='basket'?'Mầm nhấc thử giỏ. “Quai mới chắc quá!”':'Vừng đặt chiếc bát đầu tiên lên bàn em vừa lắp.';
 }else if(op==='supper'&&planet==='earth'&&t.delivered&&t.stage==='arrived'&&t.keepsakes.length&&t.supper!=='shared'&&['0','1'].includes(value)){
  t.supper=n===noteFor(s,t).target?'shared':'retry';
 }else if(op==='activity'&&t.delivered&&activities.includes(value)){
  delete t.wood;delete t.route;
  t.task=value;t.pieces=[];
  if(value==='shelf'&&t.done.includes('shelf'))t.pieces=[0,2,0,1];
  if(value==='message'){
   openLetter(t);t.pieces=t.mail.draft.slice();
   if(t.mail.tries)feedback=directions(t);
  }
 }
 else if(op==='back'&&t.task){
  if(t.task==='message')t.mail.draft=t.pieces.slice();
  t.task='';t.pieces=[];
 }
 else if(measuring){
  const {wedge,origin,ends,second}=shelfReading(t);
  if(op==='slide'){
   t.pieces=[wedge,(origin+1)%3,0,second];
   feedback='Thước đã dịch. Khe vẫn thế. Đọc lại từ sàn nhé.';
  }else{
   if(!natural(n)||n>6||String(n)!==value||ends>=2)return 'Em chọn một vạch trên thước nhé.';
   const correct=ends?origin+targetDepth(s):origin;
   if(n!==correct){
    feedback='Vạch '+n+' '+(n<correct?'thấp hơn ':'cao hơn ')+(ends?'đáy chân kệ.':'mặt sàn.')+' Dò ngang lại nhé.';
   }else{
    t.pieces=[wedge,origin,ends+1,second];
    feedback=ends?shelfTip(t):'Đã đánh dấu sàn. Tìm vạch ngang đáy chân kệ.';
   }
  }
 }else if(op==='undo'&&t.task==='shelf'){
  t.pieces[0]=0;
 }else if(editingCup){
  if(!natural(n)||n>=t.pieces.length||String(n)!==value)return 'Em chọn một cốc trong túi nhé.';
  if(op==='remove')t.pieces.splice(n,1);
  else t.pieces[n]=t.pieces[n]===0?1:0;
 }else if(op==='undo'&&t.task)t.pieces.pop();
 else if(op==='remove'&&t.task==='message'&&natural(n)&&n<t.pieces.length)t.pieces.splice(n,1);
 else if((op==='take'||op==='transfer')&&yardTargets(t.task)){
  if(value!=='0'&&value!=='1')return 'Em chọn bên trái hoặc bên phải nhé.';
  // Keep the relative order of everything the child chose to leave in place.
  const index=t.pieces.lastIndexOf(n);
  if(index<0)return 'Bên này đang trống.';
  if(op==='take')t.pieces.splice(index,1);
  else t.pieces[index]=1-n;
 }
 else if(op==='piece'&&t.task){
  const allowed={shelf:[1,2,3,4,5],message:[0,1,2,3],sign:[0,1,2],order:[0,1],water:[0,1],portions:[0,1]};
  if(t.task==='order'&&t.pieces.length>=12)return 'Túi đầy rồi. Em lấy bớt cốc ra nhé.';
  if(yardTargets(t.task)&&t.pieces.length>=12)return 'Hãy lấy bớt một phần trước nhé.';
  if(!allowed[t.task].includes(n))return 'Em hãy chọn một vật trên bàn.';
  if(t.task==='shelf')t.pieces[0]=n;
  else if(t.task==='message'){
   const i=t.pieces.findIndex(k=>k===n||(n>=2&&k>=2));
   if(i<0&&t.pieces.length<3)t.pieces.push(n);
   else if(i>=0)t.pieces[i]=n;
   else feedback='Chạm mảnh trong câu để bỏ rồi chọn lại nhé.';
  }else if(t.pieces.length<12)t.pieces.push(n);
 }else if(op==='check'&&t.task){
  feedback=t.task==='message'?checkLetter(t):taskFeedback(s,t);
  if(!feedback){
   if(!t.done.includes(t.task))t.done.push(t.task);
   if(t.task==='sign')t.sign=t.pieces[1];
   feedback=({sign:'Khách đã đến lớp. Tấm biển của em được gắn cạnh trường.',shelf:'Kệ đã đứng thẳng. Mực xếp tập mẫu lên kệ mới.',message:'Bác đã trao thư cho '+currentLetter(t).who+'.',order:'Khách kiểm túi rồi gật đầu: “Thank you!”',water:'Hai luống đã đủ nước. Mầm khóa van.',portions:'Năm người đã có phần ăn. Vừng mời cả bàn ngồi xuống.'})[t.task];
   t.task='';t.pieces=[];
  }
 }else if(op==='dispatch'&&t.delivered&&Object.hasOwn(loads,value)&&s.active===s.origin){
  const dest=Object.values(s.worlds).find(w=>w.planet!==s.origin&&!w.cartTrip?.card);
  if(!dest)return 'Cần một làng mới chưa nhận bưu thiếp.';
  if(!(s.supplies?.[value]>0))return 'Kho chưa có kiện hàng này.';
  s.supplies[value]--;const remote=dest.cartTrip??=initialTrip();remote.card=value;remote.rev++;t.cargo=value;
  feedback='Neo mang một kiện '+loads[value]+' đến '+planets[dest.planet]+'. Bưu thiếp đã treo tại nhà.';
 }else if(op==='hint'&&row&&!t.task&&t.stage==='load'){
  row.help=Math.min(3,row.help+1);
  feedback=clue(row,t.slots);
 }else if(op==='hint')feedback=t.task==='message'?tip(t):hint(s,t);
 else return 'Việc này chưa sẵn sàng.';
 if(t.task==='message'&&['piece','undo','remove'].includes(op))t.mail.stop=0;
 // Keep the requested model visible while editing, until the next check.
 if(t.task==='order'&&(editingCup||op==='piece'||op==='undo')&&t.feedback===hint(s,t))feedback=t.feedback;
 if(op!=='push'||t.stage!=='arrived')t.feedback=feedback;
 t.rev++;v.cartTrip=t;return '';
}

export function cartMemory(t,prop,name){
 if((!name||name==='Mầm')&&prop==='seed'&&t.keepsakes.includes('basket'))return 'Tớ thử nhấc giỏ lên rồi. Chiếc quai hai đứa sửa chắc thật, hôm nay chẳng rơi một củ nào!';
 if((!name||name==='Vừng')&&prop==='ladle'&&t.keepsakes.includes('table'))return 'Chiếc bàn mình lắp đã có bát đũa. Tớ để cho em một chỗ ở đầu bàn.';
 if(['seed','ladle'].includes(prop)&&t.dish>=0)return 'Hôm nay trên bảng thực đơn có món “'+dishes[t.dish]+'”. Tớ vẫn nhớ chuyến rau đầu tiên của em.';
 if(['stamp','measure'].includes(prop)&&t.done.includes('shelf'))return 'Tập mẫu vẫn đứng thẳng trên chiếc kệ em đã chêm. Tớ vừa xếp thêm một cuốn ở đầu hàng.';
 if(prop==='flag'&&t.card)return 'Bưu thiếp đã tới nhà rồi! Tớ vẽ đúng kiện '+loads[t.card]+' em gửi trên chuyến ấy.';
 return '';
}
