// "Phụ một tay": three short jobs beside a villager, one per subject, all from
// the second term of grade 4. The bench in the picture changes as each is done.
import {choice,dice} from './station-rules.js';
import {hash} from './question-bank.js';
import {payReward} from './reward-bonus.js';
import {payWage} from './stall-rules.js';
import {dayKey,freshDay} from './village-history.js';
import {craftValue} from './hero.js';

const num=(prompt,n,explain,hint,extra={})=>({type:'input',prompt,answers:[String(n)],numeric:true,explain,hint,retry:'Chưa khớp. Em tính lại từng bước nhé.',...extra});
const words=(prompt,sentence,vi,explain)=>d=>{
 const list=sentence.split(' '),order=d.shuffle(list.map((_,i)=>i));
 if(order.every((v,i)=>v===i))order.reverse();
 return {type:'order',words:true,prompt,vi,items:order.map(i=>({text:list[i]})),answer:list.map((_,i)=>order.indexOf(i)),accept:[sentence],explain,hint:'Người hoặc vật đứng đầu câu, rồi đến việc làm.'};
};
const adverb=(d,line,right,why)=>choice(d,'Câu “'+line+'” có trạng ngữ chỉ gì?',right,['Thời gian','Nơi chốn','Nguyên nhân','Mục đích','Phương tiện'].filter(x=>x!==right).slice(0,3),why,'Thử hỏi: Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì?');
const en=(d,prompt,right,wrong,explain,hint)=>choice(d,prompt,right,wrong,explain,hint);

