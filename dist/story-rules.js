// When the long story moves, what it asks for and which parts of the game it opens.
// Everything is read from the save. Only the place in the book is written down, so
// no gift can be collected twice.
import {chapters} from './story-book.js';
import {buildCount,BUILDINGS} from './world.js';
import {stops,stopDone,nextStop,stopName} from './road-rules.js';
import {periodIndex} from './human-history.js';
import {projectGoals} from './town-projects.js';

const lessons=s=>Object.values(s.counts).reduce((a,b)=>a+b,0);
const stars=s=>Object.values(s.starred?.seen||{}).reduce((a,b)=>a+b,0);
const home=s=>s.worlds[s.origin],worlds=s=>Object.values(s.worlds);
const has=(v,types)=>v?Object.values(v.buildings).filter(b=>types.includes(b.type)).length:0;
const sold=s=>s.stall?.sessions||0;
const bool=f=>s=>f(s)?1:0;
// kind, words, how far along, how far to go, button and where it leads, gift [gold, energy, envoys]
const q=(id,who,title,why,at,to,go,cta,gift=[4,4,2],more={})=>({id,who,title,why,at,to,go,cta,gift,...more});
const study=(id,n,title,why)=>q(id,'coc',title,why,lessons,n,['learn'],'Tới Luyện tập',[3,3,3],{unit:'bài'});
const games=(id,n,title,why)=>q(id,'mam',title,why,stars,n,['fest'],'Tới Đại hội',[4,4,4],{unit:'sao'});
const stop=(id,title,why)=>q(id,'coc',title,why,bool(s=>stopDone(s,stops.find(x=>x.id===id))),1,['road'],'Đi tiếp',[4,4,4],{stop:id});
const age=(n,title,why)=>q('era'+n,'son',title,why,bool(s=>s.era>=n),1,['development'],'Xem còn thiếu gì',[8,8,8],{era:n});
const works=(id,p,n,title,why,go=['world'],cta='Mở bản đồ')=>q(id,p==='moon'?'cuoi':'lua',title,why,s=>s.worlds[p]?buildCount(s.worlds[p]):0,n,go,cta,[8,6,6],{unit:'công trình',planet:p});
const tasks={
 lua:[
  study('hoc1',1,'Nhóm lửa bằng một câu đúng','Em chọn một môn rồi trả lời một câu. Mỗi câu đúng là một que củi.'),
  stop('hole','Kéo quả trứng lên khỏi hố','Có thứ gì tròn tròn dưới hố sâu. Thử trên đồ vật, sai thì thử lại.'),
  q('nha1','thu','Dựng một mái nhà mới','Có người mới tới mà chưa có chỗ ngủ.',s=>buildCount(home(s)),1,['build'],'Mở khay xây dựng',[6,6,3]),
  study('hoc4',4,'Giữ lửa cháy: đủ 4 bài','Cả làng cùng học thì lửa mới cháy lâu.')],
 hat:[
  stop('jugs','Nấu đúng lượng nước ấm','Trứng chỉ nở khi nước vừa đủ.'),
  q('cham1','ba','Chăm Ba sừng lần đầu','Nó vừa nở, đang nhìn em chằm chằm.',s=>s.dino?.care||0,1,['dino'],'Tới chỗ Ba sừng'),
  q('xe','mam','Giúp Mầm đưa rau tới bếp','Giỏ của Mầm bị thủng, cà rốt lăn khắp lối.',bool(s=>worlds(s).some(v=>v.cartTrip?.delivered||v.cartTrip?.round)),1,['cart-open'],'Ra chỗ Mầm',[5,5,3]),
  games('sao1',1,'Lấy ngôi sao đầu tiên ở Đại hội','Ba trò đầu tiên đã mở. Chọn trò nào cũng được.'),
  study('hoc10',10,'Chờ hạt nảy mầm: đủ 10 bài','Mỗi ngày tưới một ít, mỗi ngày học một ít.')],
 dong:[
  stop('huong','Đỗ khoa thi Hương','Làng cần một người viết sổ cho rõ ràng.'),
  q('ca1','may','Mở ca làm việc đầu tiên','Chọn việc cho làng rồi xem hàng vào kho.',s=>worlds(s).reduce((n,v)=>n+(v.service?.runs||0),0),1,['economy'],'Mở sổ ca'),
  q('phu1','thu','Phụ một tay cho cư dân','Hỏi xem ai đang bận, rồi làm cùng họ.',s=>s.helps?.total||0,1,['villagers'],'Gặp cư dân'),
  study('hoc17',17,'Khắc kín bảng đất sét: đủ 17 bài','Điều gì học được thì ghi lại.')],
 cho:[
  stop('orders','Trông sân chơi cho đúng lời dặn','Đọc kỹ từng lời rồi hãy làm.'),
  q('sap1','mam','Bán trọn một phiên ở sạp hàng','Nhập hàng, đặt giá, tính lãi rồi chia phần.',sold,1,['stall-open'],'Mở sạp',[6,4,4]),
  q('dau1','thu','Tìm một dấu vết quanh làng','Trong rừng có dấu chân lạ. Xem là của con gì.',s=>worlds(s).reduce((n,v)=>n+(v.foundSites?.length||0),0),1,['nature'],'Mở sổ thiên nhiên'),
  stop('boat','Cân Ba sừng bằng con thuyền','Không có cái cân nào đủ to. Vậy cân bằng gì?'),
  study('hoc24',24,'Phiên chợ đông vui: đủ 24 bài','Người đi chợ ai cũng cần biết tính, biết đọc.')],
 dinh:[
  q('nghe','thu','Chọn nghề cho làng','Gốm, lụa, tranh hay nón. Nghề nào làng em cũng làm được.',bool(s=>home(s).guild),1,['guild'],'Chọn nghề'),
  stop('hoi','Đỗ khoa thi Hội','Kinh đô xa lắm, em ôn kỹ rồi hãy đi.'),
  q('ruoc1','mam','Mở một đêm rước đèn','Em làm trưởng ban hội: xếp đoàn, tính giờ, chia đèn.',s=>s.fest?.nights?.length||0,1,['fest'],'Tới Đại hội',[6,6,6]),
  games('sao4',4,'Góp 4 sao cho cây nêu','Mỗi ngôi sao là một chiếc đèn.')],
 trang:[
  stop('tones','Sửa tấm biển mất dấu','Sai một dấu là thành chữ khác.'),
  stop('ferry','Đưa cả nhóm sang sông','Ai đi cùng ai được, em tính nhé.'),
  stop('legs','Đếm chân gà, chân chó','Câu đố xưa, có nhiều cách nghĩ.'),
  stop('dinh','Đỗ khoa thi Đình','Vua ra đề. Em cứ bình tĩnh.'),
  stop('home','Vinh quy về làng','Cả làng đang đợi ở cổng.'),
  age(1,'Đưa làng sang thời máy móc','Góp lương thực cho dự án chung của làng.')],
 may:[
  q('banh','thu','Tìm chủ nhân chiếc bánh cuối cùng','Bếp có một mẩu giấy và một chiếc bánh. Của ai nhỉ?',s=>s.fieldwork?.cake===3||s.journal?.[0]?.done?1:0,1,['field-go','cake'],'Vào bếp',[6,6,4]),
  q('nang1','son','Nâng một công trình lên cấp 2','Chạm vào một ngôi nhà trên bản đồ, rồi chọn Nâng.',s=>worlds(s).some(v=>Object.values(v.buildings).some(b=>b.level>1))?1:0,1,['story-tip','Chạm vào một công trình trong làng, rồi chọn Nâng.'],'Ra bản đồ',[8,6,4]),
  q('chuyen','may','Chọn mặt hàng chủ lực','Làng mình giỏi trồng trọt, làm sách hay chế tạo?',bool(s=>home(s).specialty),1,['economy'],'Mở dự án'),
  games('sao10',10,'Gom đủ 10 sao','Nhiều tay thì việc nhẹ.'),
  study('hoc60',60,'Thợ máy ham học: đủ 60 bài','Máy mới thì phải học cách dùng.')],
 hang:[
  q('dung3','may','Dựng 3 công trình ngoài xóm cũ','Có xưởng, có chợ, có bến thì hàng mới đi được.',s=>buildCount(home(s)),3,['build'],'Mở khay xây dựng',[8,8,6],{unit:'công trình'}),
  q('phu5','thu','Phụ cư dân 5 lần','Người ta giúp mình, mình giúp lại.',s=>s.helps?.total||0,5,['villagers'],'Gặp cư dân',[6,6,6],{unit:'lần'}),
  q('sap3','mam','Bán trọn 3 phiên ở sạp hàng','Khách quen là nhờ giữ lời.',sold,3,['stall-open'],'Mở sạp',[8,4,6],{unit:'phiên'}),
  q('vuon','thu','Gọi bướm về vườn','Chia nước, chọn hoa rồi dẫn khách.',s=>s.fieldwork?.garden===4?1:0,1,['field-go','garden'],'Ra vườn',[6,8,6]),
  games('sao18',18,'Gom đủ 18 sao','Có trò mới mở ở Đại hội đấy.'),
  age(2,'Giao đủ hàng, đón thời thông tin','Lương thực, học liệu và những điều em đã vận dụng được.')],
 nho:[
  q('dau3','thu','Tìm đủ 3 dấu vết ở một làng','Người nhớ có thể nhầm. Dấu vết thì còn đó.',s=>Math.max(...worlds(s).map(v=>v.foundSites?.length||0)),3,['nature'],'Mở sổ thiên nhiên',[8,8,6],{unit:'dấu'}),
  q('kyuc','thu','Số hóa ký ức của làng','Cất lời kể của bà vào kho tư liệu.',bool(s=>s.history?.done.includes(6)),1,['development'],'Mở kho tư liệu',[8,8,8]),
  q('dieu','may','Làm chiếc diều đón bạn','Thả diều lên thì bạn ở xa cũng thấy.',s=>Math.max(...worlds(s).map(v=>v.kite?.step||0)),3,['kite'],'Làm diều',[6,6,8],{unit:'bước'}),
  games('sao28',28,'Gom đủ 28 sao','Mỗi ngôi sao là một câu chuyện để kể.'),
  study('hoc150',150,'Kho tư liệu đầy lên: đủ 150 bài','Đọc nhiều thì đối chiếu mới chắc.')],
 goi:[
  q('dung2','son','Dựng 2 công trình thời thông tin','Nhà đón khách, trung tâm học tập hoặc vườn nhà kính.',s=>has(home(s),Object.keys(BUILDINGS).filter(k=>BUILDINGS[k].era===2)),2,['build'],'Mở khay xây dựng',[10,8,8],{unit:'công trình'}),
  q('hat1','thu','Mở ngăn hạt giống Trái Đất','Chiếc hộp có ba ngăn, mỗi thế giới một ngăn.',bool(s=>s.seedIslands?.includes('earth')),1,['seeds'],'Đọc manh mối',[8,8,8]),
  games('sao38',38,'Gom đủ 38 sao','Đủ sáng để tàu nhìn thấy đường về.'),
  age(3,'Tiễn đoàn khảo sát đầu tiên','Cả làng góp hàng cho chuyến đi xa.')],
 tau:[
  q('tram','son','Dựng Trạm định cư','Tàu cần chỗ đỗ và chỗ chuẩn bị hành lý.',s=>worlds(s).reduce((n,v)=>n+has(v,['station']),0),1,['build'],'Mở khay xây dựng',[12,10,8]),
  q('trang','ba','Lập làng trên Mặt Trăng','Tiếng gõ thứ nhất phát ra từ đó.',bool(s=>s.worlds.moon),1,['world'],'Mở bản đồ',[10,10,10])],
 trang2:[
  works('trang3','moon',3,'Dựng 3 công trình trên Mặt Trăng','Có hàng xóm thì chú Cuội đỡ buồn.',['build'],'Mở khay xây dựng'),
  q('hat2','cuoi','Mở ngăn hạt giống Mặt Trăng','Chú Cuội giữ manh mối ngay gốc đa.',bool(s=>s.seedIslands?.includes('moon')),1,['seeds'],'Đọc manh mối',[8,8,10],{planet:'moon'}),
  study('hoc245',245,'Kể chuyện cho chú Cuội: đủ 245 bài','Chú thích nghe em kể điều mới học.')],
 hoa:[
  q('hoa1','lua','Lập làng trên Sao Hỏa','Lò đúc của cô Lửa đang đỏ.',bool(s=>s.worlds.mars),1,['world'],'Mở bản đồ',[12,10,10]),
  works('hoa3','mars',3,'Dựng 3 công trình trên Sao Hỏa','Lò đúc cần thợ, thợ cần nhà.',['build'],'Mở khay xây dựng'),
  q('hat3','lua','Mở ngăn hạt giống Sao Hỏa','Ngăn cuối cùng của chiếc hộp.',bool(s=>s.seedIslands?.includes('mars')),1,['seeds'],'Đọc manh mối',[10,10,10],{planet:'mars'})],
 vang:[
  q('banlam','may','Chọn mặt hàng chủ lực cho cả ba làng','Mỗi làng giỏi một việc, góp lại thành đủ.',s=>worlds(s).filter(v=>v.specialty).length,3,['economy'],'Mở dự án',[10,10,10],{unit:'làng'}),
  q('chung','coc','Ba làng cùng góp một chuyến','Mỗi làng giao hàng cho cư dân, rồi dành 12 kiện cho chuyến chung.',s=>s.expeditions?3:worlds(s).filter(v=>v.lastExpedition===1).length,3,['economy'],'Mở dự án',[20,20,20],{unit:'làng'})]
};
export const book=chapters.map((c,i)=>({...c,n:i,tasks:tasks[c.id]}));
export const met=(s,t)=>t.at(s)>=t.to;

