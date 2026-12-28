// Trạng Cóc's riddles. Nothing here is multiple choice: every riddle is a set
// of objects with rules, and the child finds the trick by trying them out.
// make(dice,hard) → c (fixed), start(c) → st, move(c,st,op) → {st,say,tone}.
const reply=(st,say='',tone='')=>({st,say,tone});
const range=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;

// 1. An egg at the bottom of a deep hole. Nothing reaches it, but water lifts it.
const hole={
 title:'Quả trứng dưới hố sâu',
 ask:c=>'Quả trứng nằm dưới hố hẹp, tay với không tới. Lấy nó lên mà không làm vỡ được không?',
 make:(d,hard)=>hard?{deep:8,big:3,small:4}:{deep:d.n(4,6),big:0,small:9},
 start:c=>({water:0,big:c.big,small:c.small,up:false}),
 move(c,st,op){
  if(op==='pole')return reply(st,'Cây sào trơn tuột. Quả trứng lăn một vòng rồi nằm im như cũ.');
  if(op==='net')return reply(st,'Vợt ngắn quá! Ta cũng từng thử, còn rơi cả nón xuống đó.');
  if(op==='stone')return reply(st,'Ấy ấy! Thả đá xuống là trứng vỡ. Vật gì vào hố mà trứng không đau nhỉ?','bad');
  if(op==='small'||op==='big'){
   const n=op==='big'?2:1;
   if(!st[op])return reply(st,'Hết gáo này rồi. Em có thể đổ hết nước ra làm lại.','bad');
   if(st.water+n>c.deep)return reply(st,'Đổ thêm là nước tràn, trứng lăn ra bùn mất!','bad');
   const water=st.water+n;
   return reply({...st,[op]:st[op]-1,water},water===c.deep?'Ộp! Trứng nổi lên tận miệng hố rồi. Nhấc lên đi!':'Nước dâng '+water+'/'+c.deep+' hố. Kìa, trứng nổi theo!',water===c.deep?'ok':'');
  }
  if(op==='lift')return st.water<c.deep?reply(st,st.water?'Còn thiếu một chút nữa mới với tới.':'Tay em chưa với tới. Đừng ngã xuống nhé!'):reply({...st,up:true},'','ok');
  return reply(st);
 },
 won:(c,st)=>st.up,
 hints:['Trứng nhẹ hơn nước hay nặng hơn nước? Thử một gáo xem.','Đổ nước đến khi đầy tới miệng hố, rồi nhấc trứng lên.'],
 moral:c=>'Trứng khủng long trong chuyện này nhẹ hơn nước nên nổi. Chuyện xưa kể cậu bé Lương Thế Vinh cũng đổ nước vào hố để lấy quả bưởi lên.'
};
// 2. Two bamboo tubes and an exact amount of warm water.
const jugs={
 title:'Nồi nước ấp trứng',
 ask:c=>`Nồi ấp cần đúng ${c.goal} lít nước ấm. Ta chỉ có ống ${c.a} lít và ống ${c.b} lít, chẳng ống nào có vạch.`,
 make(d,hard){const [a,b,goal]=d.p(hard?[[7,5,6],[8,5,6],[7,4,5]]:[[5,3,4],[4,3,2],[5,3,1]]);return {a,b,goal};},
 start:()=>({a:0,b:0,done:false,n:0}),
 move(c,st,op){
  const [what,k]=op.split('-'),o=k==='a'?'b':'a';
  if(k!=='a'&&k!=='b')return reply(st);
  const n=st.n+1;
  if(what==='fill')return st[k]===c[k]?reply(st,'Ống này đầy rồi.'):reply({...st,[k]:c[k],n});
  if(what==='empty')return st[k]?reply({...st,[k]:0,n}):reply(st,'Ống này đang rỗng.');
  if(what==='pour'){
   const flow=Math.min(st[k],c[o]-st[o]);
   if(!flow)return reply(st,st[k]?'Ống bên kia đầy rồi.':'Ống này đang rỗng.');
   return reply({...st,[k]:st[k]-flow,[o]:st[o]+flow,n},st[k]>flow?'Rót đầy ống kia, ống này còn lại '+(st[k]-flow)+' lít. Hay đấy!':'');
  }
  if(what==='pot')return st[k]===c.goal?reply({...st,done:true},'','ok'):reply(st,st[k]?'Mới có '+st[k]+' lít. Nồi cần đúng '+c.goal+' lít.':'Ống rỗng thì ấp bằng gió à?','bad');
  return reply(st);
 },
 won:(c,st)=>st.done,
 hints:['Đổ đầy một ống rồi rót sang ống kia. Phần còn lại là bao nhiêu?','Phần còn lại là con số mới. Giữ nó, đổ ống kia đi rồi rót tiếp.'],
 moral:c=>`Hai ống không có vạch vẫn đong được ${c.goal} lít, nhờ phép trừ khi rót từ ống này sang ống kia.`
};
// 3. Commands in English. One line always says what not to touch.
const places={basket:'in the basket',table:'on the table',tree:'under the tree',pond:'next to the pond'};
export const placeNames={basket:'Cái thúng',table:'Cái bàn',tree:'Gốc cây',pond:'Bờ ao',ground:'Bãi cỏ'};
const toys={red:'red ball',blue:'blue ball',hat:'hat',kite:'kite',bone:'bone'};
export const toyNames={red:'bóng đỏ',blue:'bóng xanh',hat:'cái nón',kite:'con diều',bone:'khúc xương'};
const orders={
 title:'Ba sừng chỉ hiểu tiếng Anh',
 ask:()=>'Con Ba sừng này nghe khách phương xa nói mãi thành quen. Bày đồ đúng lời dặn thì nó mới chịu chơi.',
 make(d,hard){
  const set=d.some(Object.keys(toys),hard?5:4),leave=set.pop();
  const spots=d.shuffle(Object.keys(places)),want={};
  set.forEach((t,i)=>{want[t]=hard&&i===set.length-1?want[set[0]]:spots[i%4];});
  const lines=set.map((t,i)=>hard&&i===set.length-1?`Put the ${toys[t]} with the ${toys[set[0]]}.`:`Put the ${toys[t]} ${places[want[t]]}.`);
  lines.splice(d.n(1,lines.length-1),0,`Don't move the ${toys[leave]}!`);
  return {toys:d.shuffle([...set,leave]),want,leave,lines};
 },
 start:c=>({at:Object.fromEntries(c.toys.map(t=>[t,'ground'])),held:null,done:false}),
 move(c,st,op){
  const [what,k]=op.split('-');
  if(what==='toy'&&k in st.at)return reply({...st,held:st.held===k?null:k});
  if(what==='place'&&(k==='ground'||k in places))return st.held?reply({...st,at:{...st.at,[st.held]:k},held:null}):reply(st,'Em chọn một món đồ trước đã.');
  if(what==='whistle'){
   if(st.at[c.leave]!=='ground')return reply(st,'Gừ! Có một câu bắt đầu bằng “Don’t”. Em đọc lại câu ấy nhé.','bad');
   const bad=Object.keys(c.want).filter(t=>st.at[t]!==c.want[t]);
   if(bad.length)return reply(st,'Ba sừng nghiêng đầu khó hiểu. Còn '+bad.length+' món chưa đúng lời dặn.','bad');
   return reply({...st,done:true},'','ok');
  }
  return reply(st);
 },
 won:(c,st)=>st.done,
 hints:['in là ở trong, on là ở trên mặt, under là ở dưới, next to là bên cạnh.','Mỗi câu một món. Câu có “Don’t” là món phải để yên trên bãi cỏ.'],
 moral:c=>c.lines.join(' ')
};
// 4. Weighing an animal far too heavy for any scale.
const boat={
 title:'Cân con Ba sừng',
 ask:c=>`Cân của làng chỉ cân nổi một viên đá. Ba sừng nặng bao nhiêu ki-lô-gam? Ta cho em một chiếc thuyền, một cục than và đống đá này.`,
 make(d,hard){const s=hard?[120,45,15]:[100,50,10],n=[d.n(2,hard?4:3),d.n(0,hard?2:1),d.n(1,4)];return {stones:s,weight:s.reduce((t,x,i)=>t+x*n[i],0)};},
 start:()=>({aboard:false,mark:null,load:[0,0,0],done:false}),
 move(c,st,op){
  const stones=st.load.reduce((t,n,i)=>t+n*c.stones[i],0),depth=stones+(st.aboard?c.weight:0);
  const [what,k,v]=op.split('|');
  if(what==='lead')return reply({...st,aboard:!st.aboard},st.aboard?'':'Thuyền chìm xuống một đoạn. Mặt nước đang ở đâu trên mạn thuyền nhỉ?');
  if(what==='mark')return depth?reply({...st,mark:depth},'Đã vạch than đúng chỗ mặt nước chạm mạn thuyền.'):reply(st,'Thuyền đang trống. Vạch bây giờ thì biết được gì?');
  if(what==='stone'&&range(+k,0,2)&&(v==='1'||v==='-1')){
   const load=st.load.slice();load[k]+=+v;
   return range(load[k],0,9)?reply({...st,load}):reply(st,v==='1'?'Hết loại đá này rồi.':'Trên thuyền không còn viên nào loại này.');
  }
  if(what==='tell'){
   if(st.aboard)return reply(st,'Ba sừng còn trên thuyền kìa. Đá phải thay được đúng chỗ của nó.','bad');
   if(st.mark===null)return reply(st,'Chưa có vạch than thì lấy gì để so?','bad');
   if(st.mark!==c.weight)return reply(st,'Vạch than này không phải vạch khi chỉ có mình Ba sừng. Em vạch lại nhé.','bad');
   if(stones!==c.weight)return reply(st,stones<c.weight?'Nước chưa chạm vạch than. Thêm đá nữa!':'Thuyền chìm quá vạch than rồi. Bớt đá ra!','bad');
   return +k===c.weight?reply({...st,done:true},'','ok'):reply(st,'Nước đã khớp vạch than. Giờ em cộng lại tất cả số đá trên thuyền nhé.','bad');
  }
  return reply(st);
 },
 depth:(c,st)=>st.load.reduce((t,n,i)=>t+n*c.stones[i],0)+(st.aboard?c.weight:0),
 won:(c,st)=>st.done,
 hints:['Dắt Ba sừng lên thuyền rồi vạch than ở chỗ mặt nước. Sau đó cho nó xuống.','Xếp đá đến khi nước chạm lại đúng vạch than. Tổng số đá chính là cân nặng của Ba sừng.'],
 moral:c=>`Ba sừng nặng ${c.weight} kg trong trò chơi. Chuyện xưa kể Lương Thế Vinh cân voi đúng bằng cách này. Ba sừng thật ngoài kia nặng hàng nghìn ki-lô-gam.`
};
// 5. The old rhyme about hens and dogs, now on real legs.
const legs={
 title:'Vừa gà vừa chó',
 ask:c=>`Vừa gà vừa chó, bó lại cho tròn, ${c.heads} con, ${c.legs} chân chẵn. Hỏi mấy gà, mấy chó?`,
 make(d,hard){if(hard)return {heads:36,legs:100};const heads=d.n(8,11),dogs=d.n(2,heads-3);return {heads,legs:heads*2+dogs*2};},
 start:()=>({dogs:0,done:false}),
 move(c,st,op){
  if(/^dogs\|-?\d+$/.test(op)){
   const dogs=Math.max(0,Math.min(c.heads,st.dogs+Number(op.slice(5)))),n=dogs-st.dogs;
   return n?reply({...st,dogs},(n>0?'Đổi '+n+' gà thành chó: thêm ':'Đổi '+-n+' chó thành gà: bớt ')+Math.abs(n)*2+' chân.'):reply(st);
  }
  if(op==='shout'){
   const now=c.heads*2+st.dogs*2;
   return now===c.legs?reply({...st,done:true},'','ok'):reply(st,now<c.legs?'Đàn này mới có '+now+' chân, còn thiếu '+(c.legs-now)+'.':'Đàn này tới '+now+' chân, thừa '+(now-c.legs)+'.','bad');
  }
  return reply(st);
 },
 won:(c,st)=>st.done,
 hints:['Mỗi lần đổi một gà thành một chó, số chân tăng mấy?',`Nếu cả đàn là gà thì có số con nhân 2 chân. Còn thiếu bao nhiêu chân thì chia cho 2.`],
 moral:c=>{const dogs=(c.legs-c.heads*2)/2;return `${c.heads} gà có ${c.heads*2} chân. Thiếu ${c.legs-c.heads*2} chân, chia 2 được ${dogs} chó. Còn lại ${c.heads-dogs} gà.`;}
};
// 6. Crossing the river. Some neighbours cannot be left alone together.
export const riders={fox:'Cáo',hen:'Gà',rice:'Thúng thóc',mouse:'Chuột'};
const quarrels=[['fox','hen','Cáo vồ gà mất!'],['hen','rice','Gà mổ hết thóc rồi!'],['mouse','rice','Chuột tha sạch thóc!']];
const ferry={
 title:'Chuyến đò đông khách',
 ask:c=>`Đò chở được em và nhiều nhất ${c.seats} món. Đưa tất cả qua sông mà không để ai ăn mất ai.`,
 make:(d,hard)=>hard?{who:['fox','hen','rice','mouse'],seats:2}:{who:['fox','hen','rice'],seats:1},
 start:c=>({bank:Object.fromEntries(c.who.map(w=>[w,0])),me:0,aboard:[],trips:0}),
 move(c,st,op){
  const [what,k]=op.split('-');
  if(what==='who'&&k in st.bank){
   if(st.aboard.includes(k))return reply({...st,aboard:st.aboard.filter(x=>x!==k)});
   if(st.bank[k]!==st.me)return reply(st,riders[k]+' đang ở bờ bên kia.');
   return st.aboard.length>=c.seats?reply(st,'Đò chật rồi! Cho bớt xuống đã.','bad'):reply({...st,aboard:[...st.aboard,k]});
  }
  if(what==='row'){
   const left=c.who.filter(w=>st.bank[w]===st.me&&!st.aboard.includes(w));
   const clash=quarrels.find(([a,b])=>left.includes(a)&&left.includes(b));
   if(clash)return reply(st,'Khoan! Em vừa quay lưng, '+clash[2].toLowerCase()+' Ta giữ lại giúp rồi, em tính lại đi.','bad');
   const me=1-st.me,bank={...st.bank};for(const w of st.aboard)bank[w]=me;
   return reply({bank,me,aboard:[],trips:st.trips+1});
  }
  return reply(st);
 },
 won:(c,st)=>c.who.every(w=>st.bank[w]===1),
 hints:['Món nào gây chuyện với nhiều món khác nhất? Chở món đó trước.','Chuyến về không nhất thiết phải về không. Có thể chở ngược một món.'],
 moral:()=>'Mẹo nằm ở chuyến chở ngược: đi lùi một bước để tiến được hai bước.'
};
// 7. One syllable, six marks. The sign turns into whatever is written on it.
export const marks=[['level','không dấu',''],['grave','huyền','\u0300'],['acute','sắc','\u0301'],['hook','hỏi','\u0309'],['tilde','ngã','\u0303'],['dot','nặng','\u0323']];
export const toned=(base,mark)=>{const at=[...base].findIndex(ch=>'aeiouơêôư'.includes(ch)),sign=marks.find(m=>m[0]===mark)[2];return [...base].map((ch,i)=>i===at?(ch+sign).normalize('NFC'):ch).join('');};
const words=[
 ['ma',[['dot','Cây lúa non, chờ ngày xuống ruộng'],['acute','Người Nam Bộ gọi mẹ'],['level','Truyện kể ban đêm hay nhắc, nghe mà rợn người']]],
 ['bo',[['grave','Gặm cỏ, kêu ầm lên, cho sữa'],['acute','Rau buộc lại thành một …'],['hook','Vứt đi, không giữ nữa']]],
 ['la',[['acute','Mọc trên cành, rụng về cội'],['dot','Chưa quen, mới gặp lần đầu'],['grave','Dùng hơi nóng làm phẳng áo']]],
 ['cu',[['hook','Khoai sắn nằm dưới đất, đào lên mà ăn'],['tilde','Trái nghĩa với mới'],['acute','Chim mắt tròn, thức đêm'],['dot','Người rất nhiều tuổi trong làng']]],
 ['ve',[['tilde','Dùng bút màu tạo ra tranh'],['acute','Mua trước khi lên tàu'],['grave','Đi rồi trở lại nhà'],['level','Ca hát suốt mùa hè trên cây']]]
];
const tones={
 title:'Tấm biển biết biến hình',
 ask:c=>`Tấm biển này viết chữ gì thì hiện ra thứ ấy. Chỉ được đổi dấu thanh, không được đổi chữ “${c.base}”.`,
 make(d,hard){const [base,list]=d.p(words.slice(hard?3:0,hard?5:3));const tasks=d.shuffle(list);if(tasks[0][0]==='level')tasks.push(tasks.shift());return {base,tasks};},
 start:()=>({mark:'level',at:0}),
 move(c,st,op){
  const [what,k]=op.split('-');
  if(what==='mark'&&marks.some(m=>m[0]===k))return reply({...st,mark:k});
  if(what==='hang'){
   const [want]=c.tasks[st.at];
   if(st.mark!==want)return reply(st,'Biển hiện chữ “'+toned(c.base,st.mark)+'”. Dân làng lắc đầu: “Không phải thứ này!”','bad');
   return reply({...st,at:st.at+1},'“'+toned(c.base,want)+'”! Đúng thứ họ cần.','ok');
  }
  return reply(st);
 },
 won:(c,st)=>st.at>=c.tasks.length,
 hints:['Đọc to chữ trên biển với từng dấu, nghe xem tiếng nào có nghĩa giống lời nhờ.','Thử lần lượt sáu tấm dấu, đọc chữ trên biển rồi mới treo.'],
 moral:c=>'Một chữ “'+c.base+'” đổi dấu thành '+c.tasks.map(([k])=>'“'+toned(c.base,k)+'”').join(', ')+'. Tiếng Việt chỉ nhầm một dấu là sang chuyện khác.'
};
export const riddles={hole,jugs,orders,boat,legs,ferry,tones};