export const jobs={
 seed:{verb:'Tưới hết luống rau',done:'Ba luống rau đều đủ nước rồi!',math:[
  d=>{const b=d.p([5,6,8]),a=d.n(1,b-3),c=d.n(1,b-a-1);return num(`Luống thứ nhất cần ${a}/${b} thùng nước, luống thứ hai cần ${c}/${b} thùng. Cả hai cần …/${b} thùng.`,a+c,`${a}/${b} + ${c}/${b} = ${a+c}/${b}. Cùng mẫu số thì cộng tử số.`,'Hai phân số đã cùng mẫu số. Em chỉ cộng tử số.');},
  d=>{const n=d.n(12,24),r=d.n(11,18);return num(`Vườn có ${r} hàng, mỗi hàng ${n} cây rau. Cần tưới bao nhiêu cây?`,n*r,`${n} × ${r} = ${n*r}.`,`Lấy ${n} × ${r%10}, rồi cộng ${n} × ${r-r%10}.`);}],
  vi:[d=>adverb(d,'Để rau mau lớn, Mầm tưới nước mỗi sáng.','Mục đích','“Để rau mau lớn” trả lời câu hỏi Để làm gì?'),d=>adverb(d,'Nhờ cơn mưa đêm qua, luống rau xanh mướt.','Nguyên nhân','“Nhờ cơn mưa đêm qua” trả lời câu hỏi Vì sao?')],
  en:[d=>en(d,'Yesterday I ___ the vegetables.','watered',['water','watering','waters'],'Có “yesterday” nên dùng quá khứ: watered.','“Yesterday” là hôm qua.'),words('Xếp thành câu tiếng Anh.','The farmer is watering the plants','Người nông dân đang tưới cây.','is + watering nói việc đang làm.')]},
 net:{verb:'Đếm cá và thả lại cá con',done:'Cá con đã về ao, giỏ cá lớn đã đầy!',math:[
  d=>{const m=d.n(11,19),t=d.p([-2,-1,1,2]),a=m-t,b=m+t*2,c=m-t;return num(`Ba mẻ lưới được ${a}, ${b} và ${c} con cá. Trung bình mỗi mẻ được mấy con?`,m,`(${a} + ${b} + ${c}) : 3 = ${m}.`,'Cộng cả ba mẻ, rồi chia cho 3.');},
  d=>{const b=d.p([3,4,5]),k=d.n(3,8),a=d.n(1,b-1);return num(`Giỏ có ${b*k} con cá, ${a}/${b} là cá con cần thả lại. Thả mấy con?`,a*k,`${b*k} × ${a}/${b} = ${b*k} : ${b} × ${a} = ${a*k}.`,`Chia ${b*k} thành ${b} phần bằng nhau trước.`);}],
  vi:[d=>choice(d,'Câu nào có hình ảnh nhân hóa?','Chị cá rô hờn dỗi núp dưới lá sen.',['Cá rô bơi dưới lá sen.','Ao có nhiều cá rô.','Cá rô có vảy màu nâu.'],'“Chị”, “hờn dỗi” là từ dùng cho người, ở đây dùng cho cá.','Tìm câu gọi và tả con cá như một con người.'),d=>adverb(d,'Bằng chiếc vợt tre, Tép vớt từng con cá con.','Phương tiện','“Bằng chiếc vợt tre” trả lời câu hỏi Bằng gì?')],
  en:[d=>en(d,'The big fish is ___ than the small fish.','heavier',['heavy','heaviest','more heavy'],'So sánh hai con cá: heavy → heavier.','Câu có “than” là so sánh hai vật.'),d=>en(d,'We ___ five fish this morning. (catch)','caught',['catched','catch','catching'],'Quá khứ của catch là caught.','Động từ này không thêm -ed.')]},
 stamp:{verb:'Xếp sách lên kệ',done:'Kệ sách ngay ngắn, bạn nào cũng tìm được sách!',math:[
  d=>{const n=d.n(12,18),k=d.n(11,24);return num(`Có ${n*k} cuốn sách, xếp đều lên ${n} ngăn. Mỗi ngăn mấy cuốn?`,k,`${n*k} : ${n} = ${k}.`,`Thử lấy ${n} × ${k-k%10} trước.`);},
  d=>{const a=d.n(11,22),b=a+d.n(3,8),c=a+d.n(1,2);return choice(d,`Biểu đồ mượn sách: thứ Hai ${a}, thứ Ba ${b}, thứ Tư ${c} cuốn. Cột nào cao nhất?`,'Thứ Ba',['Thứ Hai','Thứ Tư','Ba cột bằng nhau'],`${b} là số lớn nhất nên cột thứ Ba cao nhất.`,'So sánh ba số với nhau.');}],
  vi:[d=>choice(d,'Tên cơ quan nào viết hoa đúng?','Thư viện Quốc gia Việt Nam',['Thư Viện quốc gia Việt Nam','thư viện Quốc gia Việt Nam','Thư viện quốc gia Việt nam'],'Viết hoa chữ cái đầu của từng bộ phận tạo thành tên.','Tên gồm ba bộ phận: Thư viện, Quốc gia, Việt Nam.'),d=>choice(d,'Chủ ngữ của câu “Những cuốn sách cũ được bọc bìa mới.” là gì?','Những cuốn sách cũ',['Những cuốn sách','được bọc bìa mới','bìa mới'],'Chủ ngữ trả lời câu hỏi Cái gì được bọc bìa mới?','Hỏi: Cái gì được bọc bìa mới?')],
  en:[d=>en(d,'A place with many books you can borrow is a ___.','library',['hospital','market','station'],'Library là thư viện.','Bạn mượn sách ở đâu?'),words('Xếp thành câu tiếng Anh.','She put the books on the shelf','Bạn ấy đã đặt sách lên kệ.','put giữ nguyên ở quá khứ. on the shelf là trên kệ.')]},
 measure:{verb:'Đóng xong chiếc ghế',done:'Ghế đứng vững cả bốn chân!',math:[
  d=>{const [a,b,k]=d.p([[1,2,2],[1,3,2],[1,2,3],[1,4,2]]),c=d.n(1,b*k-a*k-1||1);return num(`Thanh gỗ dài ${b*k-c}/${b*k} m. Cưa bớt ${a}/${b} m thì còn …/${b*k} m.`,b*k-c-a*k,`${a}/${b} = ${a*k}/${b*k}. ${b*k-c}/${b*k} − ${a*k}/${b*k} = ${b*k-c-a*k}/${b*k}.`,`Đổi ${a}/${b} thành phân số có mẫu số ${b*k}.`);},
  d=>{const e=d.n(3,8),a=d.n(3,5),b=d.p([7,8,9]);return num(`Đóng ${a} chiếc ghế hết ${a*e} cái chốt. Đóng ${b} chiếc như thế hết mấy cái chốt?`,b*e,`Một ghế hết ${a*e} : ${a} = ${e} chốt. ${b} ghế hết ${e} × ${b} = ${b*e} chốt.`,'Tìm số chốt của một chiếc ghế trước.');}],
  vi:[d=>choice(d,'Vị ngữ của câu “Bác thợ mộc bào nhẵn từng thanh gỗ.” là gì?','bào nhẵn từng thanh gỗ',['Bác thợ mộc','từng thanh gỗ','Bác thợ mộc bào'],'Vị ngữ nói bác thợ mộc làm gì.','Hỏi: Bác thợ mộc làm gì?'),d=>adverb(d,'Trong xưởng, tiếng búa vang lên đều đều.','Nơi chốn','“Trong xưởng” trả lời câu hỏi Ở đâu?')],
  en:[d=>en(d,'This chair is made of ___.','wood',['would','word','food'],'wood là gỗ.','Bác thợ mộc dùng vật liệu gì?'),d=>en(d,'He ___ a chair last week. (make)','made',['maked','makes','making'],'Quá khứ của make là made.','“last week” là tuần trước.')]},
 scale:{verb:'Cân hàng cho khách',done:'Hai đĩa cân thăng bằng, khách ra về vui vẻ!',math:[
  d=>{const p=d.n(3,9),k=d.n(3,5),n=d.n(6,9);return num(`${k} kg cam giá ${p*k} đồng làng. Mua ${n} kg cam thì trả bao nhiêu đồng làng?`,p*n,`Một kg giá ${p*k} : ${k} = ${p}. ${n} kg giá ${p} × ${n} = ${p*n}.`,'Tìm giá của 1 kg trước.');},
  d=>{const [a,b,c,e]=d.p([[3,4,5,8],[2,3,5,6],[1,2,3,8],[4,5,7,10]]);return choice(d,`Túi mận nặng ${a}/${b} kg, túi ổi nặng ${c}/${e} kg. Túi nào nặng hơn?`,a/b>c/e?'Túi mận':'Túi ổi',[a/b>c/e?'Túi ổi':'Túi mận','Hai túi bằng nhau'],`${a}/${b} = ${a*e/b}/${e}. So với ${c}/${e}.`,`Đổi ${a}/${b} ra mẫu số ${e}.`);}],
  vi:[d=>choice(d,'Dấu ngoặc kép trong câu Cô Quýt bảo: “Mua rau đi cháu!” dùng để làm gì?','Đánh dấu lời nói trực tiếp',['Đánh dấu tên cuốn sách','Nối các từ','Kết thúc câu kể'],'Trong ngoặc kép là đúng lời cô Quýt nói.','Phần trong ngoặc kép là gì của cô Quýt?'),d=>adverb(d,'Sáng sớm, bà con đã họp chợ đông vui.','Thời gian','“Sáng sớm” trả lời câu hỏi Khi nào?')],
  en:[d=>en(d,'How ___ oranges do you want?','many',['much','old','far'],'Đếm được từng quả cam nên dùng How many.','Có đếm được quả cam không?'),d=>en(d,'I would like ___ rice, please.','some',['a','an','many'],'rice không đếm được, dùng some rice.','Có nói “một gạo” được không?')]},
 flag:{verb:'Xếp hàng lên chuyến',done:'Hàng lên đủ, chuyến đi đúng giờ!',math:[
  d=>{const n=d.n(12,25),k=d.n(12,19);return num(`${k} chuyến, mỗi chuyến chở ${n} kiện. Tất cả bao nhiêu kiện?`,n*k,`${n} × ${k} = ${n*k}.`,`Tách ${k} thành 10 và ${k-10}.`);},
  d=>{const r=d.n(1,4),w=d.n(1,4);return choice(d,`Túi có ${r} cờ đỏ và ${w} cờ xanh, không có cờ vàng. Nhắm mắt rút một lá, điều gì không thể xảy ra?`,'Rút được cờ vàng',['Rút được cờ đỏ','Rút được cờ xanh'],'Trong túi không có cờ vàng nên không thể rút được.','Tìm màu không có trong túi.');}],
  vi:[d=>choice(d,'Câu nào dùng dấu gạch ngang để nối tên hai nơi?','Chuyến tàu Hà Nội – Huế sắp chạy.',['– Cháu chào bác ạ!','Tàu chạy từ Hà Nội vào Huế.','Tàu này – tàu nhanh nhất – vừa tới.'],'Dấu gạch ngang ở giữa nối hai tên riêng thành một chặng.','Tìm câu có hai tên địa danh đứng sát dấu gạch ngang.'),d=>adverb(d,'Vì sương mù dày, chuyến thuyền đi chậm.','Nguyên nhân','“Vì sương mù dày” trả lời câu hỏi Vì sao?')],
  en:[d=>en(d,'The boat is ___ the bridge.','under',['between','in','at'],'under là ở bên dưới.','Thuyền chui qua dưới cầu.'),words('Xếp thành câu tiếng Anh.','We went to the island by boat','Chúng tớ đã đến đảo bằng thuyền.','went là quá khứ của go. by boat là bằng thuyền.')]},
 ladle:{verb:'Chia bữa cơm chung',done:'Ai cũng có một bát canh nóng!',math:[
  d=>{const k=d.p([2,3]),b=d.p([4,5,6]);return num(`Nồi canh còn ${k} lít. Mỗi bát đựng 1/${b} lít. Múc được mấy bát?`,k*b,`${k} : 1/${b} = ${k} × ${b} = ${k*b}.`,`Một lít múc được ${b} bát.`);},
  d=>{const n=d.n(4,9),a=d.n(3,5);return num(`${a} mâm cơm có ${a*n} chiếc bát. 8 mâm như thế có mấy chiếc bát?`,8*n,`Một mâm có ${n} bát. 8 mâm có ${n} × 8 = ${8*n} bát.`,'Tìm số bát của một mâm trước.');}],
  vi:[d=>choice(d,'Câu nào có đủ chủ ngữ và vị ngữ?','Nồi canh bốc khói thơm lừng.',['Trong gian bếp nhỏ.','Thơm lừng cả xóm.','Những bát canh nóng hổi.'],'“Nồi canh” là chủ ngữ, “bốc khói thơm lừng” là vị ngữ.','Tìm câu cho biết cái gì và nó thế nào.'),d=>adverb(d,'Dưới gốc đa, mọi người ngồi quây quần.','Nơi chốn','“Dưới gốc đa” trả lời câu hỏi Ở đâu?')],
  en:[d=>en(d,'The soup is hot. Be ___!','careful',['carefully','quiet','hungry'],'Be careful! nghĩa là Cẩn thận nhé!','Canh nóng thì ta nhắc bạn điều gì?'),d=>en(d,'They ___ lunch together yesterday. (have)','had',['haved','has','have'],'Quá khứ của have là had.','“yesterday” là hôm qua.')]},
 wheel:{verb:'Lắp bánh răng cho mô hình',done:'Tách! Bánh răng ăn khớp và quay tít!',math:[
  d=>{const a=d.n(2,4),b=d.p([5,7,9]),c=d.p([1,2,3]),e=d.p([4,8]);return num(`Tính tử số: ${a}/${b} × ${c}/${e} = …/${b*e}`,a*c,`Nhân tử với tử, mẫu với mẫu: ${a} × ${c} = ${a*c}.`,'Nhân hai tử số với nhau.');},
  d=>{const r=d.n(12,28),k=d.n(11,15);return num(`Bánh răng quay ${r} vòng mỗi phút. Sau ${k} phút quay được bao nhiêu vòng?`,r*k,`${r} × ${k} = ${r*k}.`,`Lấy ${r} × 10, rồi cộng ${r} × ${k-10}.`);}],
  vi:[d=>choice(d,'Dấu ngoặc đơn trong “Cối xay gió (bằng tre) quay đều.” dùng để làm gì?','Đánh dấu phần chú thích',['Đánh dấu lời nói','Liệt kê các ý','Kết thúc câu'],'“bằng tre” giải thích thêm cho cối xay gió.','Bỏ phần trong ngoặc, câu vẫn đủ ý.'),d=>adverb(d,'Bằng đôi tay khéo léo, Cót lắp xong bánh răng.','Phương tiện','“Bằng đôi tay khéo léo” trả lời câu hỏi Bằng gì?')],
  en:[d=>en(d,'The robot can ___ very fast.','run',['running','runs','ran'],'Sau can, động từ giữ nguyên.','Nhìn từ “can”.'),d=>en(d,'This machine is the ___ in the village.','newest',['newer','new','most new'],'Nhất trong làng: the newest.','Câu có “the … in the village”.')]}
};
// Three a day, and up to three more for a mayor who has learnt Lòng vì làng.
export const helpLimit=s=>3+(s?craftValue(s,'nghia'):0);
const helpMost=6;
const today=()=>dayKey(new Date());
// A clock moved back never opens a second set of rewards.
export function helpsToday(s,day=today()){const h=s.helps;return !h||freshDay(h.day,day)?[]:h.done;}
export const spotOf=(planet,w)=>planet+':'+w.job.x+','+w.job.y;
export function helpSteps(s,prop,spot){
 const d=dice(hash(['giup',s.seed,s.helps?.total||0,spot].join('|'))),j=jobs[prop];
 return ['math','vi','en'].map((k,i)=>({...d.p(j[k])(d),subject:k,part:['Toán','Tiếng Việt','Tiếng Anh'][i],art:bench(prop,i)}));
}
export function finishHelp(s,spot,first,day=today()){
 if(!/^(earth|moon|mars):-?\d{1,3},-?\d{1,3}$/.test(spot)||!Array.isArray(first)||first.length!==3)return 'Chưa đọc được việc vừa làm.';
 const done=helpsToday(s,day);
 if(done.includes(spot))return 'Hôm nay em đã phụ chỗ này rồi. Mai ghé lại nhé.';
 if(done.length>=helpLimit(s))return 'Hôm nay em đã phụ đủ '+helpLimit(s)+' việc. Mai làm tiếp nhé.';
 s.helps={day:s.helps&&!freshDay(s.helps.day,day)?s.helps.day:day,done:[...done,spot],total:(s.helps?.total||0)+1};
 const prize={};
 ['math','vi','en'].forEach((k,i)=>{prize[k]=payReward(s,k,first[i]?3:1);});
 payWage(s);
 return {prize};
}
export function validHelps(h){
 return h===undefined||!!h&&typeof h==='object'&&/^\d{4}-\d{2}-\d{2}$/.test(h.day)&&Number.isSafeInteger(h.total)&&h.total>=0&&
  Array.isArray(h.done)&&h.done.length<=helpMost&&new Set(h.done).size===h.done.length&&h.done.every(k=>typeof k==='string'&&/^(earth|moon|mars):-?\d{1,3},-?\d{1,3}$/.test(k));
}

