// Pure rules for the station games: build, judge and solve one step at a time.
// Steps hold plain data so a stopped turn can be rebuilt from its seed.
import {random} from './question-bank.js';

export function dice(seed){
 const r=random(seed);
 const n=(a,b)=>a+Math.floor(r()*(b-a+1));
 const p=list=>list[n(0,list.length-1)];
 const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=n(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
 const some=(list,count)=>shuffle(list).slice(0,count);
 return {n,p,shuffle,some};
}
// Options are strings or {text,art}. The first one given is right.
export function choice(d,prompt,right,wrong,explain,hint,extra={}){
 const all=[right,...wrong].map(o=>typeof o==='string'?{text:o}:o),order=d.shuffle(all.map((_,i)=>i));
 return {type:'choice',prompt,options:order.map(i=>all[i]),answer:order.indexOf(0),explain,hint,...extra};
}
export function inOrder(d,prompt,items,explain,hint,extra={}){
 const list=items.map(o=>typeof o==='string'?{text:o}:o);
 let order;do order=d.shuffle(list.map((_,i)=>i));while(order.every((v,i)=>v===i));
 return {type:'order',prompt,items:order.map(i=>list[i]),answer:list.map((_,i)=>order.indexOf(i)),explain,hint,...extra};
}
export const sorting=(d,prompt,bins,items,explain,hint,extra={})=>({type:'sort',prompt,bins:bins.map(b=>typeof b==='string'?{text:b}:b),items:extra.keep?items:d.shuffle(items),explain,hint,...extra});
export const plain=s=>String(s).normalize('NFC').toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();

export function blank(step){
 switch(step.type){
  case 'choice':return null;
  case 'input':case 'write':return '';
  case 'order':case 'multi':return [];
  case 'sort':case 'colour':return {};
  case 'chart':return step.data.map(()=>0);
  case 'cut':return step.bars.map(b=>b[1]);
  case 'balance':return [...step.start];
  case 'speak':return false;
 }
 throw Error('Thiếu dạng bước: '+step.type);
}
// A draft from another version must never open a broken step.
export function fits(step,v){
 const index=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
 switch(step.type){
  case 'choice':return v===null||index(v,step.options.length);
  case 'input':case 'write':return typeof v==='string'&&v.length<400;
  case 'order':return Array.isArray(v)&&new Set(v).size===v.length&&v.every(i=>index(i,step.items.length));
  case 'multi':return Array.isArray(v)&&new Set(v).size===v.length&&v.every(i=>index(i,count(step)));
  case 'sort':return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([k,b])=>index(+k,step.items.length)&&index(b,step.bins.length));
  case 'colour':return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([k,c])=>index(+k,step.scene.spots.length)&&step.palette.some(p=>p[0]===c));
  case 'chart':return Array.isArray(v)&&v.length===step.data.length&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=step.max);
  case 'cut':return Array.isArray(v)&&v.length===step.bars.length&&v.every((n,i)=>Number.isInteger(n)&&n>0&&n<=36&&n%step.bars[i][1]===0);
  case 'balance':return Array.isArray(v)&&v.length===2&&v.every(n=>Number.isInteger(n)&&Math.abs(n)<=3);
  case 'speak':return typeof v==='boolean';
 }
 return false;
}
const count=step=>step.scene?step.scene.spots.length:step.items.length;
export const joined=(step,v)=>v.map(i=>step.items[i].text).join(' ');
const no=(why,bad=[])=>({ok:false,why,bad});
const yes={ok:true,bad:[]};
export function judge(step,v){
 switch(step.type){
  case 'choice':
   if(v===null)return no('Chọn một câu trả lời đã nhé.');
   return v===step.answer?yes:no(step.options[v].why||step.retry||'Chưa đúng. Xem lại dữ kiện rồi thử cách khác.',[v]);
  case 'input':{
   const got=plain(v);
   if(!got)return no('Viết câu trả lời vào ô trống nhé.');
   if(step.answers.some(a=>plain(a)===got))return yes;
   const near=step.answers.some(a=>oneSlip(plain(a),got));
   return no(near?'Gần đúng rồi. Soát lại từng chữ cái.':step.retry||'Chưa đúng. Đọc hoặc nghe lại một lần nữa.');
  }
  case 'write':{
   const text=v.trim(),size=text.split(/\s+/).filter(Boolean).length;
   if(size<step.words)return no('Viết thêm một chút. Câu cần ít nhất '+step.words+' từ.');
   if(!/^[A-Z]/.test(text))return no('Chữ đầu câu cần viết hoa.');
   if(!/[.!?]$/.test(text))return no('Cuối câu còn thiếu dấu chấm.');
   if(!step.needs.test(text))return no(step.missing);
   return yes;
  }
  case 'order':{
   if(v.length<step.answer.length)return no('Còn '+(step.answer.length-v.length)+' phần chưa xếp.');
   if(step.accept?step.accept.some(t=>plain(t)===plain(joined(step,v))):false)return yes;
   const at=v.findIndex((x,i)=>step.items[x].text!==step.items[step.answer[i]].text);
   return at<0?yes:no(step.retry||'Từ vị trí số '+(at+1)+' trở đi chưa đúng. Thử đổi chỗ nhé.',[at]);
  }
  case 'sort':{
   const need=step.items.length,left=need-Object.keys(v).length;
   if(left>0&&!step.spare)return no('Còn '+left+' thẻ chưa đặt.');
   const wrong=step.items.map((x,i)=>i).filter(i=>v[i]!==undefined&&v[i]!==step.items[i].bin);
   if(wrong.length)return no(step.items[wrong[0]].why||step.retry||(wrong.length===1?'Một thẻ chưa đúng chỗ.':wrong.length+' thẻ chưa đúng chỗ.')+' Thẻ viền đỏ cần xem lại.',wrong);
   return step.items.every((x,i)=>x.bin===undefined||v[i]!==undefined)?yes:no('Còn thẻ chưa đặt.');
  }
  case 'multi':{
   if(!v.length)return no('Chọn ít nhất một mục nhé.');
   if(step.groups){
    const seen=step.groups.map(()=>0);for(const i of v)seen[step.items[i].group]++;
    const many=seen.findIndex((n,i)=>n>step.groups[i].max),few=seen.findIndex((n,i)=>n<step.groups[i].min);
    if(many>=0)return no(step.groups[many].much,v.filter(i=>step.items[i].group===many));
    return few>=0?no(step.groups[few].less):yes;
   }
   const extra=v.filter(i=>!step.answer.includes(i));
   if(extra.length)return no(step.items?.[extra[0]]?.why||step.retry||'Có mục chưa đúng. Mục viền đỏ cần xem lại.',extra);
   return v.length===step.answer.length?yes:no('Đúng rồi, nhưng vẫn còn thiếu '+(step.answer.length-v.length)+' mục.');
  }
  case 'colour':{
   const want=Object.entries(step.want),done=want.filter(([i,c])=>v[i]===c).length;
   const extra=Object.keys(v).filter(i=>step.want[i]===undefined||step.want[i]!==v[i]).map(Number);
   if(extra.length)return no('Có vật tô chưa đúng lời nói. Nghe lại vị trí và màu nhé.',extra);
   return done===want.length?yes:no('Còn '+(want.length-done)+' việc trong lời nói chưa làm.');
  }
  case 'chart':{
   const bad=v.map((n,i)=>n===step.data[i]?-1:i).filter(i=>i>=0);
   return bad.length?no(bad.length+' cột chưa đúng số liệu. Đối chiếu từng cột với bảng.',bad):yes;
  }
  case 'cut':{
   const [a,b]=v;
   if(a!==b)return no('Hai thanh đang chia thành '+a+' phần và '+b+' phần. Các phần chưa bằng nhau.');
   return a===step.answer?yes:no('Đã cùng mẫu số rồi, nhưng có thể chia ít phần hơn. Tìm mẫu số nhỏ nhất nhé.');
  }
  case 'balance':{
   const [x,y]=v;
   if(x)return no('Cánh bên '+(x>0?'phải':'trái')+' đang nặng hơn.');
   return y?no(y>0?'Đuôi đang nặng hơn đầu. Uốn cánh ra phía trước.':'Đầu đang nặng hơn đuôi. Uốn cánh về phía sau.'):yes;
  }
  case 'speak':return v?yes:no('Nói to câu trả lời trước nhé.');
 }
}
export function solution(step){
 switch(step.type){
  case 'choice':return step.answer;
  case 'input':return step.answers[0];
  case 'write':return step.model;
  case 'order':return [...step.answer];
  case 'multi':return step.groups?step.groups.flatMap((g,k)=>step.items.map((x,i)=>x.group===k?i:-1).filter(i=>i>=0).slice(0,g.min)):[...step.answer];
  case 'sort':return Object.fromEntries(step.items.map((x,i)=>[i,x.bin]).filter(x=>x[1]!==undefined));
  case 'colour':return {...step.want};
  case 'chart':return [...step.data];
  case 'cut':return step.bars.map(()=>step.answer);
  case 'balance':return [0,0];
  case 'speak':return true;
 }
}
function oneSlip(a,b){
 if(a.length<4||Math.abs(a.length-b.length)>1)return false;
 let i=0,j=a.length,k=b.length;
 while(i<Math.min(j,k)&&a[i]===b[i])i++;
 while(j>i&&k>i&&a[j-1]===b[k-1]){j--;k--;}
 return j-i<2&&k-i<2;
}
// Speaking and free writing need a grown-up's ear, so they never count as marks.
export const marked=step=>step.type!=='speak'&&step.type!=='write';
export function passed(steps,first){
 const all=steps.map((s,i)=>marked(s)?first[i]:null).filter(x=>x!==null);
 return !all.length||all.filter(Boolean).length/all.length>=.7;
}
export function shields(steps,first){
 const all=steps.map((s,i)=>marked(s)?first[i]:null).filter(x=>x!==null);
 return all.length?Math.max(1,Math.round(5*all.filter(Boolean).length/all.length)):0;
}
