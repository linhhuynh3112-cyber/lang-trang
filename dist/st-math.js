import {choice,sorting} from './station-rules.js';
import {hk2Math} from './hk2-math.js';
// Maths of the second term. Shared question makers, new things to handle.
const ask=(id,d,hard=false)=>{const q=hk2Math[id][3]({n:d.n,p:d.p,hard});return choice(d,q.prompt,q.answer,q.wrong,q.explain,q.hint);};
// Numbers with a space need no typing on a phone; short ones do.
const write=(id,d,hard=false)=>{const q=hk2Math[id][3]({n:d.n,p:d.p,hard}),plainNumber=/^\d+$/.test(q.answer);
 return plainNumber?{type:'input',prompt:q.prompt,answers:[q.answer],numeric:true,explain:q.explain,hint:q.hint,retry:'Chưa đúng. Tính lại từng bước nhé.'}:choice(d,q.prompt,q.answer,q.wrong,q.explain,q.hint);};
const st=(name,note,art,build)=>({name,note,art,build});
// Rows of loaves: a picture of a × (b + c) for the "phân phối" lesson.
const array=(a,b,c)=>`<svg viewBox="0 0 420 ${a*26+34}" role="img" aria-label="${a} hàng, mỗi hàng ${b} ô vàng và ${c} ô xanh">${Array.from({length:a},(_,y)=>Array.from({length:b+c},(_,x)=>`<rect x="${10+x*(400/(b+c))}" y="${8+y*26}" width="${400/(b+c)-4}" height="22" rx="5" fill="${x<b?'#f6c343':'#4fb39a'}"/>`).join('')).join('')}<text x="${10+b*200/(b+c)}" y="${a*26+28}" text-anchor="middle" font-weight="800" fill="#4e2a1b">${b}</text><text x="${10+(b+c/2)*400/(b+c)}" y="${a*26+28}" text-anchor="middle" font-weight="800" fill="#4e2a1b">${c}</text></svg>`;
function split(d){
 const a=d.n(3,5),c=d.n(2,6);
 return {type:'input',prompt:`Có ${a} hàng bánh, mỗi hàng ${10+c} chiếc. Có tất cả bao nhiêu chiếc?`,art:array(a,10,c),answers:[String(a*(10+c))],numeric:true,explain:`${a} × ${10+c} = ${a} × 10 + ${a} × ${c} = ${a*10} + ${a*c} = ${a*(10+c)}.`,hint:'Đếm phần vàng trước, rồi đến phần xanh.'};
}
export const stall={id:'stall',title:'Kho hàng mùa hội',kicker:'Nhân, chia và tính nhanh để kịp chuyến hàng.',look:'math',stages:[
 st('Đổi chỗ, ghép đôi','Bài 40 · Tính chất phép nhân','🔄',d=>[ask('m-properties',d),ask('m-properties',d),write('m-properties',d,true),write('m-properties',d,true)]),
 st('Thùng chục, thùng trăm','Bài 41 · Nhân, chia với 10, 100, 1 000','📦',d=>[write('m-powers',d),write('m-powers',d),write('m-powers',d),write('m-powers',d,true)]),
 st('Bẻ đôi khay bánh','Bài 42 · Phân phối','🥮',d=>[split(d),ask('m-distribute',d),split(d),write('m-distribute',d,true)]),
 st('Giỏ lớn, giỏ nhỏ','Bài 43 · Nhân số có hai chữ số','🧺',d=>[write('m-two-digit',d),write('m-two-digit',d),ask('m-two-digit',d,true),write('m-two-digit',d)]),
 st('Chia hàng lên xe','Bài 44 · Chia cho số có hai chữ số','🚚',d=>[write('m-divide-two',d),write('m-divide-two',d),write('m-divide-two',d,true),write('m-divide-two',d,true)]),
 st('Ước lượng nhanh','Bài 45 · Ước lượng','🎯',d=>[ask('m-estimate',d),ask('m-estimate',d),ask('m-estimate',d,true),ask('m-estimate',d,true)]),
 st('Một hộp có mấy?','Bài 47 · Rút về đơn vị','🎁',d=>[write('m-unit-rate',d),write('m-unit-rate',d),write('m-unit-rate',d,true),write('m-unit-rate',d,true)])
 ]};
