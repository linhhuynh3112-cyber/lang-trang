import {icon} from './icons.js';
import {choice,inOrder,dice} from './station-rules.js';
import {crowd,yard,panel,corners,palette} from './station-art.js';
import {words,replies,stories,facts,tales,forms,outings,outingLines,ticks,oddSets,questions} from './st-movers-data.js';

const pic=(text,art)=>({text,art});
const names=['Anna','Ben','Clare','Daisy','Jack','Lily','Paul','Peter','Sally','Vicky','Fred','Jane'];
const boys=['Ben','Jack','Paul','Peter','Fred'];
const doing={book:['reading a book','read'],icecream:['eating an ice cream','eat'],ball:['kicking a ball','kick'],kite:['flying a kite','fly'],paint:['painting a picture','paint'],drink:['having a drink','drink'],phone:['talking on the phone','talk'],guitar:['playing the guitar','play'],camera:['taking a photo','take'],wave:['waving','wave'],basket:['carrying some fruit','carry']};
const setting={park:['book','icecream','ball','kite','paint','drink','phone','guitar','camera','wave'],beach:['icecream','drink','camera','guitar','wave','paint','book','phone'],farm:['basket','camera','paint','wave','phone','drink','book'],school:['book','paint','phone','guitar','wave','camera','drink']};
const looks=[['black','short'],['brown','short'],['blonde','long'],['black','curly'],['red','long'],['brown','long'],['blonde','short'],['red','curly']];
const skins=['#f3c79c','#e2a878','#f7d5b3','#b97a4e'];
// Nobody in one picture shares a hat, a top colour or an action.
export function people(d,count=6,place){
 const acts=d.some(setting[place],count),tops=d.some(['red','blue','yellow','green','orange','purple','pink','white'],count),who=d.some(looks,count);
 const girls=d.shuffle([1,1,1,0,0,0]);
 return acts.map((does,i)=>{
  const girl=girls[i],[hair,style]=girl?who[i]:[who[i][0],who[i][1]==='long'?'short':who[i][1]];
  return {girl,does,top:tops[i],hair,style,skin:d.p(skins),[girl?'skirt':'trousers']:d.p(['blue','grey','brown','green'].filter(c=>c!==tops[i])),
   hat:i===1?d.p(['red','blue','green']):undefined,glasses:i===3};
 });
}
const kid=o=>o.girl?'girl':'boy',he=o=>o.girl?'she':'he',cap=s=>s[0].toUpperCase()+s.slice(1);
// Two clues each: enough to be certain without naming the place in the picture.
const describe=o=>[`the ${kid(o)} in the ${o.top} T-shirt`,`${he(o)}’s ${doing[o.does][0]}`];

