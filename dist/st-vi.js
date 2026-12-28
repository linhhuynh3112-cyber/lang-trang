import {choice,inOrder,sorting} from './station-rules.js';
import {hk2Vi,kinds,cores,full} from './hk2-vi.js';
// Vietnamese of the second term: a sentence is a train, each part a wagon.
const ask=(id,d,hard=false)=>{const q=hk2Vi[id][3]({n:d.n,p:d.p,hard});return choice(d,q.prompt,q.answer,q.wrong,q.explain,q.hint,{passage:q.passage});};
const st=(name,note,art,build)=>({name,note,art,build});
const cap=s=>s[0].toUpperCase()+s.slice(1);
const roles=['Trạng ngữ','Chủ ngữ','Vị ngữ'];
function train(d,parts,extra=''){
 const [,t,x,y]=d.p(full),[s,v]=parts?[x,y]:d.p(cores),items=[];
 if(parts)items.push({text:t+',',bin:0,why:'Phần đứng đầu câu, trước dấu phẩy, bổ sung thời gian, nơi chốn, lí do…'});
 items.push({text:parts?s:cap(s),bin:1,why:'Phần này trả lời câu hỏi Ai? Cái gì? Con gì?'},{text:v+'.',bin:2,why:'Phần này cho biết làm gì, thế nào, là gì.'});
 return sorting(d,'Gắn nhãn cho từng toa của đoàn tàu câu.',roles,items,`${items.map(x=>x.text+' là '+roles[x.bin].toLowerCase()).join(' ')}`,'Hỏi “Ai? Cái gì?” để tìm chủ ngữ trước.',{sentence:true,keep:true,vi:'Chọn một toa, rồi chọn nhãn.',...(extra?{passage:extra}:{})});
}
const couple=d=>{const [,t,s,v]=d.p(full);return {...inOrder(d,'Nối các toa thành một câu đúng.',[t+',',s,v+'.'].map(text=>({text})),`“${t}, ${s} ${v}.”`,'Trạng ngữ có dấu phẩy đi đầu, vị ngữ có dấu chấm đi cuối.',{words:true})};};
function stations(d,keys=Object.keys(kinds)){
 const list=d.some(keys,4),items=list.map((k,i)=>({text:d.p(kinds[k][0]),bin:i,why:`Thử hỏi lại: ${kinds[k][2]}`}));
 return sorting(d,'Mỗi trạng ngữ dừng ở ga nào?',list.map(k=>({text:kinds[k][2],label:kinds[k][1]})),items,'Mỗi loại trạng ngữ trả lời một câu hỏi riêng.','Đọc trạng ngữ rồi thử từng câu hỏi.',{match:true});
}
const treeParts=[
 ['Trước cổng trường em có một cây phượng già.','Tán lá phượng xoè rộng như chiếc ô xanh khổng lồ.','Mỗi khi hè sang, hoa nở đỏ rực cả góc sân.','Em yêu cây phượng và sẽ luôn chăm sóc cây.'],
 ['Sau nhà bà ngoại có một cây khế ngọt.','Thân cây xù xì, cành toả ra bốn phía.','Những chùm quả chín vàng, căng mọng nước.','Cây khế gắn với bao kỉ niệm tuổi thơ của em.'],
 ['Bên bờ ao có cây dừa bố em trồng đã lâu.','Thân dừa cao, bạc màu vì mưa nắng.','Từng tàu lá đung đưa trong gió như những chiếc lược.','Em mong cây dừa mãi xanh tốt.']
];
const papers=[
 {name:'thư điện tử',ask:'Sắp xếp các phần của một bức thư điện tử.',items:['Địa chỉ người nhận','Chủ đề thư','Lời chào','Nội dung chính','Lời chúc và kí tên'],explain:'Điền người nhận và chủ đề trước, rồi mới viết lời thư.'},
 {name:'giấy mời',ask:'Sắp xếp các phần của một tấm giấy mời.',items:['Tên giấy: Giấy mời','Kính mời ai','Mời đến việc gì','Thời gian và địa điểm','Người mời kí tên'],explain:'Người nhận cần biết mời ai, việc gì, khi nào và ở đâu.'}
];
const guides=[
 ['Hướng dẫn trồng hạt đậu',['Cho đất vào chậu.','Đặt hạt vào hố nhỏ.','Lấp một lớp đất mỏng.','Tưới nhẹ cho đất ẩm.','Đặt chậu ở nơi có nắng.']],
 ['Hướng dẫn dùng đèn pin',['Mở nắp phía sau.','Lắp pin đúng chiều.','Đậy nắp lại thật chặt.','Bấm công tắc để bật.','Tắt đèn khi dùng xong.']]
];
const thread=['Mở bài','Thân bài','Kết bài'];
function planTree(d){
 const t=d.p(treeParts);
 return sorting(d,'Mỗi câu thuộc phần nào của bài văn tả cây?',thread,t.map((text,i)=>({text,bin:i===0?0:i===3?2:1,why:i===0?'Câu này giới thiệu cây ở đâu, là cây gì.':i===3?'Câu này nói tình cảm của người viết với cây.':'Câu này tả một bộ phận của cây.'})),'Mở bài giới thiệu cây, thân bài tả từng bộ phận, kết bài nêu tình cảm.','Tìm câu giới thiệu và câu nêu tình cảm trước.');
}
const paper=d=>{const p=d.p(papers);return inOrder(d,p.ask,p.items,p.explain,'Nghĩ xem người đọc cần biết điều gì trước.');};
const guide=d=>{const [name,items]=d.p(guides);return inOrder(d,name+': xếp các bước cho đúng.',items,'Người khác làm theo đúng thứ tự này là được.','Việc nào phải xong thì việc sau mới làm được?');};
const feel=d=>choice(d,'Câu nào nêu tình cảm, cảm xúc về một người gần gũi?',...d.p([
 [['Mỗi lần nghe tiếng bà gọi, lòng em lại ấm áp lạ thường.'],['Bà em năm nay sáu mươi tám tuổi.','Bà thường dậy lúc năm giờ sáng.','Nhà bà ở cạnh đình làng.']],
 [['Em thương đôi bàn tay chai sần của bố biết bao.'],['Bố em làm nghề mộc.','Xưởng của bố có ba chiếc cưa.','Bố đi làm bằng xe đạp.']]
]).map((x,i)=>i?x:x[0]),'Câu nêu tình cảm có từ ngữ chỉ cảm xúc: ấm áp, thương, nhớ, yêu…','Tìm từ chỉ cảm xúc.');
export const train4={id:'train',title:'Đoàn tàu câu',kicker:'Ghép toa, gắn nhãn và viết đúng để tàu rời ga.',look:'vi',stages:[
 st('Câu đủ ý','Tuần đầu học kì 2 · Câu','🚉',d=>[ask('vi-sentence',d),ask('vi-sentence',d,true),ask('vi-sentence',d),couple(d)]),
 st('Hai toa chính','Chủ ngữ và vị ngữ','🚃',d=>[train(d,false),train(d,false),ask('vi-main-parts',d),ask('vi-main-parts',d,true)]),
 st('Toa đầu tàu','Nhận biết trạng ngữ','🚂',d=>[train(d,true),train(d,true),ask('vi-adverbial',d),couple(d)]),
 st('Năm nhà ga','Thời gian, nơi chốn, lí do, mục đích, phương tiện','🛤️',d=>[stations(d),stations(d),ask('vi-means',d),ask('vi-means',d,true)]),
 st('Biển tên cơ quan','Viết tên cơ quan, tổ chức','🏛️',d=>[ask('vi-org-name',d),ask('vi-org-name',d,true),ask('vi-org-name',d)]),
 st('Chọn từ cho đắt','Lựa chọn từ ngữ','💎',d=>[ask('vi-word-choice',d),ask('vi-word-choice',d),ask('vi-word-choice',d,true)]),
 st('Đèn tín hiệu','Luyện tập về dấu câu','🚦',d=>[ask('vi-punctuation',d),ask('vi-punctuation',d),ask('vi-punctuation',d)]),
 st('Toa thư và giấy tờ','Tả cây, thư điện tử, giấy mời, hướng dẫn','💌',d=>[planTree(d),paper(d),guide(d),feel(d)])
 ]};