// One denominator divides the other, as in lesson 57.
function pair(d,compare){
 let b,k,a,c;do{b=d.n(2,5);k=d.n(2,4);a=d.n(1,b-1);c=d.n(1,b*k-1);}while(a*k===c||b*k>16||compare&&Math.abs(a*k-c)>4||compare===false&&(a*k+c>=b*k));
 return [a,b,c,b*k];
}
function cut(d){
 const [a,b,c,den]=pair(d);
 return {type:'cut',prompt:`Cắt nhỏ để ${a}/${b} và ${c}/${den} có các phần bằng nhau.`,vi:'Bấm kéo để mỗi phần được cắt nhỏ thêm. Tìm mẫu số chung nhỏ nhất.',bars:[[a,b],[c,den]],answer:den,explain:`Mẫu số chung là ${den}. ${a}/${b} = ${a*den/b}/${den}.`,hint:`${den} chia hết cho ${b}. Thanh thứ hai có cần cắt không?`};
}
const bar=(a,b,cls)=>`<div class="st-bar ${cls}" role="img" aria-label="${a} trên ${b} phần">${Array.from({length:b},(_,i)=>`<i class="${i<a?'on':''}"></i>`).join('')}</div>`;
function addBars(d){
 const [a,b,c,den]=pair(d,false),x=a*den/b,s=x+c;
 return {type:'input',prompt:`${a}/${b} + ${c}/${den} = …/${den}`,vi:'Viết tử số còn thiếu.',art:bar(x,den,'b0')+bar(c,den,'b1'),answers:[String(s)],numeric:true,explain:`${a}/${b} = ${x}/${den}. ${x}/${den} + ${c}/${den} = ${s}/${den}.`,hint:'Hai thanh đã cùng số phần. Đếm các phần được tô.'};
}
function tidy(d){
 const all=d.some([[1,2],[2,3],[3,4],[2,5],[5,6],[3,7],[4,9],[5,8]],3),items=all.flatMap(([a,b])=>[{text:`${a}/${b}`,bin:0},{text:`${a*d.n(2,4)}`,a,b}]).map(o=>{if(o.bin===0)return o;const k=Number(o.text)/o.a;return {text:`${o.a*k}/${o.b*k}`,bin:1,why:`${o.a*k}/${o.b*k} vẫn chia được cả tử số và mẫu số cho cùng một số.`};});
 return sorting(d,'Phân số nào đã tối giản?',['Đã tối giản','Còn rút gọn được'],items,'Phân số tối giản khi tử số và mẫu số không cùng chia hết cho số nào lớn hơn 1.','Thử chia cả tử số và mẫu số cho 2, 3, 5.',{vi:'Chọn một thẻ rồi chạm vào khay.'});
}
export const bakery={id:'bakery',title:'Bếp bánh phân số',kicker:'Cắt, so, cộng, trừ và chia phần bánh cho cả làng.',look:'math',stages:[
 st('Chia bánh cho bạn','Bài 53, 54 · Phân số và phép chia','🥧',d=>[ask('m-fraction-division',d),ask('m-fraction-division',d),ask('m-fraction-division',d,true),ask('m-fraction-division',d,true)]),
 st('Hai cách viết','Bài 55, 56 · Tính chất, rút gọn','✨',d=>[ask('m-fraction-equal',d),write('m-fraction-equal',d,true),tidy(d),ask('m-fraction-simplify',d,true)]),
 st('Dao cắt mẫu chung','Bài 57 · Quy đồng mẫu số','✂️',d=>[cut(d),cut(d),ask('m-fraction-common',d),ask('m-fraction-common',d,true)]),
 st('Miếng nào to hơn?','Bài 58 · So sánh phân số','⚖️',d=>[ask('m-fraction-order',d),cut(d),ask('m-fraction-order',d),ask('m-fraction-order',d,true)]),
 st('Ghép và bớt bánh','Bài 60, 61 · Cộng, trừ phân số','➕',d=>[addBars(d),addBars(d),ask('m-fraction-sum',d,true),ask('m-fraction-subtract',d),ask('m-fraction-subtract',d,true)]),
 st('Cắt mẩu nhỏ','Bài 63, 64 · Nhân, chia phân số','🍡',d=>{const b=d.n(3,7),a=d.n(1,b-1),e=d.n(3,7),c=d.n(1,e-1);return [choice(d,`${a}/${b} × ${c}/${e} bằng bao nhiêu? Chưa cần rút gọn.`,`${a*c}/${b*e}`,[`${a+c}/${b*e}`,`${a*c}/${b+e}`,`${a*e}/${b*c}`].filter((f,i,l)=>{const [x,y]=f.split('/').map(Number);return x*b*e!==y*a*c&&l.indexOf(f)===i;}).concat(`${a*c+1}/${b*e}`,`${a*c+2}/${b*e}`).filter((f,i,l)=>l.indexOf(f)===i).slice(0,3),`Nhân tử số với tử số, mẫu số với mẫu số: ${a*c}/${b*e}.`,'Nhân hai tử số, nhân hai mẫu số.'),ask('m-fraction-divide',d),ask('m-fraction-divide',d),write('m-fraction-divide',d,true)];}),
 st('Phần của cả mẻ','Bài 65 · Tìm phân số của một số','🍪',d=>[write('m-fraction-of',d),write('m-fraction-of',d),write('m-fraction-of',d,true),write('m-fraction-of',d,true)])
 ]};