function drawLines(d){
 const place=d.p(Object.keys(setting)),list=people(d,6,place),scene=crowd(place,list),order=d.shuffle([0,1,2,3,4,5]).slice(0,5);
 const used=[],give=i=>{const pool=names.filter(n=>!used.includes(n)&&boys.includes(n)!==!!list[i].girl);const n=d.p(pool);used.push(n);return n;};
 const cast=order.map(i=>[give(i),i]);
 const opens=[n=>`Do you know ${n}?`,n=>`Can you see ${n}?`,n=>`And where’s ${n}?`,n=>`Which one is ${n}?`,n=>`What about ${n}?`];
 const say=[['Man','Hello. Who are all these people?'],['Girl','They’re my friends.']];
 cast.forEach(([n,i],k)=>{
  const o=list[i],[look,act]=describe(o);
  say.push(['Man',opens[k](n)],['Girl',[`Yes. ${cap(he(o))}’s ${look}.`,`${cap(act)}.`,`${n}’s got ${o.style} ${o.hair} hair, and ${act}.`,`${cap(he(o))}’s ${look}. Look, ${act}!`,`${cap(act)}. ${n}’s wearing a ${o.top} T-shirt.`][k].replace(/short (\w+) hair/,'short $1 hair')]);
 });
 const extra=d.p(names.filter(n=>!used.includes(n)));
 return [{type:'sort',prompt:'Listen. Who is who?',vi:'Nghe rồi đặt mỗi tên vào đúng người. Có một tên không dùng đến.',bins:scene.spots.map(s=>({text:s.label})),match:true,spare:true,scene,say,
  items:d.shuffle([...cast.map(([text,bin])=>({text,bin})),{text:extra,why:`Không ai nhắc đến ${extra} trong bài nghe.`}]),explain:'Nghe áo, tóc và việc bạn ấy đang làm.',hint:'Trước khi nghe, nhìn xem mỗi người đang làm gì.'}];
}
function form(d){
 const f=d.p(forms),vals=f.rows.map(r=>d.p(r[1]));
 return f.rows.map(([label,,talk],i)=>({type:'input',prompt:f.title,vi:'Nghe rồi viết một từ hoặc một số.',before:label+':',answers:/^\d+$/.test(vals[i])?[vals[i]]:vals[i].startsWith('Mr ')?[vals[i],vals[i].slice(3)]:[vals[i]],numeric:/^\d+$/.test(vals[i]),
  table:i?f.rows.slice(0,i).map((r,k)=>[r[0],vals[k]]):undefined,say:talk(vals[i]),explain:`Câu trả lời là “${vals[i]}”.`,hint:/^\d+$/.test(vals[i])?'Câu trả lời là một số. Nghe kĩ âm cuối: -teen hay -ty.':'Nghe cả câu. Lời đầu tiên có thể là lời gợi sai.',retry:'Chưa đúng. Nghe chậm một lần nữa nhé.'}));
}
function matchPictures(d){
 const o=outings[0],spots=d.shuffle(o.places),say=[['Boy',o.ask]],items=[];
 o.who.forEach((n,i)=>{const other=spots[(i+1)%6],lines=outingLines[d.n(0,2)](n,spots[i][0],other[0]);say.push(...lines);items.push({text:n,place:spots[i][0]});});
 const bins=d.shuffle(o.places.map(([text,art])=>({text:text.replace('the ',''),art})));
 return [{type:'sort',prompt:o.ask,vi:'Nghe rồi xếp mỗi người vào nơi đã đến. Có một nơi không ai đến.',match:true,bins,say,
  items:d.shuffle(items.map(x=>({text:x.text,bin:bins.findIndex(b=>'the '+b.text===x.place)}))),explain:'Có câu nhắc nơi định đến trước, rồi mới nói nơi thật sự đã đến.',hint:'Nghe kĩ câu có “but”, “so” và “last week”.'}];
}
const tick=d=>d.some(ticks,5).map(([q,right,w1,w2,say])=>choice(d,q,pic(...right),[pic(...w1),pic(...w2)],`Đáp án là “${right[0]}”.`,'Cả ba tranh đều có thể được nhắc đến. Chờ nghe hết rồi mới chọn.',{vi:'Nghe rồi chọn một tranh.',say,retry:'Tranh này có được nhắc đến, nhưng chưa phải câu trả lời. Nghe lại nhé.'}));
function colour(d){
 // Three kinds stand in two places each. Two other things need the word "on" or "in" as well.
 const land=['ball','bird','flower','box','cat','hat','kite'],kinds=d.some(land,3),spots=d.shuffle(corners.filter(c=>c.id!=='water')).map(c=>c.id),list=kinds.flatMap((k,i)=>[[k,spots[i*2]],[k,spots[i*2+1]]]);
 list.push([d.p(['boat','fish']),'water']);
 const colours=d.some(['red','blue','yellow','green','orange','purple','pink','brown'],4),want={},say=[['Woman','Would you like to colour this picture?'],['Boy','Yes, please!']];
 const targets=[0,2,4].map(i=>i+d.n(0,1)).concat(6);
 targets.forEach((i,k)=>{
  want[i]=colours[k];const [k0,at]=list[i],where=k0==='fish'?'in the water':corners.find(c=>c.id===at).say;
  say.push(['Woman',[`Can you see the ${k0} ${where}?`,`Now find the ${k0} ${where}.`,`There’s a ${k0} ${where}.`,`And look at the ${k0} ${where}.`][k]],['Boy',['Yes, I can.','OK. I can see it.','Oh yes!','Right.'][k]],['Woman',`Colour it ${colours[k]}, please.`]);
 });
 const sign=d.p([['SHOP','shop','It’s a place to buy things.'],['HOME','home','It’s where you live.'],['PARK','park','It’s a place to play.'],['CAFE','cafe','It’s a place to have a drink.']]);
 return [{type:'colour',prompt:'Listen and colour.',vi:'Nghe, chọn màu rồi chạm vào vật cần tô. Mỗi loại vật có thể có hai cái ở hai chỗ.',scene:yard(list),palette:palette.filter(p=>['red','blue','yellow','green','orange','purple','pink','brown'].includes(p[0])),want,say,explain:'Từ chỉ vị trí cho biết phải tô cái nào.',hint:'Nghe hai điều: vật ở đâu và màu gì.'},
  {type:'input',prompt:'Listen and write the word.',vi:'Nghe đánh vần rồi viết từ lên tấm biển.',before:'🪧',answers:[sign[1]],say:[['Woman','Can you write a word on the sign?'],['Boy','OK. What word?'],['Woman',`Write ${sign[1]}. That’s ${sign[0].split('').join(', ')}. ${sign[2]}`]],explain:`Từ cần viết là “${sign[1]}”.`,hint:'Nghe từng chữ cái.'}];
}
// ---- Reading and writing
const definitions=d=>{
 const five=d.some(words,5),bank=d.shuffle([...five,...d.some(words.filter(w=>!five.includes(w)),3)]).map(w=>pic(w.word,w.art));
 return five.map(w=>({type:'input',prompt:w.clue,vi:'Chọn từ trong tranh rồi chép lại thật đúng.',bank,answers:[w.word,w.word.replace(/^(an?|the) /,'')],explain:`Đáp án là “${w.word}”.`,hint:'Tìm từ khoá trong câu, ví dụ: animal, drink, person, place.',retry:'Chưa đúng. Đọc lại câu và soát chính tả theo tranh.'}));
};
const talk=d=>d.some(replies,6).map(([line,right,wrong])=>choice(d,line,right,wrong,'Câu này trả lời đúng điều được hỏi và tự nhiên nhất.','Xem câu hỏi bắt đầu bằng từ gì, rồi tìm câu trả lời khớp với từ đó.',{vi:'Chọn câu đáp hợp nhất.',retry:'Câu này có từ giống câu hỏi, nhưng chưa trả lời đúng điều được hỏi.'}));
function gapStory(d){
 const s=d.p(stories),gaps=[...s.text.matchAll(/\[(\w+)\]/g)].map(m=>m[1]);
 const steps=gaps.map((g,i)=>{let k=-1;const passage=s.text.replace(/\[(\w+)\]/g,(m,w)=>{k++;return k===i?'____':k<i?w:'(…)';});
  return choice(d,'Which word goes here?',pic(g,s.art[g]),d.some([...gaps.filter(x=>x!==g).map(x=>pic(x,s.art[x])),...s.other.map(([w,a])=>pic(w,a))],3),`Từ cần điền là “${g}”.`,'Đọc cả câu trước và câu sau chỗ trống.',{vi:'Chọn từ cho chỗ có dấu ?.',passage});});
 steps.push(choice(d,'Choose the best name for the story.',s.title,s.wrong,'Tên truyện hay cần nói về cả câu chuyện.','Nghĩ xem truyện kể về việc gì từ đầu đến cuối.',{passage:s.text.replace(/[[\]]/g,'')}));
 return steps;
}
function factText(d){
 const f=d.p(facts),gaps=[...f.text.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1].split('|'));
 return gaps.map(([right,...wrong],i)=>{let k=-1;const passage=f.title+'\n'+f.text.replace(/\[([^\]]+)\]/g,(m,w)=>{k++;return k===i?'____':k<i?w.split('|')[0]:'(…)';});
  return choice(d,'Choose the right word.',right,wrong,`Từ đúng là “${right}”.`,'Đọc nhẩm cả câu với từng từ.',{vi:'Chọn từ cho chỗ có dấu ?.',passage});});
}
function taleArt(t,i){
 const girl={hair:'brown',style:'long',top:'pink',skirt:'blue',does:'wave'},boy={hair:'black',style:'short',top:'green',trousers:'blue',does:'kite'},lady={hair:'red',style:'long',top:'orange',trousers:'grey',does:'wave'},gran={hair:'grey',style:'short',top:'purple',skirt:'brown',does:'wave',glasses:true};
 if(t.place==='park')return panel('park',[[[boy,130,150],[girl,300,160],['dog',480,330]],[[{...boy,does:'wave'},60,160],['kite',590,70],['dog',430,330]],[[lady,120,130,1.1],['kite',320,200],[{...boy,does:'wave'},380,160],['dog',560,340]]][i]);
 const man={hair:'grey',style:'short',top:'blue',trousers:'brown',does:'wave',beard:true,hat:'green'},queen={hair:'blonde',style:'long',top:'purple',skirt:'pink',does:'wave'},clown={hair:'red',style:'curly',top:'yellow',trousers:'green',does:'wave'};
 if(t.place==='farm')return panel('farm',[[[{...boy,does:'basket',scarf:'red'},200,160]],[[{...boy,does:'drink',scarf:'red'},130,160],['dog',400,310]],[[{...boy,does:'basket',scarf:'red'},100,160],[man,290,160],['dog',520,330]]][i]);
 if(t.place==='school')return panel('school',[[[queen,150,150],[clown,330,150]],[[{...clown,does:'phone'},230,150]].map(([o,x,y])=>[{...o,does:'none'},x,y]),[[queen,150,150],[{...clown,hat:'orange'},330,150]]][i]);
 return panel('beach',[[[girl,150,150],[gran,320,150],['bag',500,330]],[[{...girl,does:'run'},180,160],[gran,350,150]],[[{...boy,does:'wave'},90,160],['sandcastle',330,330,1.3],['bag',420,320],[{...girl,does:'wave'},470,150]]][i]);
}
const tale=d=>{const t=d.p(tales);return t.lines.flatMap(([text,qs],i)=>qs.map(([line,answers])=>({type:'input',prompt:line.replace('____','…'),vi:'Viết một đến ba từ để hoàn thành câu.',art:taleArt(t,i),passage:text,answers,explain:`Đáp án: “${answers[0]}”.`,hint:'Tìm trong đoạn văn câu nói cùng việc này.',retry:'Chưa đúng. Tìm lại trong đoạn văn, chép đúng chính tả.'})));};
function writeAbout(d){
 const place=d.p(['park','beach','farm','school']),list=people(d,5,place),art=crowd(place,list).draw(),[a,b,c,e]=d.shuffle([0,1,2,3,4]).map(i=>list[i]);
 const act=o=>doing[o.does][0],ways=o=>{const x=act(o),short=x.replace(/ (a|an|the|some) /,' ');return [x,he(o)+' is '+x,he(o)+"'s "+x,short];};
 const at={park:'in the park',beach:'at the beach',farm:'on a farm',school:'in a classroom'}[place];
 const free=(prompt,o,needs,model,missing)=>({type:'write',prompt,vi:'Viết một câu đầy đủ. Người lớn đọc lại cùng em nhé.',art,words:5,needs,model,missing,cues:[],explain:`Câu mẫu: “${model}”`,hint:'Viết hoa chữ đầu, có am, is hoặc are, cuối câu có dấu chấm.'});
 return [
  {type:'input',prompt:`The ${kid(a)} in the ${a.top} T-shirt is …`,vi:'Hoàn thành câu bằng một đến bốn từ.',art,answers:ways(a),explain:`Đáp án: “${act(a)}”.`,hint:'Bạn ấy đang làm gì? Dùng động từ thêm -ing.'},
  {type:'input',prompt:`The ${kid(b)} who is ${act(b)} has got a … T-shirt.`,vi:'Hoàn thành câu bằng một từ.',art,answers:[b.top],explain:`Áo màu ${b.top}.`,hint:'Tìm đúng bạn đang làm việc đó, rồi nhìn màu áo.'},
  {type:'input',prompt:`What is the ${kid(c)} in the ${c.top} T-shirt doing?`,vi:'Trả lời câu hỏi.',art,answers:ways(c),explain:`Đáp án: “${cap(he(c))}’s ${act(c)}.”`,hint:'Trả lời bằng động từ thêm -ing.'},
  {type:'input',prompt:'How many people are there in the picture?',vi:'Trả lời bằng chữ hoặc số.',art,answers:['five','5','five people','there are five','there are five people'],explain:'Có năm người: “five”.',hint:'Đếm cả người đứng phía sau.'},
  free('Write one sentence about the picture.',a,/\b(am|is|are|'s|’s|has|have|can)\b/i,`The people are ${at}.`,'Câu cần có động từ, ví dụ is, are hoặc has.'),
  free(`Write one more sentence, about the ${kid(e)} in the ${e.top} T-shirt.`,e,/\b(is|has|he|she|boy|girl)\b/i,`The ${kid(e)} in the ${e.top} T-shirt is ${act(e)}.`,'Câu cần nói về bạn ấy, ví dụ The girl …, She …')
 ];
}
// ---- Speaking
const hello=d=>[{type:'speak',prompt:'Hello! What’s your name? How old are you?',vi:'Nói to câu trả lời đủ ý, như đang gặp cô giám khảo.',cues:['Hello! My name’s …','I’m …'],model:['Hello! My name’s Mai.','I’m nine years old.'],say:[['Teacher','Hello! What’s your name?'],['Teacher','How old are you?']],hint:'Nói cả câu, không chỉ nói một từ.',explain:'Mỉm cười và nhìn người đang hỏi nhé.'}];
function differences(d){
 const place=d.p(['park','beach','school','farm']),list=people(d,6,place),other=list.map(o=>({...o})),four=d.some([0,1,2,3,4,5],4),free=setting[place].filter(a=>!list.some(o=>o.does===a)),notes=[];
 const tops=['red','blue','yellow','green','orange','purple','pink','white'].filter(c=>!list.some(o=>o.top===c));
 four.forEach((i,k)=>{
  const o=other[i],was=list[i];
  if(k===0&&free.length){o.does=free[0];notes[i]=[`Here ${he(o)}’s ${doing[was.does][0]}, but here ${he(o)}’s ${doing[o.does][0]}.`];}
  else if(k===1&&!o.hat){o.hat='red';notes[i]=[`Here the ${kid(o)} hasn’t got a hat, but here ${he(o)}’s got a red hat.`];}
  else if(k===2&&!o.scarf){o.scarf='orange'===o.top?'blue':'orange';notes[i]=[`Here the ${kid(o)} hasn’t got a scarf, but here ${he(o)}’s got a scarf.`];}
  else{const t=tops.splice(0,1)[0];o.top=t;notes[i]=[`Here the T-shirt is ${was.top}, but here it’s ${t}.`];}
 });
 const model=four.map(i=>notes[i][0]);
 return [...hello(d),{type:'multi',prompt:'Find four differences.',vi:'So hai tranh. Chạm vào bốn người khác đi ở tranh dưới.',art:crowd(place,list).draw(),scene:crowd(place,other),answer:[...four].sort(),explain:'Đủ bốn điểm khác. Giờ mình tập nói nhé.',hint:'Nhìn từng cặp: áo, mũ, khăn, rồi đến việc đang làm.',retry:'Người viền đỏ giống nhau ở cả hai tranh.'},
  {type:'speak',prompt:'Tell me about the four differences.',vi:'Nói từng điểm khác bằng mẫu: Here …, but here …',art:`<div class="st-two">${crowd(place,list).draw()}${crowd(place,other).draw()}</div>`,cues:['Here …, but here …'],model,hint:'Nói tranh trên trước, rồi thêm “but here”.',explain:'Bốn câu ngắn, rõ ràng là đủ.'}];
}
const pictureTales=[
 {title:'The birthday cake',first:'These pictures tell a story. It’s Lily’s birthday. Her mum has a big cake.',beats:['It’s Lily’s birthday. Her mum has a big cake.','The dog jumps and the cake falls down.','Lily is sad, but Mum has an idea.','They eat ice cream in the park. The dog is happy too.']},
 {title:'A wet day',first:'These pictures tell a story. Tom and Grandpa are in the park. It’s sunny.',beats:['Tom and Grandpa are in the park. It’s sunny.','Now it’s raining. They haven’t got an umbrella.','A girl gives them her umbrella.','The rain stops and they see a rainbow.']}
];
function storyArt(k,i){
 const girl={hair:'blonde',style:'long',top:'red',skirt:'blue',does:'wave'},mum={hair:'brown',style:'long',top:'green',skirt:'grey',does:'wave'},boy={hair:'black',style:'short',top:'yellow',trousers:'blue',does:'wave'},grandpa={hair:'grey',style:'short',top:'blue',trousers:'brown',does:'wave',beard:true};
 return k?panel('park',[[[boy,150,150],[grandpa,330,150]],[[{...boy,does:'run'},150,150],[{...grandpa,does:'run'},330,150],['rain',330,150]],[[girl,60,150],['umbrella',300,140,1.3],[boy,250,160],[grandpa,430,150],['rain',330,150]],[[boy,150,150],[grandpa,330,150],['rainbow',320,90]]][i]):
  panel(i<3?'school':'park',[[[girl,120,150],[mum,300,150],['cake',500,320]],[[girl,60,150],['dog',310,310],['cake',470,370]],[[girl,150,150],[mum,330,150]],[[{...girl,does:'icecream'},120,150],[{...mum,does:'icecream'},300,150],['dog',510,320]]][i]);
}
function tellStory(d){
 const k=d.n(0,1),t=pictureTales[k];
 return [inOrder(d,'Put the story in order.',t.beats.map((text,i)=>({text,art:storyArt(k,i)})),'Xếp đúng rồi. Giờ em kể lại truyện nhé.','Tranh đầu giới thiệu người và nơi chốn. Tranh cuối thường là kết thúc vui.',{vi:'Chạm các tranh theo thứ tự câu chuyện.'}),
  ...[1,2,3].map(i=>({type:'speak',prompt:i===1?'Now you tell the story.':'What happens next?',vi:'Kể một, hai câu về tranh này.',art:storyArt(k,i),say:i===1?[['Teacher',t.first],['Teacher','Now you tell the story.']]:undefined,cues:['Now …','He’s … / She’s … / They’re …'],model:[t.beats[i]],hint:'Nói ai có trong tranh và họ đang làm gì.',explain:'Kể tiếp tranh sau nào.'}))];
}
const odd=d=>d.some(oddSets,4).flatMap(([a,b,c,x,why,wrong],i)=>[choice(d,'Which one is different?',pic(...x),[a,b,c].map(o=>pic(...o)),why,'Ba tranh có điểm chung. Tìm điểm chung trước.',{vi:'Chọn tranh khác với ba tranh còn lại.'}),
 i%2?{type:'speak',prompt:'Why is it different?',vi:'Nói lí do. Không có một đáp án duy nhất, miễn là hợp lí.',art:`<div class="st-row">${[a,b,c,x].map(([w,e])=>`<span><i>${e}</i>${w}</span>`).join('')}</div>`,cues:['These are …','This isn’t …'],model:why.split('. ').map(s=>s.replace(/\.?$/,'.')),hint:'Nói điểm chung của ba tranh trước.',explain:'Nói được lí do là đạt.'}:
 choice(d,'Why? The other three …',why.split('. ')[0]+'.',wrong,why,'Câu đúng phải hợp với cả ba tranh còn lại.',{art:`<div class="st-row">${[a,b,c].map(([w,e])=>`<span><i>${e}</i>${w}</span>`).join('')}</div>`})]);
const personal=d=>d.some(questions,4).map(([q,cues,model])=>({type:'speak',prompt:q,vi:'Trả lời bằng hai, ba câu.',say:[['Teacher',q]],cues,model,hint:'Trả lời thật về em. Quên từ thì nói cách khác, đừng dừng lại lâu.',explain:'Nói thêm một chi tiết nữa thì càng hay.'}));

const part=(name,note,art,build)=>({name,note,art,build});
export const movers={id:'movers',title:'Trạm Movers 15 khiên',kicker:'Luyện đủ Nghe, Đọc và Viết, Nói theo cấu trúc bài thi A1 Movers.',look:'movers',token:icon('shield'),tokenName:'khiên',
 groups:[{name:'Nghe',from:0,to:5},{name:'Đọc và Viết',from:5,to:11},{name:'Nói',from:11,to:15}],
 exams:[{name:'Thi thử Nghe',parts:[0,1,2,3,4],take:3},{name:'Thi thử Đọc và Viết',parts:[5,6,7,8,9,10],take:3},null].filter(Boolean),
 foot:'Khiên trong trò chơi là huy hiệu luyện tập, không phải kết quả của Cambridge. Đề do Làng Trạng tự soạn.',
 stages:[
  part('Nghe 1 · Ai là ai?','Nối tên với người trong tranh','👂',drawLines),
  part('Nghe 2 · Điền phiếu','Viết từ, số, tên đánh vần','📋',form),
  part('Nghe 3 · Đi đâu thế?','Nối người với tranh','🧭',matchPictures),
  part('Nghe 4 · Chọn tranh','Ba tranh, một tranh đúng','🖼️',tick),
  part('Nghe 5 · Tô màu','Nghe vị trí, màu và chữ','🎨',colour),
  part('Đọc 1 · Từ và nghĩa','Đọc lời tả, chép đúng từ','🔤',definitions),
  part('Đọc 2 · Đáp lời','Chọn câu trả lời hợp','💬',talk),
  part('Đọc 3 · Truyện có ô trống','Điền từ và đặt tên truyện','📖',gapStory),
  part('Đọc 4 · Bài khoa học nhỏ','Chọn từ đúng ngữ pháp','🐬',factText),
  part('Đọc 5 · Truyện ba tranh','Viết một đến ba từ','✏️',tale),
  part('Viết 6 · Tả tranh','Hoàn thành câu, tự viết câu','📝',writeAbout),
  part('Nói 1 · Tìm điểm khác','Chào hỏi và so hai tranh','🔍',differences),
  part('Nói 2 · Kể chuyện tranh','Bốn tranh, một câu chuyện','🎭',tellStory),
  part('Nói 3 · Tranh nào khác?','Tìm và nói lí do','🧩',odd),
  part('Nói 4 · Về em','Bạn bè, trường, cuối tuần','🙋',personal)
 ]};
export {dice};