// The work bench: three places, filled one by one.
const ink='stroke="#2b211c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const parts={
 seed:on=>`<path d="M-44 24q44-20 88 0v10h-88z" fill="${on?'#6b4226':'#b98a5b'}" ${ink}/>${[-26,0,26].map(x=>on?`<path d="M${x} 16v-20q-18-4-16-20 16 0 16 18 0-20 16-22 2 18-16 24" fill="#5c9a3f" ${ink}/>`:`<path d="M${x} 16v-7" ${ink}/>`).join('')}`,
 net:on=>`<ellipse cy="18" rx="44" ry="16" fill="#5aa7b8" ${ink}/>${on?`<path d="M-26 8q18-20 38-2l14-10v24l-14-10q-20 14-38-2z" fill="#e9853c" ${ink}/><circle cx="-14" cy="6" r="2.5" fill="#2b211c"/>`:'<path d="M-20 18q8-6 16 0m8 4q8-6 16 0" stroke="#fff" stroke-width="3" fill="none"/>'}`,
 stamp:on=>`<path d="M-44 30h88" ${ink}/>${on?[['#c33d27',-36],['#e9b13c',-20],['#1f5a6b',-4],['#5c9a3f',12],['#8a5a9c',28]].map(([c,x],i)=>`<rect x="${x}" y="${-22+i%2*6}" width="14" height="${50-i%2*6}" fill="${c}" ${ink}/>`).join(''):`<rect x="-30" y="16" width="56" height="12" fill="#c33d27" ${ink}/><rect x="-24" y="4" width="50" height="12" fill="#e9b13c" ${ink}/>`}`,
 measure:on=>on?`<path d="M-30-6h60v11h-60zM-24 5v27m48-27v27M-30-6v-28h60v28" fill="#d8994d" ${ink}/>`:`<path d="M-40 20h70v10h-70zM-30 4h64v10h-64z" fill="#d8994d" ${ink}/>`,
 scale:on=>`<path d="M0-26v54m-18 0h36" ${ink}/><path d="M-34 ${on?-16:-4}L34 ${on?-16:-28}" ${ink}/>${[-34,34].map((x,i)=>`<path d="M${x-14} ${(on?-16:i?-28:-4)+20}h28q-14 16-28 0z" fill="#e9b13c" ${ink}/>`).join('')}`,
 flag:on=>`<path d="M-44 10h88l-12 22h-64z" fill="#9a5a32" ${ink}/>${on?`<rect x="-28" y="-12" width="22" height="22" fill="#e9b13c" ${ink}/><rect x="-6" y="-12" width="22" height="22" fill="#c33d27" ${ink}/><rect x="-17" y="-34" width="22" height="22" fill="#5c9a3f" ${ink}/>`:`<path d="M0 10v-40l24 10-24 10" fill="#fff" ${ink}/>`}`,
 ladle:on=>`<path d="M-34 4h68q-4 28-34 28t-34-28z" fill="#f7ecd2" ${ink}/>${on?`<path d="M-30 4q30-14 60 0z" fill="#e9853c" ${ink}/><path d="M-12-10q-8-8 0-16m14 16q-8-8 0-16m14 16q-8-8 0-16" fill="none" ${ink}/>`:''}`,
 wheel:on=>`<g ${ink} fill="${on?'#e9b13c':'#d9cfba'}">${Array.from({length:8},(_,i)=>`<rect x="-6" y="-34" width="12" height="14" transform="rotate(${i*45})"/>`).join('')}<circle r="25"/><circle r="8" fill="#f7ecd2"/></g>`
};
export function bench(prop,n){
 return `<svg class="bench" viewBox="0 0 360 130" role="img" aria-label="Đã xong ${n} trên 3 phần việc"><rect width="360" height="130" fill="#f4e3bd"/><path d="M0 104q90-14 180 0t180 0v26H0z" fill="#dcbf84"/>${[0,1,2].map(i=>`<g transform="translate(${62+i*118} 66)"><g class="${i===n-1?'pop':''}" opacity="${i<=n?1:.55}">${parts[prop](i<n)}</g></g>`).join('')}</svg>`;
}
