// Học kì 2, Tiếng Việt 4 Kết nối tri thức tập 2. Sentences are our own.
const made=(prompt,answer,wrong,explain,hint,passage='')=>({prompt,answer,wrong,explain,hint,passage});
const cap=s=>s[0].toUpperCase()+s.slice(1);
export const cores=[
 ['đàn cò trắng','sải cánh trên đồng lúa'],['bà em','gói bánh chưng'],['những khóm trúc','rì rào trong gió'],['chú thợ mộc','bào nhẵn tấm gỗ'],['con đường làng','sạch bong'],
 ['các bạn nhỏ','thả diều trên đê'],['hương lúa chín','lan khắp cánh đồng'],['bác lái đò','chở khách qua sông'],['dòng sông','lấp lánh ánh nắng'],['chị Mây','treo đèn trước hiên'],
 ['mẹ em','là y tá ở trạm xá'],['cây phượng già','toả bóng mát rượi']
];
export const when=['Sáng sớm','Chiều hôm qua','Mùa thu','Khi mặt trời lên','Tối nay'];
export const where=['Trên triền đê','Bên bờ suối','Ở đầu làng','Dưới gốc đa','Ngoài sân đình'];
export const why=['Vì mưa to','Nhờ chăm chỉ','Do đường trơn','Bởi trời trở rét','Tại gió mạnh'];
export const goal=['Để kịp phiên chợ','Nhằm giữ sạch dòng suối','Để chuẩn bị hội làng','Vì sức khoẻ của mọi người','Để cây mau lớn'];
export const means=['Bằng chiếc xe đạp cũ','Với đôi bàn tay khéo léo','Bằng những sợi tre mỏng','Với giọng hát ấm áp','Bằng chiếc thuyền thúng'];
// Whole sentences, so the adverbial always makes sense with the rest.
export const full=[
 ['time','Sáng sớm','bà em','nhóm bếp thổi xôi'],['time','Chiều hôm qua','chú thợ mộc','bào nhẵn tấm gỗ'],['time','Tối nay','cả làng','đi xem múa rối nước'],['time','Khi mặt trời lên','đàn cò trắng','bay ra đồng'],['time','Mùa thu','hương lúa chín','lan khắp cánh đồng'],
 ['place','Trên triền đê','các bạn nhỏ','thả diều'],['place','Bên bờ suối','những khóm trúc','rì rào trong gió'],['place','Ở đầu làng','cây phượng già','toả bóng mát rượi'],['place','Dưới gốc đa','ông nội','kể chuyện ngày xưa'],['place','Ngoài sân đình','đội múa lân','tập những bước cuối cùng'],
 ['reason','Vì mưa to','con đường làng','ngập nước'],['reason','Nhờ chăm chỉ','bạn Vừng','học tiến bộ hẳn'],['reason','Do đường trơn','chiếc xe chở lúa','đi rất chậm'],['reason','Bởi trời trở rét','mẹ em','lấy thêm chăn ấm'],['reason','Tại gió mạnh','cánh diều','bị đứt dây'],
 ['goal','Để kịp phiên chợ','chị Mây','dậy từ lúc gà gáy'],['goal','Nhằm giữ sạch dòng suối','cả bản','cùng nhau nhặt rác'],['goal','Để chuẩn bị hội làng','các bạn','treo đèn khắp sân'],['goal','Vì sức khoẻ của mọi người','trạm xá','mở buổi khám bệnh'],['goal','Để cây mau lớn','bạn Mầm','tưới nước mỗi ngày'],
 ['means','Bằng chiếc xe đạp cũ','bác Tư','chở rau ra chợ'],['means','Với đôi bàn tay khéo léo','chị Mây','đan xong chiếc giỏ'],['means','Bằng những sợi tre mỏng','ông nội','vót khung diều'],['means','Với giọng hát ấm áp','cô giáo','ru cả lớp ngủ trưa'],['means','Bằng chiếc thuyền thúng','chú Ba','đưa em ra xem cá']
];
export const orgs=[
 ['Trường Tiểu học Hoà Bình','Trường tiểu học hoà bình','Trường Tiểu Học Hoà Bình','trường Tiểu học Hoà bình'],
 ['Bệnh viện Nhi đồng Thành phố','Bệnh Viện nhi Đồng thành phố','bệnh viện Nhi đồng Thành phố','Bệnh viện nhi đồng thành phố'],
 ['Uỷ ban nhân dân xã Tân Lập','Uỷ Ban Nhân Dân Xã Tân Lập','uỷ ban nhân dân xã tân lập','Uỷ ban Nhân dân xã tân lập'],
 ['Nhà xuất bản Kim Đồng','Nhà Xuất Bản Kim đồng','nhà xuất bản Kim Đồng','Nhà xuất bản kim đồng'],
 ['Bảo tàng Lịch sử Quốc gia','Bảo Tàng lịch sử quốc gia','bảo tàng Lịch sử Quốc gia','Bảo tàng lịch sử Quốc Gia'],
 ['Thư viện Quốc gia Việt Nam','Thư Viện quốc gia Việt Nam','thư viện Quốc gia Việt Nam','Thư viện quốc gia việt nam']
];
export const words=[
 ['Mặt trời … sau dãy núi, nhuộm đỏ cả dòng sông.','từ từ lặn',['rơi bịch','chạy biến','đứng im'],'“từ từ lặn” tả đúng chuyển động chậm của mặt trời lúc chiều.'],
 ['Tiếng suối chảy … nghe rất êm tai.','róc rách',['ầm ĩ','lộp độp','ken két'],'“róc rách” gợi tiếng nước chảy nhẹ qua khe đá.'],
 ['Hàng cau trước ngõ … vươn lên trời xanh.','thẳng tắp',['ngoằn ngoèo','tròn xoe','lùn tịt'],'Thân cau thẳng và cao nên hợp với “thẳng tắp”.'],
 ['Cả lớp … khi nghe tin đội bóng thắng trận.','reo hò',['thì thầm','thở dài','gật gù'],'Tin vui của cả lớp hợp với “reo hò”.'],
 ['Bà … vuốt mái tóc của em bé đang ngủ.','nhẹ nhàng',['mạnh mẽ','vội vàng','ồn ào'],'Em bé đang ngủ nên bà làm “nhẹ nhàng”.'],
 ['Những giọt sương … trên lá sen.','long lanh',['xù xì','khô cong','đen sì'],'Giọt sương trong và sáng nên “long lanh”.'],
 ['Người chiến sĩ … đứng gác giữa đêm mưa.','kiên cường',['lười biếng','ngơ ngác','hờn dỗi'],'“kiên cường” nói về sự bền bỉ, không lùi bước.'],
 ['Cánh đồng lúa chín … một màu vàng.','trải rộng',['co ro','chót vót','lom khom'],'Cánh đồng rộng và phẳng nên hợp với “trải rộng”.']
];
export const marks=[
 ['Bố hỏi … Con đã tưới cây chưa?',':',[',','.','!'],'Dấu hai chấm báo hiệu lời nói đứng sau.'],
 ['Vườn nhà em có cam … bưởi và ổi.',',',[':','?','…'],'Dấu phẩy ngăn cách các sự vật cùng loại.'],
 ['Chao ôi … Hoa đẹp quá!','!',['?',':',','],'“Chao ôi” bộc lộ cảm xúc nên dùng dấu chấm than.'],
 ['Bạn có muốn đi thả diều không …','?',['.','!',':'],'Đây là câu hỏi nên kết thúc bằng dấu chấm hỏi.'],
 ['Chiều nay, cả nhà em đi thăm bà ngoại …','.',['?',',',':'],'Câu kể đã đủ ý, kết thúc bằng dấu chấm.'],
 ['Sáng nay … các bạn trồng cây ở sân trường.',',',['.','?',':'],'Dấu phẩy ngăn trạng ngữ với phần chính của câu.']
];
const kinds={time:[when,'thời gian','Khi nào?'],place:[where,'nơi chốn','Ở đâu?'],reason:[why,'nguyên nhân','Vì sao?'],goal:[goal,'mục đích','Để làm gì?'],means:[means,'phương tiện','Bằng gì? Với cái gì?']};
export {kinds};
export const hk2Vi={
 'vi-sentence':['Câu',1,0,({p,hard})=>{
  const [s,v]=p(cores),other=p(cores.filter(c=>c[0]!==s)),t=p(when);
  const right=cap(s)+' '+v+'.';
  return made('Dòng nào đã thành câu?',right,[cap(s)+'.',cap(v)+' và.',`${t}, ${other[0]}.`],`“${right}” nói rõ ai hoặc cái gì, và làm gì hoặc thế nào. Chữ đầu viết hoa, cuối câu có dấu chấm.`,'Một câu phải diễn đạt trọn một ý.',hard?`Bạn Mực chép bốn dòng vào sổ. Chỉ một dòng người đọc hiểu trọn ý.`:'');
 }],
 'vi-main-parts':['Hai thành phần chính của câu',9,1,({p,hard})=>{
  const [,a,x,y]=p(full),[s,v]=hard?[x,y]:p(cores),t=hard?a+', ':'',line=t?t+s+' '+v+'.':cap(s)+' '+v+'.',S=t?s:cap(s);
  return made('Cách tách chủ ngữ và vị ngữ nào đúng?',`${S} | ${v}`,[`${S.split(' ')[0]} | ${[...S.split(' ').slice(1),v].join(' ')}`,`${S} ${v.split(' ')[0]} | ${v.split(' ').slice(1).join(' ')}`,`${v} | ${S}`],`“${S}” trả lời câu hỏi Ai? hoặc Cái gì?. “${v}” cho biết làm gì, thế nào hoặc là gì.`,'Hỏi “Ai? Cái gì?” để tìm chủ ngữ trước.',line);
 }],
 'vi-adverbial':['Nhận biết trạng ngữ',11,1,({p})=>{
  const [key,a,s,v]=p(full),[,name,ask]=kinds[key];
  return made('Phần nào là trạng ngữ của câu?',a,[cap(s),v,`${s} ${v}`],`“${a}” bổ sung ý về ${name}, trả lời câu hỏi ${ask}`,'Trạng ngữ thường đứng đầu câu và ngăn với phần chính bằng dấu phẩy.',`${a}, ${s} ${v}.`);
 }],
 'vi-means':['Trạng ngữ chỉ phương tiện',17,1,({p,hard})=>{
  const [,a,s,v]=p(full.filter(f=>f[0]==='means'));
  if(hard)return made('Câu hỏi nào dùng để tìm trạng ngữ trong câu này?','Bằng gì? Với cái gì?',['Khi nào?','Ở đâu?','Vì sao?'],`“${a}” cho biết phương tiện, cách thức nên trả lời câu hỏi Bằng gì? Với cái gì?`,'Chú ý từ đứng đầu trạng ngữ: bằng, với.',`${a}, ${s} ${v}.`);
  return made('Trạng ngữ nào chỉ phương tiện?',a,[p(when),p(where),p(why)],`“${a}” trả lời câu hỏi Bằng gì? Với cái gì?`,'Tìm trạng ngữ mở đầu bằng “bằng” hoặc “với”.');
 }],
 'vi-org-name':['Viết tên cơ quan, tổ chức',23,1,({p,hard})=>{
  const [good,...bad]=p(orgs);
  return made('Tên cơ quan, tổ chức nào viết đúng?',good,bad,`Viết hoa chữ cái đầu của từng bộ phận tạo thành tên: “${good}”. Tên riêng địa lí, tên người vẫn viết hoa như thường.`,'Tách tên thành từng bộ phận, viết hoa chữ đầu mỗi bộ phận.',hard?'Mực đang viết phong bì thư gửi đến một cơ quan.':'');
 }],
 'vi-word-choice':['Lựa chọn từ ngữ',25,1,({p,hard})=>{
  const [line,good,bad,why]=p(words);
  return made('Từ ngữ nào hợp nhất để điền vào chỗ trống?',good,bad,why,'Hình dung cảnh trong câu rồi thử đọc từng từ.',line);
 }],
 'vi-punctuation':['Luyện tập về dấu câu',29,1,({p})=>{
  const [line,good,bad,why]=p(marks);
  return made('Dấu câu nào điền vào chỗ có dấu …?',good,bad.map(m=>m==='…'?';':m),why,'Đọc to cả câu xem là câu kể, câu hỏi, câu cảm hay đang liệt kê.',line);
 }]
};