function run(s,st,pay){
 const news={tasks:[],chapters:[]};
 for(;;){
  const c=book[st.at];if(!c){st.ready=true;break;}
  for(const t of c.tasks)if(!st.done.includes(t.id)&&met(s,t)){st.done.push(t.id);if(pay){give(s,t.gift);news.tasks.push(t);}}
  const left=c.tasks.filter(t=>!st.done.includes(t.id));
  st.ready=left.every(t=>t.era);
  if(left.length)break;
  st.at++;st.done=[];
  if(pay){give(s,[10,10,10]);news.chapters.push(c);}
 }
 return news;
}
function give(s,[math,vi,en]){s.wallet.math+=math;s.wallet.vi+=vi;s.wallet.en+=en;}
export const beginStory=()=>({at:0,done:[],told:[],ready:false});
// A village from before the story joins at the age it has reached. Everything it
// already uses stays open, and nothing it did earlier is paid again.
function join(s){
 const p=periodIndex(s),at=p<4?p:p===4?4:p===5?6:p===6?8:10,st={at,done:[],told:[],ready:false,old:true};
 run(s,st,false);st.from=st.at;
 return st;
}
export const storyOf=s=>s.story||join(s);
export function noteStory(s){
 if(!s.story){s.story=join(s);return {tasks:[],chapters:[]};}
 return run(s,s.story,true);
}
export const chapterNow=s=>book[storyOf(s).at]||null;
export const tasksNow=s=>{const st=storyOf(s),c=book[st.at];return c?c.tasks.map(t=>({...t,has:Math.min(t.to,t.at(s)),done:st.done.includes(t.id)})):[];};
// One thing to do now. An old village that never walked the road does that first.
export function taskNow(s){
 const st=storyOf(s),list=tasksNow(s),t=list.find(x=>!x.done);
 if(st.old&&nextStop(s))return {id:'duong',who:'coc',title:stopName(nextStop(s)),why:'',go:['road'],cta:'Đi tiếp',stop:nextStop(s).id,to:1,has:0};
 return t||null;
}
export function shortOf(s,t){
 if(!t.era)return t.to>1?`${t.has}/${t.to} ${t.unit||'việc'}`:'';
 const miss=projectGoals(s,t.era).filter(g=>g.value<g.target);
 return miss.length?`${miss[0].label} ${Math.min(miss[0].value,miss[0].target)}/${miss[0].target}`:'Đủ cả rồi, em mở sổ xem nhé';
}