// ---- Statistics
const names=['Tổ Một','Tổ Hai','Tổ Ba','Tổ Bốn'];
function records(d,lo=3,hi=12){let v;do v=names.map(()=>d.n(lo,hi));while(new Set(v).size<4);return v;}
const what=['cây đã trồng','sách góp thư viện','chai nhựa thu gom','lồng đèn đã làm'];
function columns(d){
 const v=records(d),g=d.p(what);
 return {type:'chart',prompt:'Dựng biểu đồ cột đúng với bảng số liệu.',vi:'Bấm ＋ và － để chỉnh từng cột.',table:[['Số '+g,''],...names.map((x,i)=>[x,v[i]])],labels:names,data:v,max:12,explain:'Mỗi cột cao đúng bằng số liệu của tổ ấy.',hint:'Làm từng tổ một, từ trên xuống.'};
}
const chart=(v,max)=>`<svg viewBox="0 0 420 230" role="img" aria-label="Biểu đồ cột: ${names.map((x,i)=>x+' '+v[i]).join(', ')}">${Array.from({length:max/2+1},(_,i)=>`<path d="M44 ${190-i*2*170/max}h366" stroke="#c9b48a"/><text x="36" y="${195-i*2*170/max}" text-anchor="end" font-size="15" font-weight="700" fill="#4e2a1b">${i*2}</text>`).join('')}${v.map((n,i)=>`<rect x="${66+i*88}" y="${190-n*170/max}" width="52" height="${n*170/max}" rx="4" fill="${['#e8763c','#3f9bc4','#58a94f','#a166c9'][i]}"/><text x="${92+i*88}" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#4e2a1b">${names[i]}</text>`).join('')}</svg>`;
function readChart(d){
 const v=names.map(()=>0),pool=d.shuffle([2,4,6,8,10,12]).slice(0,4);pool.forEach((n,i)=>v[i]=n);
 const i=d.n(0,3),j=(i+d.n(1,3))%4,[a,b]=v[i]>v[j]?[i,j]:[j,i],art=chart(v,12),g=d.p(what),num=(prompt,n,explain,hint)=>({type:'input',prompt,art,answers:[String(n)],numeric:true,explain,hint});
 return [num(`Biểu đồ cho biết số ${g}. ${names[a]} hơn ${names[b]} bao nhiêu?`,v[a]-v[b],`${v[a]} − ${v[b]} = ${v[a]-v[b]}.`,'Dóng từ đỉnh cột sang số bên trái.'),
  num('Bốn tổ có tất cả bao nhiêu?',v.reduce((x,y)=>x+y),`${v.join(' + ')} = ${v.reduce((x,y)=>x+y)}.`,'Đọc bốn cột rồi cộng.')];
}
function series(d){
 const n=d.n(5,7),v=Array.from({length:n},()=>d.n(11,39)),max=Math.max(...v),at=d.n(1,n-2);
 return [{type:'input',prompt:`Mầm ghi số khách đến hội mỗi ngày: ${v.join(', ')}. Dãy số liệu có bao nhiêu số?`,answers:[String(n)],numeric:true,explain:`Dãy có ${n} số liệu.`,hint:'Đếm từng số, đừng cộng.'},
  {type:'input',prompt:`Vẫn dãy ấy: ${v.join(', ')}. Số thứ ${at+1} là số nào?`,answers:[String(v[at])],numeric:true,explain:`Đếm từ trái sang, số thứ ${at+1} là ${v[at]}.`,hint:'Đếm từ trái sang phải.'},
  {type:'input',prompt:`Số lớn nhất trong dãy ${v.join(', ')} là số nào?`,answers:[String(max)],numeric:true,explain:`${max} lớn nhất.`,hint:'So sánh chữ số hàng chục trước.'}];
}
function draws(d){
 const icons=[['đỏ','🔴'],['xanh','🔵'],['vàng','🟡']],n=d.n(12,16),run=Array.from({length:n},()=>d.n(0,2));if(new Set(run).size<3)[0,1,2].forEach(i=>run[i]=i);
 const count=icons.map((_,i)=>run.filter(x=>x===i).length),k=d.n(0,2),art=`<div class="st-row dots" role="img" aria-label="${run.map(i=>icons[i][0]).join(', ')}">${run.map(i=>'<i>'+icons[i][1]+'</i>').join('')}</div>`;
 return [{type:'chart',prompt:`Mầm bốc bóng ${n} lần, mỗi lần xem màu rồi bỏ lại. Ghi số lần xuất hiện của từng màu.`,vi:'Đếm trong kết quả rồi chỉnh cột.',art,labels:icons.map(x=>'Bóng '+x[0]),data:count,max:Math.max(12,...count),explain:`Cộng lại phải đủ ${n} lần: ${count.join(' + ')} = ${n}.`,hint:'Đếm từng màu một. Cộng cả ba phải ra đủ số lần bốc.'},
  {type:'input',prompt:`Sự kiện “lấy được bóng ${icons[k][0]}” xảy ra bao nhiêu lần?`,art,answers:[String(count[k])],numeric:true,explain:`Bóng ${icons[k][0]} xuất hiện ${count[k]} lần.`,hint:'Chỉ đếm một màu.'},
  ask('m-event',d),ask('m-event',d,true)];
}
export const census={id:'census',title:'Trạm thống kê làng',kicker:'Ghi chép, dựng cột và bốc bóng để hiểu số liệu của làng.',look:'math',stages:[
 st('Dãy số của Mầm','Bài 49 · Dãy số liệu thống kê','📝',d=>series(d)),
 st('Dựng cột','Bài 50 · Biểu đồ cột','📊',d=>[columns(d),...readChart(d)]),
 st('Bốc bóng','Bài 51 · Số lần xuất hiện','🎱',d=>draws(d)),
 st('San cho đều','Bài 46 · Trung bình cộng','🏺',d=>{const one=()=>{const k=d.n(3,4),m=d.n(8,24),v=Array.from({length:k},()=>m);for(let i=0;i<k-1;i++){const x=d.n(1,6);v[i]+=x;v[i+1]-=x;}const g=d.p(['bó lúa','giỏ cam','lồng đèn']);return {type:'input',prompt:`${k} nhà có ${v.join(', ')} ${g}. Trung bình mỗi nhà có bao nhiêu ${g}?`,answers:[String(m)],numeric:true,explain:`(${v.join(' + ')}) : ${k} = ${v.reduce((a,b)=>a+b)} : ${k} = ${m}.`,hint:`Cộng tất cả rồi chia cho ${k}.`};};return [one(),one(),one()];})
 ]};
