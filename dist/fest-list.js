// Every festival game, in one place. Keep this list free of game imports so the
// village can read it before any game has been downloaded.
// troupe: [tên đoàn, dáng 3D, màu, số phút diễn]
// term 2 marks what a grade-four pupil studies after Tết.
export const subjectNames={math:'Toán',vi:'Tiếng Việt',en:'Tiếng Anh',khoa:'Khoa học',cong:'Công nghệ',sudia:'Sử và Địa'};
// These subjects fill the shared storehouse. Gold, energy and diplomacy stay
// with maths, Vietnamese and English.
export const supplyOf={khoa:'food',cong:'craft',sudia:'books'};
export const games=[
 {id:'river',name:'Hội đèn trăng',skill:'Tổng, thước đo, câu đố',subject:'math',max:4,troupe:['Đèn hoa sen','lantern',0xff64ac,11]},
 {id:'kites',name:'Hội diều bốn gió',skill:'Cộng, trừ độ dài dây',subject:'math',max:4,troupe:['Diều sáo','kite',0xe3463c,13]},
 {id:'tempo',name:'Nhạc trưởng hội làng',skill:'Phút và giây',subject:'math',max:4,troupe:['Dàn trống lớn','drum',0xb33e2c,16]},
 {id:'ruoc',name:'Rước rồng',skill:'Độ dài đường gấp khúc',subject:'math',max:4,troupe:['Rồng vàng','dragon',0xffb524,25]},
 {id:'lion',name:'Đêm múa lân',skill:'Nhịp lặp, phép nhân',subject:'math',term:2,max:4,troupe:['Lân đỏ','lion',0xe23c34,17]},
 {id:'lac',name:'Cánh Lạc gọi trăng',skill:'Ghép ba chặng thời gian',subject:'math',max:4,troupe:['Đàn chim Lạc','bird',0x53b7d9,14]},
 {id:'twin',name:'Đôi thuyền rước đèn',skill:'Chia việc cho kịp giờ',subject:'math',max:4,troupe:['Thuyền rồng','boat',0x2b9f93,19]},
 {id:'tre',name:'Cầu tre chở quà',skill:'Đọc thước, lấy hiệu',subject:'math',max:4,troupe:['Kiệu tre','litter',0x8aa845,12]},
 {id:'gach',name:'Sân gạch hoa',skill:'Diện tích',subject:'math',max:4,troupe:['Cờ gạch hoa','flags',0xd8703a,10]},
 {id:'shadow',name:'Đèn kéo quân',skill:'Chu vi',subject:'math',max:4,troupe:['Đèn kéo quân','lantern',0xffa71c,15]},
 {id:'street',name:'Phố đèn của Mây',skill:'Bó chục, phép chia',subject:'math',term:2,max:4,troupe:['Đèn phố cổ','lantern',0xf2603d,9]},
 {id:'cloud',name:'Chợ Mây',skill:'Cân nặng, trừ bì',subject:'math',max:4,troupe:['Kiệu quả vùng cao','litter',0x9a63c4,18]},
 {id:'pilot',name:'Hoa tiêu nhí',skill:'Đo góc',subject:'math',max:8,troupe:['Thuyền buồm nâu','boat',0xa95f34,21]},
 {id:'parade',name:'Đoàn rước trên sông',skill:'Tổng và hiệu',subject:'math',max:8,troupe:['Thuyền sen','boat',0xe86f9d,23]},
 {id:'pond',name:'Đầm đom đóm',skill:'Trung bình cộng',subject:'math',term:2,max:4,troupe:['Đèn đom đóm','lantern',0x9fd84b,8]},
 {id:'paddy',name:'Ruộng cò bay',skill:'Chu vi và diện tích',subject:'math',max:4,troupe:['Đàn cò trắng','bird',0xf4f1e2,12]},
 {id:'light',name:'Đèn biển',skill:'Đọc thước đo góc',subject:'math',max:8,troupe:['Đèn hải đăng','lantern',0x44b9e8,14]},
 {id:'rescue',name:'Cứu hộ trên biển',skill:'Xác định vị trí bằng góc',subject:'math',max:8,troupe:['Cá voi giấy','fish',0x3e86c6,20]},
 {id:'chart',name:'Hải đồ con nước',skill:'So sánh, cộng trừ',subject:'math',max:4,troupe:['Thuyền thúng','boat',0xc99a4a,13]},
 {id:'sluice',name:'Cống nước Bến Tre',skill:'Tính ngược từng bước',subject:'math',max:8,troupe:['Cá trê vàng','fish',0xe3a52b,16]},
 {id:'flume',name:'Máng tre bản Mây',skill:'Hiệu và đường đi ngắn',subject:'math',max:8,troupe:['Cờ lúa chín','flags',0x79b84a,11]},
 {id:'courier',name:'Xe hàng mùa gặt',skill:'Số chẵn, số lẻ',subject:'math',max:8,troupe:['Trâu kéo xe lúa','buffalo',0xe9c35a,22]},
 {id:'loom',name:'Xưởng dệt cờ',skill:'Phân số',subject:'math',term:2,max:8,troupe:['Cờ thổ cẩm','flags',0x8c3fa8,13]},
 {id:'rail',name:'Tàu tre chở thư',skill:'Cộng và nhân hai bước',subject:'math',term:2,max:8,troupe:['Trống ga tre','drum',0x3f8d6b,18]},
 {id:'post',name:'Bưu trạm Cánh Én',skill:'Viết lời chỉ đường',subject:'vi',max:4,troupe:['Đàn chim én','bird',0x3c67b2,10]},
 {id:'puppet',name:'Phường rối nước',skill:'Đọc hiểu, nguyên nhân',subject:'vi',term:2,max:8,troupe:['Rồng nước','dragon',0x2fae8c,24]},
 {id:'prints',name:'Bưu ảnh Chợ Mây',skill:'Các phần của câu',subject:'vi',term:2,max:8,troupe:['Kiệu tranh Tết','litter',0xe0564a,17]},
 {id:'mural',name:'Tranh làng biết kể',skill:'Chủ ngữ, vị ngữ',subject:'vi',term:2,max:4,troupe:['Lân ngũ sắc','lion',0x7d4fc9,19]},
 {id:'ferry',name:'Đò hẹn ngày hội',skill:'Trạng ngữ',subject:'vi',term:2,max:4,troupe:['Đò hoa đăng','boat',0xffb347,15]},
 {id:'rescueFair',name:'Đội cứu hội',skill:'Nguyên nhân, mục đích',subject:'vi',term:2,max:4,troupe:['Trống cơm','drum',0xe58a2f,9]},
 {id:'market',name:'Chợ nổi',skill:'Hiểu lời nhờ tiếng Anh',subject:'en',max:8,troupe:['Kiệu trái cây','litter',0xf08a3c,20]},
 {id:'movers',name:'Trạm Movers 15 khiên',skill:'Nghe, đọc, viết, nói',subject:'en',term:2,max:15,troupe:['Lân tím Movers','lion',0x7a5ad6,21]},
 {id:'flyers',name:'Cầu sang Flyers',skill:'Mẫu câu và từ mới',subject:'en',term:2,max:7,troupe:['Chim giấy Flyers','bird',0x2aa7c0,12]},
 {id:'bakery',name:'Bếp bánh phân số',skill:'Quy đồng, cộng, trừ, chia',subject:'math',term:2,max:7,troupe:['Kiệu bánh hội','litter',0xf0b13a,16]},
 {id:'stall',name:'Kho hàng mùa hội',skill:'Nhân, chia, tính nhanh',subject:'math',term:2,max:7,troupe:['Trâu chở hàng','buffalo',0xb98a5a,19]},
 {id:'census',name:'Trạm thống kê làng',skill:'Biểu đồ, số lần xuất hiện',subject:'math',term:2,max:4,troupe:['Cờ biểu đồ','flags',0x3f9bc4,11]},
 {id:'train',name:'Đoàn tàu câu',skill:'Câu, trạng ngữ, dấu câu',subject:'vi',term:2,max:8,troupe:['Rồng toa tàu','dragon',0x3aa77a,22]},
 {id:'nature',name:'Vườn khoa học',skill:'Nấm, dinh dưỡng, chuỗi thức ăn',subject:'khoa',term:2,max:6,troupe:['Đèn cây nấm','lantern',0xd9663f,13]},
 {id:'craft',name:'Xưởng khéo tay',skill:'Lắp ghép, đồ chơi dân gian',subject:'cong',term:2,max:6,troupe:['Đàn chuồn chuồn tre','kite',0xffd45a,14]},
 {id:'journey',name:'Hành trình ba vùng',skill:'Miền Trung, Tây Nguyên, Nam Bộ',subject:'sudia',term:2,max:8,troupe:['Dàn cồng chiêng','drum',0xc98b2e,18]}
];
// Six neighbours are always ready, so the first evening needs no earlier wins.
export const locals=[
 {id:'mam',troupe:['Trống của Mầm','drum',0xd85236,12]},
 {id:'trau',troupe:['Trâu Trắng','buffalo',0xf6f0e4,15]},
 {id:'sao',troupe:['Đèn ông sao','lantern',0xff4052,8]},
 {id:'qua',troupe:['Kiệu hoa quả','litter',0xd6473c,18]},
 {id:'co',troupe:['Cờ ngũ sắc','flags',0x31a9bc,9]},
 {id:'chep',troupe:['Cá chép đỏ','fish',0xf2602e,14]}
];
// Village guests who join the march once the child has earned them.
export const guests=[
 {id:'basung',troupe:['Ba sừng rước đèn','dino',0x4fa58c,20]},
 {id:'gom',troupe:['Kiệu gốm men xanh','litter',0x2f6fa8,17]},
 {id:'lua',troupe:['Đoàn cờ lụa','flags',0xd8406a,11]},
 {id:'tranh',troupe:['Lân giấy điệp','lion',0xe9a13c,16]},
 {id:'non',troupe:['Đoàn đèn nón lá','lantern',0xf3dfa0,10]}
];
// Eight games welcome a new child. The rest arrive two at a time with stars,
// and a game that already has a star never goes away again.
export const featured=['bakery','puppet','movers','lion','nature','train','market','ruoc'];
const later=['craft','journey','stall','flyers','cloud','mural','census','ferry','loom','lac','street','rescueFair','pond','prints','rail','post','kites','river','shadow','tre','twin','tempo','gach','parade','paddy','chart','courier','flume','pilot','light','sluice','rescue'];
export function openGames(stars,all=false,size=8){
 const total=Object.values(stars).reduce((a,b)=>a+b,0),n=all?later.length:2*Math.floor(total/3);
 const ids=new Set([...featured.slice(0,all?8:size),...later.slice(0,size<8&&!all?0:n),...Object.keys(stars)]);
 return games.filter(g=>ids.has(g.id));
}
export const comingGames=stars=>{const open=new Set(openGames(stars).map(g=>g.id));return later.filter(id=>!open.has(id)).map(id=>gameById[id]);};
export const gameById=Object.fromEntries(games.map(g=>[g.id,g]));
const troupes=new Map([...locals,...guests,...games].map(({id,troupe:[name,kind,colour,minutes]})=>[id,{id,name,kind,colour,minutes}]));
export const troupe=id=>troupes.get(id);
export const maxStars=games.reduce((n,g)=>n+g.max,0);

function hash(text){
 let h=2166136261;
 for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);
 h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;
 return h>>>0;
}
export const dayKey=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
// One pick per subject. The choice stays put for the whole day and prefers
// something the child has not finished.
export function todayPicks(stars,day=dayKey(),open=games){
 // Three core subjects every day, and the other three take turns.
 const names=Object.keys(subjectNames),rest=names.slice(3).filter(k=>open.some(g=>g.subject===k)),turn=rest[hash(day)%rest.length];
 return [...names.slice(0,3).filter(k=>open.some(g=>g.subject===k)),turn].filter(Boolean).map(subject=>{
  const all=open.filter(g=>g.subject===subject);
  return all.map(g=>({g,done:(stars[g.id]||0)>=g.max,rank:hash(day+g.id)}))
   .sort((a,b)=>a.done-b.done||(b.g.term||1)-(a.g.term||1)||a.rank-b.rank)[0].g;
 });
}