// Which parts of the game are open: [chapter, after this task].
export const doors={
 road:[0,'hoc1'],build:[0,'hole'],village:[1],dino:[1,'jugs'],cart:[1,'cham1'],fest:[1,'xe'],
 work:[2],people:[2],que:[1],region:[2],stall:[3],wild:[3],guild:[4],march:[4],grow:[5],meet:[5],
 world:[6],tales:[6],wonder:[8],space:[11]
};
export const doorNames={
 road:'Đường thành Trạng',build:'Xây dựng',village:'Làng em',dino:'Ba sừng',cart:'Chuyến xe của Mầm',fest:'Đại hội trò chơi',work:'Sổ ca và trợ lý Mây',region:'Tám làng ven sông',que:'Chuyện quê',people:'Phụ việc cư dân',
 stall:'Sạp hàng',wild:'Sổ thiên nhiên và đố vui',guild:'Nghề của làng',march:'Đêm rước',grow:'Phát triển làng',meet:'Hội làng láng giềng',world:'Bản đồ và mở đất',tales:'Bếp, vườn và chuyện làng',wonder:'Diều, hạt giống, sa bàn',space:'Bến tàu vũ trụ'
};
const acts={
 road:'road road-go road-again road-parade',build:'build build-see build-pick',village:'village',dino:'dino dino-care dino-find',
 cart:'cart-open mam-start bread-routes',fest:'fest play-fest fest-from-study',
 que:'que que-music',region:'region region-visit region-race region-home',
 work:'economy commons adviser serve-town shift-report air see-service',people:'villagers lend-hand',
 stall:'stall-open',wild:'nature explore explore-quests',guild:'guild',grow:'development',meet:'neighbours duo begin-cup cup-study square-show',
 world:'world expand-land',tales:'field-go trail flowerFair archive tailor seasons story-start claim grove trail-view',
 wonder:'kite seeds model coordinates',space:'space'
};
const doorOf=Object.fromEntries(Object.entries(acts).flatMap(([d,list])=>list.split(' ').map(a=>[a,d])));
export function isOpen(s,door){
 const st=storyOf(s),need=doors[door];
 if(st.old||st.all||!need)return true;
 return st.at>need[0]||st.at===need[0]&&(!need[1]||st.done.includes(need[1]));
}
export const canUse=(s,act)=>!doorOf[act]||isOpen(s,doorOf[act]);
export const doorFor=act=>doorOf[act];
export const doorsBetween=(a,b)=>Object.keys(doors).filter(d=>!isOpen(a,d)&&isOpen(b,d));
export const nextDoors=s=>{const st=storyOf(s);return st.old||st.all?[]:Object.keys(doors).filter(d=>!isOpen(s,d));};
// Three games on the first visit, five in the next age, then the fair grows with stars.
export const fairSize=s=>{const st=storyOf(s);return st.old||st.all||st.at>3?8:st.at>1?5:3;};

