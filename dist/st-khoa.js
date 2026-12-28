import {choice,inOrder,sorting} from './station-rules.js';
// Khoa học 4, học kì 2: nấm, dinh dưỡng, an toàn, chuỗi thức ăn.
const pic=(text,art,why)=>({text,art,why});
const st=(name,note,art,build)=>({name,note,art,build});
const ink='stroke="#3a2b33" stroke-width="3" stroke-linejoin="round"';
const cap=()=>`<path d="M60 130Q70 40 200 36t140 94Q200 160 60 130z" fill="#d9663f" ${ink}/><g fill="#fff3df"><circle cx="130" cy="92" r="11"/><circle cx="200" cy="70" r="13"/><circle cx="272" cy="96" r="10"/></g>`;
const mushroom={w:400,h:300,draw:()=>`<svg viewBox="0 0 400 300" role="img" aria-label="Hình vẽ một cây nấm"><rect width="400" height="300" fill="#dff0d2"/><path d="M0 236q200-26 400 0v64H0z" fill="#9b7347"/><path d="M172 138q-4 60-14 104h84q-12-44-14-104z" fill="#fbeedb" ${ink}/>${cap()}<path d="M160 240q-6 20-16 38M182 244q0 20-6 40M218 244q2 22 8 40M240 240q8 20 18 36" fill="none" stroke="#fbeedb" stroke-width="7" stroke-linecap="round"/></svg>`,
 spots:[{x:110,y:44,w:180,h:80,label:'phần trên cùng, xoè rộng'},{x:150,y:150,w:100,h:76,label:'phần đứng ở giữa'},{x:130,y:238,w:144,h:56,label:'phần dưới cùng, bám vào đất'}]};
