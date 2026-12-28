// Học kì 2, Toán 4 Kết nối tri thức tập 2. All numbers and stories are our own.
// Common denominators follow the book: one denominator divides the other.
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
export const gcd=(a,b)=>b?gcd(b,a%b):a;
export const reduce=(a,b)=>{const g=gcd(a,b);return [a/g,b/g];};
const show=(a,b)=>a+'/'+b;
const value=f=>{const [a,b]=String(f).split('/').map(Number);return b?a/b:a;};
function made(prompt,answer,errors,explain,hint,extra={}){
 const right=String(answer),wrong=[...new Set(errors.map(String))].filter(v=>v!==right&&!/-|NaN|\/0$/.test(v)).slice(0,3);
 return {prompt,answer:right,wrong,explain,hint,...extra};
}
function number(prompt,answer,errors,explain,hint,extra){
 const near=[answer+1,answer-1,answer+10,answer+2,answer+3].filter(v=>v>=0);
 const list=[...new Set([...errors,...near])].filter(v=>v!==answer&&Number.isSafeInteger(v)&&v>=0);
 return made(prompt,fmt(answer),list.map(fmt),explain,hint,extra);
}
// Wrong fractions must differ in value too, or two choices would both be right.
function fraction(prompt,a,b,errors,explain,hint,extra){
 const spare=[[a+1,b],[a,b+1],[a+2,b],[a+3,b],[a,b+2]],kept=[];
 for(const [x,y] of [...errors,...spare])
  if(x>0&&y>0&&x*b!==a*y&&!kept.some(([u,v])=>u*y===x*v)&&kept.push([x,y])===3)break;
 return made(prompt,show(a,b),kept.map(f=>show(...f)),explain,hint,extra);
}
const things=['viên gạch','cây giống','chiếc đèn','cuốn sách','quả cam','hộp sữa'];
const whos=['Mầm','Vừng','Mây','Mực','Lan','Minh'];
export const hk2Math={
 'm-properties':['Giao hoán, kết hợp của phép nhân',40,1,({n,p,hard})=>{
  const [a,b]=p([[25,4],[5,2],[50,2],[125,8],[20,5]]),c=n(3,hard?98:19);
  if(hard)return number(`Tính nhanh ${a} × ${c} × ${b}.`,a*b*c,[a*c+b,a*b+c,a*c],`${a} × ${c} × ${b} = (${a} × ${b}) × ${c} = ${fmt(a*b)} × ${c} = ${fmt(a*b*c)}.`,`Đổi chỗ để nhân ${a} với ${b} trước.`);
  return made(`Cách nào tính ${a} × ${c} × ${b} nhanh nhất mà vẫn đúng?`,`(${a} × ${b}) × ${c}`,[`(${a} + ${b}) × ${c}`,`${a} × ${b} + ${c}`,`(${a} × ${c}) + ${b}`],`Đổi chỗ các thừa số thì tích không đổi. ${a} × ${b} = ${fmt(a*b)} là số tròn, nhân tiếp rất nhanh.`,'Tìm hai thừa số có tích tròn chục hoặc tròn trăm.');
 }],
 'm-powers':['Nhân, chia với 10, 100, 1 000',41,0,({n,p,hard})=>{
  const k=p([10,100,1000]),a=n(12,980);
  if(hard){const boxes=n(12,95),each=p([10,100]),used=n(2,9)*each;
   return number(`Kho có ${boxes} thùng, mỗi thùng ${each} ${p(things)}. Đã dùng ${fmt(used)}. Kho còn bao nhiêu?`,boxes*each-used,[boxes*each,boxes*each+used,(boxes-1)*each],`${boxes} × ${each} = ${fmt(boxes*each)}. Còn ${fmt(boxes*each)} − ${fmt(used)} = ${fmt(boxes*each-used)}.`,`Nhân với ${each} thì viết thêm ${each===10?'một':'hai'} chữ số 0 vào bên phải.`);}
  const zero={10:'một',100:'hai',1000:'ba'}[k];
  return n(0,1)?number(`${fmt(a)} × ${fmt(k)} bằng bao nhiêu?`,a*k,[a*k*10,a*k/10,a*k+k],`Viết thêm ${zero} chữ số 0 vào bên phải ${a}, được ${fmt(a*k)}.`,`${fmt(k)} có ${zero} chữ số 0.`):
   number(`${fmt(a*k)} : ${fmt(k)} bằng bao nhiêu?`,a,[a*10,a*100,a+k],`Bỏ bớt ${zero} chữ số 0 ở bên phải, được ${a}.`,`${fmt(k)} có ${zero} chữ số 0.`);
 }],
 'm-distribute':['Phân phối của phép nhân với phép cộng',42,1,({n,p,hard})=>{
  if(hard){const a=n(12,48),b=100-n(11,60),c=100-b;
   return number(`Tính nhanh ${a} × ${b} + ${a} × ${c}.`,a*100,[a*b+c,a*b,a*b*2],`${a} × ${b} + ${a} × ${c} = ${a} × (${b} + ${c}) = ${a} × 100 = ${fmt(a*100)}.`,`Cả hai tích đều có thừa số ${a}.`);}
  const a=n(3,9),b=p([10,20,30,100]),c=n(1,9);
  return made(`${a} × ${b+c} bằng biểu thức nào?`,`${a} × ${b} + ${a} × ${c}`,[`${a} × ${b} + ${c}`,`${a} + ${b} + ${c}`,`${a} × ${b} × ${c}`],`${b+c} = ${b} + ${c}. Nhân ${a} với từng số hạng rồi cộng: ${a*b} + ${a*c} = ${a*(b+c)}.`,`Tách ${b+c} thành ${b} + ${c}. Số nào cũng phải được nhân với ${a}.`);
 }],
 'm-two-digit':['Nhân với số có hai chữ số',43,1,({n,p,hard})=>{
  const a=n(21,hard?89:48),b=n(12,hard?58:29),t=Math.floor(b/10)*10,u=b%10,g=p(things);
  if(hard){const c=n(11,60);
   return number(`Có ${b} giỏ, mỗi giỏ ${a} ${g}. Người ta thêm ${c} ${g} để ngoài. Có tất cả bao nhiêu ${g}?`,a*b+c,[a*b,a*(b+1),a*t+a*u-c],`${a} × ${b} = ${a*t} + ${a*u} = ${fmt(a*b)}. Thêm ${c} được ${fmt(a*b+c)}.`,`Tính ${a} × ${t} và ${a} × ${u} trước.`);}
  return number(`${a} × ${b} bằng bao nhiêu?`,a*b,[a*(t/10)+a*u,a*t+u,a*b+a],`${a} × ${t} = ${a*t}, ${a} × ${u} = ${a*u}. Cộng lại được ${fmt(a*b)}.`,`Tách ${b} = ${t} + ${u}. Nhớ ${t} là ${t/10} chục.`);
 }],
 'm-divide-two':['Chia cho số có hai chữ số',44,1,({n,p,hard})=>{
  const b=n(12,36),q=n(hard?21:4,hard?64:32),r=hard?n(1,b-1):0,g=p(things);
  if(hard)return number(`Xếp ${fmt(b*q+r)} ${g} vào các thùng, mỗi thùng ${b} ${g}. Cần ít nhất bao nhiêu thùng để xếp hết?`,q+1,[q,q-1,r],`${fmt(b*q+r)} : ${b} = ${q} dư ${r}. Còn ${r} ${g} nên cần thêm một thùng, tất cả ${q+1} thùng.`,'Số dư cũng cần chỗ để xếp.');
  return number(`${fmt(b*q)} : ${b} bằng bao nhiêu?`,q,[q+1,q*10,q-1],`${b} × ${q} = ${fmt(b*q)} nên ${fmt(b*q)} : ${b} = ${q}.`,`Ước lượng: ${b} gần ${Math.round(b/10)*10}. Thử nhân lại để kiểm tra.`);
 }],
 'm-estimate':['Ước lượng trong tính toán',45,1,({n,p,hard})=>{
  const near=()=>{const t=n(2,9)*10,d=n(1,3)*(n(0,1)?1:-1);return [t+d,t];},[a,x]=near(),[b,y]=near();
  if(hard){const k=n(3,9),price=n(2,9)*1000-n(1,2)*100,round=Math.round(price/1000)*1000;
   return number(`Mỗi quyển vở giá ${fmt(price)} đồng. Làm tròn giá đến hàng nghìn, em ước lượng ${k} quyển hết khoảng bao nhiêu đồng?`,round*k,[round*(k+1),round+k*1000,(round-1000)*k],`${fmt(price)} làm tròn thành ${fmt(round)}. ${fmt(round)} × ${k} = ${fmt(round*k)} đồng.`,'Làm tròn giá trước rồi mới nhân.');}
  return number(`Làm tròn mỗi thừa số đến hàng chục. ${a} × ${b} vào khoảng bao nhiêu?`,x*y,[x*(y+10),(x+10)*y,x*y/10],`${a} gần ${x}, ${b} gần ${y}. ${x} × ${y} = ${fmt(x*y)}.`,'Xem chữ số hàng đơn vị để làm tròn từng số.');
 }],
 'm-unit-rate':['Rút về đơn vị',47,1,({n,p,hard})=>{
  const a=n(3,9),each=n(4,hard?35:15),b=n(2,12)===a?a+1:n(2,12),g=p(things),c=b===a?a+2:b;
  if(hard){return number(`${a} xe chở được ${fmt(a*each)} ${g}. Mỗi xe chở như nhau. Muốn chở ${fmt(c*each)} ${g} thì cần bao nhiêu xe?`,c,[each,c+a,c*a],`Một xe chở ${fmt(a*each)} : ${a} = ${each}. Cần ${fmt(c*each)} : ${each} = ${c} xe.`,'Tìm xem một xe chở được bao nhiêu trước.');}
  return number(`${a} hộp như nhau có ${a*each} ${g}. Hỏi ${c} hộp như thế có bao nhiêu ${g}?`,c*each,[a*each+c,a*each*c,(c+1)*each],`Một hộp có ${a*each} : ${a} = ${each}. ${c} hộp có ${each} × ${c} = ${c*each} ${g}.`,'Tìm số đồ vật trong một hộp trước.');
 }],
 'm-chart':['Biểu đồ cột',50,1,({n,p,hard})=>{
  const names=['Tổ Một','Tổ Hai','Tổ Ba','Tổ Bốn'],base=n(3,9),steps=[0,n(1,3),n(4,6),n(7,9)],order=p([[2,0,3,1],[1,3,0,2],[3,1,2,0],[0,2,1,3]]),v=order.map(i=>(base+steps[i])*(hard?5:1)),g=p(['cây','quyển sách','chiếc diều']);
  const data='Biểu đồ cột cho biết số '+g+': '+names.map((x,i)=>x+' '+v[i]).join(', ')+'.',max=Math.max(...v),min=Math.min(...v);
  if(hard){const sum=v.reduce((a,b)=>a+b);return number(`${data} Cả bốn tổ có tất cả bao nhiêu ${g}?`,sum,[sum-min,sum+5,max-min],`${v.join(' + ')} = ${sum}.`,'Đọc độ cao từng cột rồi cộng lại.');}
  const top=names[v.indexOf(max)];
  return made(`${data} Cột nào cao nhất?`,top,names.filter(x=>x!==top),`${top} có ${max} ${g}, nhiều nhất nên cột cao nhất.`,'Cột càng cao thì số càng lớn.');
 }],
 'm-event':['Số lần xuất hiện của sự kiện',51,1,({n,p,hard})=>{
  const total=n(15,30),a=n(3,9),b=n(2,8),c=total-a-b;
  const [x,y,z]=p([['bóng đỏ','bóng xanh','bóng vàng'],['thẻ sao','thẻ trăng','thẻ mặt trời'],['kẹo dừa','kẹo gừng','kẹo lạc']]);
  if(hard)return number(`Lấy một món rồi trả lại, làm ${total} lần. Có ${a} lần được ${x}, ${b} lần được ${y}, còn lại được ${z}. Sự kiện “lấy được ${z}” xảy ra bao nhiêu lần?`,c,[a+b,total-a,total-b],`${total} − ${a} − ${b} = ${c} lần.`,'Tổng số lần của các sự kiện bằng số lần thử.');
  return made(`Trong túi chỉ có ${x} và ${y}. Lấy ra một món mà không nhìn. Điều nào có thể xảy ra?`,`Lấy được ${x} hoặc ${y}`,[`Chắc chắn lấy được ${x}`,`Lấy được ${z}`,'Không lấy được món nào'],`Trong túi có cả hai loại nên có thể lấy được ${x}, cũng có thể lấy được ${y}. Không có ${z}.`,'Kể ra những món thật sự có trong túi.');
 }],
 'm-fraction-division':['Phân số và phép chia',54,1,({n,p,hard})=>{
  const b=n(3,9),a=n(1,b-1),who=n(0,1);
  if(hard){const c=n(b+1,3*b-1)%b?b+n(1,b-1):b+1;
   return fraction(`Chia đều ${c} chiếc bánh cho ${b} bạn. Mỗi bạn được bao nhiêu phần của chiếc bánh?`,c,b,[[b,c],[c-b,b],[1,b]],`${c} : ${b} = ${c}/${b}. Tử số lớn hơn mẫu số nên mỗi bạn được hơn một chiếc.`,'Số bánh là tử số, số bạn là mẫu số.');}
  return fraction(who?`Viết thương của phép chia ${a} : ${b} dưới dạng phân số.`:`Chia đều ${a} chiếc bánh cho ${b} bạn. Mỗi bạn được bao nhiêu phần chiếc bánh?`,a,b,[[b,a],[a,a+b],[1,a*b]],`${a} : ${b} = ${a}/${b}. Số bị chia là tử số, số chia là mẫu số.`,'Số bị chia viết ở trên dấu gạch.');
 }],
 'm-fraction-equal':['Tính chất cơ bản của phân số',55,1,({n,hard})=>{
  const b=n(3,9),a=n(1,b-1),k=n(2,hard?9:5);
  if(hard)return number(`Điền số còn thiếu: ${a}/${b} = …/${b*k}.`,a*k,[a+k,b*k-b+a,a],`Mẫu số ${b} × ${k} = ${b*k} nên tử số cũng nhân với ${k}: ${a} × ${k} = ${a*k}.`,`${b} nhân với mấy thì được ${b*k}?`);
  return fraction(`Phân số nào bằng ${a}/${b}?`,a*k,b*k,[[a+k,b+k],[a*k,b],[a,b*k]],`Nhân cả tử số và mẫu số với ${k}: ${a}/${b} = ${a*k}/${b*k}.`,'Tử số và mẫu số phải cùng nhân với một số.');
 }],
 'm-fraction-simplify':['Rút gọn phân số',56,1,({n,p,hard})=>{
  const [a,b]=p([[1,2],[1,3],[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[5,8],[4,9]]),k=n(2,hard?12:6);
  return fraction(hard?`Lớp có ${b*k} bạn, trong đó ${a*k} bạn biết bơi. Phân số tối giản nào chỉ phần các bạn biết bơi?`:`Rút gọn ${a*k}/${b*k} thành phân số tối giản.`,a,b,[[a+1,b+1],[b,a],[a,b+1]],`Chia cả tử số và mẫu số cho ${k}: ${a*k}/${b*k} = ${a}/${b}.`,'Tìm số lớn nhất mà cả tử số và mẫu số cùng chia hết.');
 }],
 'm-fraction-common':['Quy đồng mẫu số',57,1,({n,p,hard})=>{
  const b=n(2,6),k=n(2,hard?6:4),a=n(1,b-1),d=b*k,c=n(1,d-1);
  return made(`Quy đồng mẫu số hai phân số ${a}/${b} và ${c}/${d}.`,`${a*k}/${d} và ${c}/${d}`,[`${a}/${d} và ${c}/${d}`,`${a+k}/${d} và ${c}/${d}`,`${a*k}/${d} và ${c*k}/${d}`,`${a*k}/${b} và ${c}/${d}`],`${d} : ${b} = ${k}. Nhân cả tử số và mẫu số của ${a}/${b} với ${k} được ${a*k}/${d}. Giữ nguyên ${c}/${d}.`,`${d} chia hết cho ${b}, lấy ${d} làm mẫu số chung.`);
 }],
 'm-fraction-order':['So sánh phân số khác mẫu',58,1,({n,p,hard})=>{
  let b,k,a,d,c;do{b=n(2,6);k=n(2,4);a=n(1,b-1);d=b*k;c=n(1,d-1);}while(a*k===c);
  const big=a*k>c,[x,y]=big?[a+'/'+b,c+'/'+d]:[c+'/'+d,a+'/'+b],[u,v]=p([['Mầm','Vừng'],['Mây','Mực'],['Lan','Minh']]);
  if(hard)return made(`${u} đi được ${a}/${b} quãng đường, ${v} đi được ${c}/${d} quãng đường đó. Ai đi được nhiều hơn?`,big?u:v,[big?v:u,'Hai bạn bằng nhau','Không so sánh được'],`${a}/${b} = ${a*k}/${d}. So với ${c}/${d} thì ${x} lớn hơn.`,`Quy đồng ${a}/${b} về mẫu số ${d}.`);
  return made(`So sánh ${a}/${b} và ${c}/${d}.`,`${a}/${b} ${big?'>':'<'} ${c}/${d}`,[`${a}/${b} ${big?'<':'>'} ${c}/${d}`,`${a}/${b} = ${c}/${d}`,'Không so sánh được'],`${a}/${b} = ${a*k}/${d}. ${a*k} ${big?'>':'<'} ${c} nên ${a}/${b} ${big?'>':'<'} ${c}/${d}.`,`Quy đồng ${a}/${b} về mẫu số ${d}.`);
 }],
 'm-fraction-sum':['Cộng phân số khác mẫu',60,1,({n,hard})=>{
  let b,k,a,d,c;do{b=n(2,6);k=n(2,4);a=n(1,b-1);d=b*k;c=n(1,d-1);}while(a*k+c>=d);
  const s=a*k+c;
  return fraction(hard?`Buổi sáng lát ${a}/${b} sân, buổi chiều lát thêm ${c}/${d} sân. Cả ngày lát được bao nhiêu phần sân?`:`${a}/${b} + ${c}/${d} bằng bao nhiêu?`,s,d,[[a+c,b+d],[a+c,d],[s+1,d]],`${a}/${b} = ${a*k}/${d}. ${a*k}/${d} + ${c}/${d} = ${s}/${d}.`,`Quy đồng về mẫu số ${d} rồi mới cộng tử số.`);
 }],
 'm-fraction-subtract':['Trừ phân số',61,1,({n,hard})=>{
  let b,k,a,d,c;do{b=n(2,6);k=n(2,4);a=n(1,b-1);d=b*k;c=n(1,d-1);}while(a*k-c<1);
  const s=a*k-c;
  return fraction(hard?`Bình có ${a}/${b} lít nước. Tưới cây hết ${c}/${d} lít. Bình còn bao nhiêu lít?`:`${a}/${b} − ${c}/${d} bằng bao nhiêu?`,s,d,[[Math.abs(a-c)||a+c,d],[s+1,d],[a*k+c,d]],`${a}/${b} = ${a*k}/${d}. ${a*k}/${d} − ${c}/${d} = ${s}/${d}.`,`Quy đồng về mẫu số ${d} rồi mới trừ tử số.`);
 }],
 'm-fraction-divide':['Chia phân số',64,1,({n,hard})=>{
  const b=n(2,7),a=n(1,b),d=n(2,7),c=n(1,d);
  if(hard){const m=n(2,6);return number(`Một đoạn dây dài ${m} m. Cắt thành các mẩu, mỗi mẩu 1/${d} m. Cắt được bao nhiêu mẩu?`,m*d,[m+d,d,m],`${m} : 1/${d} = ${m} × ${d} = ${m*d} mẩu.`,`Mỗi mét cắt được ${d} mẩu.`);}
  return fraction(`${a}/${b} : ${c}/${d} bằng bao nhiêu? Chưa cần rút gọn.`,a*d,b*c,[[a*c,b*d],[b*c,a*d],[a+d,b+c]],`Lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược: ${a}/${b} × ${d}/${c} = ${a*d}/${b*c}.`,`Đảo ngược ${c}/${d} thành ${d}/${c} rồi nhân.`);
 }],
 'm-fraction-of':['Tìm phân số của một số',65,1,({n,p,hard})=>{
  const b=n(3,8),a=n(2,b-1),k=n(3,hard?15:9),total=b*k,g=p(things),who=p(whos);
  if(hard)return number(`${who} có ${total} ${g}, đã dùng ${a}/${b} số đó. ${who} còn lại bao nhiêu ${g}?`,total-a*k,[a*k,total-k,total-a],`Đã dùng ${total} × ${a}/${b} = ${a*k}. Còn ${total} − ${a*k} = ${total-a*k} ${g}.`,'Tính số đã dùng trước, rồi lấy tổng trừ đi.');
  return number(`${a}/${b} của ${total} ${g} là bao nhiêu ${g}?`,a*k,[k,total-a*k,a*b],`${total} : ${b} = ${k}. Lấy ${a} phần: ${k} × ${a} = ${a*k} ${g}.`,`Chia ${total} thành ${b} phần bằng nhau, rồi lấy ${a} phần.`);
 }]
};
export {fmt,value};