// Scenes wait here until the child has seen them, once each.
export function sceneNow(s){
 const st=storyOf(s);if(st.old&&!s.story)return null;
 // An old village already stands inside its chapter: it hears the end of that one first.
 const from=st.old?st.from:0,wait=(i,part)=>{const id=(part==='open'?'mo-':'het-')+book[i].id;return st.told.includes(id)?null:{id,chapter:book[i],part};};
 for(let i=from;i<=st.at&&i<book.length;i++){
  const x=!(st.old&&i===from)&&wait(i,'open')||i<st.at&&wait(i,'close');
  if(x)return x;
 }
 return null;
}
export function tellScene(s,id){
 const st=s.story;if(!st||!/^(mo|het)-/.test(id)||!book.some(c=>id.endsWith('-'+c.id)))return 'Không có cảnh này.';
 if(!st.told.includes(id))st.told.push(id);
}
export function validStory(s){
 const st=s.story;if(st===undefined)return true;
 const words=a=>Array.isArray(a)&&a.length<=80&&new Set(a).size===a.length&&a.every(x=>typeof x==='string'&&/^[a-z0-9-]{1,24}$/.test(x));
 return !!st&&typeof st==='object'&&!Array.isArray(st)&&Number.isInteger(st.at)&&st.at>=0&&st.at<=book.length&&words(st.done)&&words(st.told)&&typeof st.ready==='boolean'&&
  [st.old,st.all].every(b=>b===undefined||typeof b==='boolean')&&(st.from===undefined||Number.isInteger(st.from)&&st.from>=0&&st.from<=book.length);
}