const mushParts=()=>({type:'sort',prompt:'Gắn tên cho từng bộ phận của nấm.',vi:'Chọn tên rồi chạm vào hình.',match:true,scene:mushroom,bins:mushroom.spots.map(s=>({text:s.label})),items:[{text:'Mũ nấm',bin:0},{text:'Thân nấm',bin:1},{text:'Chân nấm',bin:2}],explain:'Nấm thường có mũ nấm, thân nấm và chân nấm.',hint:'Mũ ở trên cùng, chân bám vào nơi nấm sống.'});
const live=d=>({type:'multi',prompt:'Nấm có thể sống ở những nơi nào?',items:d.shuffle([pic('Đất ẩm','🌱'),pic('Gỗ mục','🍂'),pic('Rơm rạ ẩm','🌾'),pic('Thức ăn để lâu','🍞'),pic('Sắt nung đỏ','🔥','Nơi quá nóng và khô không phải chỗ nấm sống.')]),explain:'Nấm sống ở nhiều nơi ẩm: đất, gỗ mục, rơm rạ, thức ăn để lâu.',hint:'Nấm ưa chỗ ẩm và có chất dinh dưỡng.'});
const answers=(step,bad)=>({...step,answer:step.items.map((x,i)=>bad.includes(x.text)?-1:i).filter(i=>i>=0)});
const wild=d=>choice(d,'Đi rừng, Vừng thấy một cây nấm rất đẹp. Vừng nên làm gì?','Không hái, không ăn, báo người lớn',['Nếm thử một chút','Hái về nấu canh','Chọn cây màu trắng để ăn'],'Nhiều nấm độc trông rất giống nấm ăn. Nấm lạ thì không hái, không ăn.','Nhìn bằng mắt không thể biết chắc nấm có độc hay không.');
const useMush=d=>sorting(d,'Nấm men hay nấm mốc?',['Nấm men giúp làm ra','Bị nấm mốc làm hỏng'],[pic('Bánh mì nở xốp','🥖'),pic('Bột làm bánh bao nở phồng','🥟'),pic('Lạc có mốc xanh','🥜'),pic('Quả cam mọc lông trắng','🍊')].map((x,i)=>({...x,bin:i<2?0:1})),'Nấm men dùng để làm bánh. Thực phẩm bị mốc thì bỏ đi, không ăn.','Nhìn xem món nào vẫn ăn được.');
const keep=d=>answers({type:'multi',prompt:'Cách nào giúp thực phẩm lâu bị nấm mốc?',items:d.shuffle([pic('Phơi khô','☀️'),pic('Để tủ lạnh','🧊'),pic('Đậy kín, để nơi khô','🥡'),pic('Ướp muối','🧂'),pic('Để chỗ ẩm và ấm','💧','Ẩm và ấm giúp nấm mốc mọc nhanh hơn.')]),explain:'Làm khô, làm lạnh, ướp muối, để nơi khô thoáng giúp hạn chế nấm mốc.',hint:'Nấm mốc thích nơi ẩm và ấm.'},['Để chỗ ẩm và ấm']);
const moldy=d=>choice(d,'Lát bánh mì có một góc mốc xanh. Mầm nên làm gì?','Bỏ cả lát bánh',['Cắt góc mốc rồi ăn','Nướng lại rồi ăn','Lau sạch rồi ăn'],'Nấm mốc có thể lan bên trong mà mắt không thấy. Chất độc của nó có thể vẫn còn sau khi nấu.','Phần nhìn thấy chưa phải là tất cả.');
const foods=[['cơm','🍚',0],['bánh mì','🍞',0],['khoai lang','🍠',0],['ngô','🌽',0],['cá','🐟',1],['trứng','🥚',1],['thịt gà','🍗',1],['tôm','🦐',1],['dầu ăn','🍶',2],['bơ','🧈',2],['cà rốt','🥕',3],['rau cải','🥬',3],['cam','🍊',3],['cà chua','🍅',3]];
const groups=['Chất bột đường','Chất đạm','Chất béo','Vi-ta-min và chất khoáng'];
const nutrients=d=>sorting(d,'Thực phẩm này chứa nhiều chất gì?',groups,d.shuffle([0,1,2,3].flatMap(g=>d.some(foods.filter(f=>f[2]===g),g===2?1:2))).map(([t,a,bin])=>({text:cap1(t),art:a,bin})),'Bột đường cho năng lượng, đạm giúp cơ thể lớn, béo dự trữ năng lượng, vi-ta-min và khoáng giúp cơ thể khoẻ mạnh.','Cơm và khoai cùng nhóm. Cá và trứng cùng nhóm.');
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const plate=d=>({type:'multi',prompt:'Bày một bữa trưa đủ bốn nhóm chất.',vi:'Chọn 1 món bột đường, 1 đến 2 món đạm, 1 món béo và ít nhất 2 món rau quả.',items:d.shuffle([0,1,2,3].flatMap(g=>d.some(foods.filter(f=>f[2]===g),[2,3,2,4][g]))).map(([t,a,group])=>({text:cap1(t),art:a,group})),
 groups:[{min:1,max:1,less:'Đĩa chưa có món cho năng lượng như cơm, khoai.',much:'Hơi nhiều món bột đường. Bớt một món nhé.'},{min:1,max:2,less:'Đĩa còn thiếu chất đạm.',much:'Quá nhiều món đạm trong một bữa.'},{min:1,max:1,less:'Đĩa còn thiếu một chút chất béo.',much:'Bữa ăn chỉ cần một ít chất béo.'},{min:2,max:4,less:'Thêm rau và quả nữa nhé.',much:''}],explain:'Đủ bốn nhóm chất, lại nhiều rau quả. Đổi món mỗi ngày càng tốt.',hint:'Đi lần lượt từng nhóm: bột đường, đạm, béo, rau quả.'});
