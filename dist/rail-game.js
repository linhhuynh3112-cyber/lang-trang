export const begin=()=>({path:0,first:null,step:'plan',digits:''});
export const side=(path,i)=>(path>>i)&1;
export const values=(q,path)=>q.tracks.map((pair,i)=>pair[side(path,i)]);
export function amount(q,path){
 const [a,b,c]=values(q,path);
 return q.grouped?(a+b)*c:a+b*c;
}
export function formula(q,path){
 const [a,b,c]=values(q,path);
 return q.grouped?`(${a} + ${b}) × ${c}`:`${a} + ${b} × ${c}`;
}
export function restore(q,raw){
 try{
  const {path,first,step,digits}=JSON.parse(raw);
  const valid=n=>Number.isInteger(n)&&n>=0&&n<8;
  if(!valid(path)||!['plan','part','count','stop','won'].includes(step)||
    typeof digits!=='string'||!/^[0-9]{0,2}$/.test(digits)||(!['part','count'].includes(step)&&digits))return begin();
  if(first!==null&&(!valid(first)||amount(q,first)!==q.target))return begin();
  if(step==='stop'&&first!==path)return begin();
  if(step!=='stop'&&first!==null&&side(first,q.gate)===side(path,q.gate))return begin();
  if(step==='won'&&(first===null||amount(q,path)!==q.target))return begin();
  return {path,first,step,digits};
 }catch{return begin();}
}
export function move(q,s,k){
 if(s.step==='won')return '';
 if(s.step==='stop'){
  if(k==='detour'){s.path^=1<<q.gate;s.step='plan';}
  return '';
 }
 if(/^r[0-2]$/.test(k)){
  const i=+k[1];
  if(s.first!==null&&i===q.gate)return 'Nhánh cũ đang sửa. Hãy đổi ghi khác.';
  s.path^=1<<i;s.step='plan';s.digits='';
 }else if(s.step==='plan'){
  if(!['add','mul'].includes(k))return '';
  if((k==='add')!==q.grouped)return q.grouped?
   'Mỗi túi có hai màu thư. Cộng trong ngoặc để biết một túi có bao nhiêu thư.':
   'Thư lẻ chỉ tính một lần. Nhân số thư mỗi túi với số túi trước.';
  s.step='part';
 }else if(/^[0-9]$/.test(k)){
  if(s.digits.length===2)return 'Gỡ chữ số cuối trước khi nhập lại.';
  s.digits+=k;
 }else if(k==='erase')s.digits=s.digits.slice(0,-1);
 else if(k==='send'){
  const [a,b,c]=values(q,s.path),n=amount(q,s.path);
  if(s.step==='part'){
   if(!s.digits)return 'Nhập kết quả phép tính đầu tiên.';
   const expected=q.grouped?a+b:b*c;
   if(+s.digits!==expected){
    const compare=+s.digits<expected?'Còn thiếu. ':'Thừa rồi. ';
    return compare+(q.grouped?'Chỉ cộng hai màu trong một túi.':'Đếm các túi, chưa tính thư lẻ.');
   }
   s.digits='';s.step='count';return '';
  }
  if(!s.digits)return 'Nhập tổng số thư trên tàu.';
  if(+s.digits!==n)return q.grouped?
   `Một túi có ${a+b} thư. Nhân với ${c} túi nhé.`:
   `Trong các túi có ${b*c} thư. Cộng thêm ${a} thư lẻ nhé.`;
  s.digits='';
  if(n!==q.target){
   s.step='plan';
   return `Tính đúng ${n} thư, còn ${n<q.target?'thiếu':'thừa'} ${Math.abs(q.target-n)}. Đổi đường ray nhé.`;
  }
  if(s.first===null){s.first=s.path;s.step='stop';}
  else s.step='won';
 }
 return '';
}