const roles=d=>sorting(d,'Mỗi nhóm chất giúp cơ thể điều gì?',groups.map(text=>({text})),['Cung cấp năng lượng để vận động','Giúp cơ thể lớn lên, thay tế bào già','Dự trữ năng lượng, giúp hoà tan một số vi-ta-min','Giúp cơ thể khoẻ mạnh, chống lại bệnh'].map((text,bin)=>({text,bin})),'Không nhóm nào thay thế được nhóm nào.','Chất đạm có nhiều trong cá, trứng: giúp em lớn.',{match:true});
const illness=d=>sorting(d,'Nối thói quen với điều dễ xảy ra.',['Dễ thừa cân, béo phì','Dễ suy dinh dưỡng, thấp còi','Dễ thiếu máu, thiếu sắt'],[['Ăn nhiều đồ ngọt, đồ rán, ít vận động',0],['Ăn quá ít, bỏ bữa trong thời gian dài',1],['Rất ít ăn thịt, cá, trứng, rau xanh đậm',2]].map(([text,bin])=>({text,bin})),'Ăn cân bằng và vận động đều giúp phòng cả ba.','Sắt có trong thịt, trứng và rau xanh đậm.',{match:true});
const safe=d=>answers({type:'multi',prompt:'Dấu hiệu nào của thực phẩm an toàn?',items:d.shuffle([pic('Còn hạn sử dụng','📅'),pic('Rau tươi, không dập nát','🥬'),pic('Nguồn gốc rõ ràng','🏷️'),pic('Hộp phồng, móp méo','🥫','Hộp phồng có thể do thức ăn bên trong đã hỏng.'),pic('Có mùi lạ','👃','Mùi lạ là dấu hiệu đồ ăn đã hỏng.')]),explain:'Thực phẩm an toàn được giữ vệ sinh, còn hạn và có nguồn gốc rõ ràng.',hint:'Nếu đi chợ cùng mẹ, em nhìn nhãn, ngửi và xem độ tươi.'},['Hộp phồng, móp méo','Có mùi lạ']);
// Picking the leaves before or after washing hands is fine. Washing the greens comes later.
const washed=['Rửa rau nhiều lần bằng nước sạch','Bày ra đĩa sạch','Đậy lại nếu chưa ăn ngay'];
const kitchen=d=>inOrder(d,'Rau sống lên bàn ăn thế nào cho an toàn?',['Rửa tay sạch','Chọn rau tươi, bỏ lá dập',...washed],'Tay sạch, rau sạch, đĩa sạch.','Rửa tay trước khi chạm vào đồ ăn.',
 {accept:[['Rửa tay sạch','Chọn rau tươi, bỏ lá dập'],['Chọn rau tươi, bỏ lá dập','Rửa tay sạch']].map(two=>[...two,...washed].join(' '))});
const water=[
 ['Giờ ra chơi, các bạn rủ ra ao sau trường tắm cho mát.','Từ chối và rủ bạn chơi trên sân',['Đi cùng cho vui','Chỉ đứng dưới nước ngang bụng','Đi nhưng không nói với ai'],'Chỉ tắm, bơi ở nơi an toàn, có người lớn và phương tiện cứu hộ.'],
 ['Một bạn đang chới với dưới nước. Em ở trên bờ.','Hô to gọi người lớn và ném phao hoặc vật nổi',['Nhảy xuống kéo bạn','Chạy về nhà, không nói gì','Đứng chờ xem sao'],'Trẻ em không tự nhảy xuống cứu. Gọi người lớn, ném phao, dây hoặc vật nổi.'],
 ['Em chuẩn bị lên đò cùng bà.','Mặc áo phao và ngồi yên',['Đứng ở mũi đò ngắm cảnh','Thò tay xuống vớt bèo','Chạy qua chạy lại'],'Đi thuyền, đò phải mặc áo phao và ngồi đúng chỗ.'],
 ['Trời mưa lớn, đường về nhà có đoạn suối nước chảy xiết.','Không lội qua, tìm người lớn giúp',['Lội thật nhanh','Nắm tay bạn cùng lội','Nhảy qua các hòn đá'],'Nước chảy xiết có thể cuốn cả người lớn.'],
 ['Nhà em có giếng và bể nước chưa đậy.','Nhắc người lớn làm nắp đậy, rào chắn',['Trèo lên xem nước sâu không','Thả đồ chơi xuống','Dắt em bé ra chơi gần đó'],'Giếng, bể, chum nước cần nắp đậy chắc chắn.']
];
const drown=d=>d.some(water,3).map(([line,right,wrong,why])=>choice(d,'Em nên làm gì?',right,wrong,why,'Nghĩ đến việc giữ an toàn cho mình trước.',{passage:line}));
const before=d=>inOrder(d,'Trước khi xuống bể bơi, em làm gì?',['Đi cùng người lớn đến nơi có cứu hộ','Khởi động kĩ','Tắm tráng qua','Xuống nước từ từ'],'Khởi động giúp tránh chuột rút.','Việc làm trên bờ xong rồi mới xuống nước.');
const chains=[
 [['Cỏ','🌿'],['Châu chấu','🦗'],['Ếch','🐸'],['Rắn','🐍']],
 [['Lúa','🌾'],['Chuột','🐀'],['Rắn','🐍'],['Đại bàng','🦅']],
 [['Rau cải','🥬'],['Sâu','🐛'],['Chim sâu','🐦'],['Cú mèo','🦉']],
 [['Tảo','🟢'],['Tôm nhỏ','🦐'],['Cá nhỏ','🐟'],['Chim bói cá','🐦']]
];
function web(d){
 const c=d.p(chains),names=c.map(x=>x[0]),low=s=>s.toLowerCase();
 const strip=(gone)=>`<div class="st-web">${c.map(([n,a],i)=>`<span class="${i===gone?'gone':''}"><i>${a}</i>${n}</span>`).join('<b>→</b>')}</div>`;
 return [inOrder(d,'Xếp thành một chuỗi thức ăn.',c.map(([text,art])=>({text,art})),`${names.join(' → ')}. Mũi tên chỉ từ thức ăn sang loài ăn nó.`,'Bắt đầu bằng sinh vật tự làm ra chất dinh dưỡng nhờ ánh sáng.'),
  choice(d,`Nếu ${low(names[0])} biến mất, điều gì xảy ra trước tiên?`,`${names[1]} thiếu thức ăn và ít đi`,[`${names[1]} sinh sôi nhiều hơn`,`${names[3]} có nhiều thức ăn hơn`,'Không có gì thay đổi'],`${names[1]} mất nguồn thức ăn, rồi các loài phía sau cũng bị ảnh hưởng.`,'Loài nào ăn trực tiếp loài vừa biến mất?',{art:strip(0)}),
  choice(d,`Nếu ${low(names[2])} bị bắt hết, loài nào có thể tăng nhanh?`,pic(names[1],c[1][1]),[pic(names[0],c[0][1]),pic(names[3],c[3][1])],`${names[2]} ăn ${low(names[1])}. Không còn ${low(names[2])}, ${low(names[1])} dễ tăng nhanh.`,'Tìm loài không còn bị ăn nữa.',{art:strip(2)}),
  choice(d,'Trong chuỗi thức ăn, sinh vật đứng đầu thường là gì?','Thực vật',['Động vật ăn thịt','Động vật ăn cỏ','Con người'],'Thực vật tự tạo chất dinh dưỡng nhờ ánh sáng, nước và khí các-bô-níc, nên là nguồn thức ăn đầu tiên.','Sinh vật nào không cần ăn sinh vật khác?')];
}
export const nature={id:'nature',title:'Vườn khoa học',kicker:'Nấm, bữa ăn, an toàn dưới nước và chuỗi thức ăn.',look:'khoa',foot:'Nấm ngoài tự nhiên: không hái, không nếm. Hãy luôn hỏi người lớn.',stages:[
 st('Nấm là gì?','Bài 19 · Đặc điểm chung của nấm','🍄',d=>[mushParts(),answers(live(d),['Sắt nung đỏ']),wild(d)]),
 st('Nấm giúp, nấm hại','Bài 20, 21 · Nấm và thực phẩm','🍞',d=>[useMush(d),keep(d),moldy(d),wild(d)]),
 st('Bữa trưa đủ chất','Bài 23, 24 · Dinh dưỡng, ăn cân bằng','🍱',d=>[nutrients(d),plate(d),roles(d)]),
 st('Ăn sạch, sống khoẻ','Bài 25, 26 · Bệnh dinh dưỡng, thực phẩm an toàn','🧼',d=>[illness(d),safe(d),kitchen(d)]),
 st('An toàn sông nước','Bài 27 · Phòng tránh đuối nước','🛟',d=>[...drown(d),before(d)]),
 st('Ai ăn ai?','Bài 29, 30 · Chuỗi thức ăn','🌿',d=>web(d))
 ]};
