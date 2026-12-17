export const weights=[10,5,1];
export const limits=[5,2,5];
export const mass=w=>w.reduce((sum,n,i)=>sum+n*weights[i],0);
export const packed=(q,s)=>q.net+s.ids.reduce((sum,i)=>sum+q.bags[i],0);
export const begin=(round=0)=>({round,stage:0,w:[0,0,0],digits:'',ids:[]});
export function restore(raw,lesson){
 try{
  const s=JSON.parse(raw);
  const {round,stage,w,digits,ids}=s;
  if(![0,1].includes(round)||![0,1,2,3].includes(stage))return begin();
  const q=lesson(round);
  if(!Array.isArray(w)||w.length!==3||!w.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=limits[i])||
     typeof digits!=='string'||!/^\d{0,2}$/.test(digits)||!Array.isArray(ids)||
     ids.length>q.slots||new Set(ids).size!==ids.length||!ids.every(i=>Number.isInteger(i)&&i>=0&&i<q.bags.length)||
     (stage>0&&mass(w)!==q.net+q.tare)||(!stage&&digits)||(stage<2&&ids.length)||
     (stage>=2&&Number(digits)!==q.net)||(stage===3&&(ids.length!==q.slots||packed(q,s)!==q.tens*10)))return begin();
  return {round,stage,w,digits,ids};
 }catch{return begin();}
}
// Every move is local to the selected weight, digit or parcel.
export function move(q,s,k){
 const {stage,w,digits,ids}=s;
 const i=Number(k.slice(1));
 const delta=mass(w)-q.net-q.tare;
 if(stage===0){
  if(/^[ap][012]$/.test(k)){
   const n=w[i]+(k[0]==='a'?1:-1);
   if(n<0)return 'Chưa có quả loại này để lấy xuống.';
   if(n>limits[i])return 'Hết quả loại này. Em thử ghép các quả khác nhé.';
   w[i]=n;
  }else if(k==='check'){
   if(delta)return delta>0?'Đĩa phải nặng hơn. Lấy bớt quả cân.':'Sọt còn nặng hơn. Thêm quả cân bên phải.';
   s.stage++;
  }
 }else if(stage===1){
  if(/^d[0-9]$/.test(k)){
   if(digits.length===2)return 'Gỡ bớt chữ số trước khi viết tiếp.';
   s.digits+=i;
  }else if(k==='erase')s.digits=digits.slice(0,-1);
  else if(k==='check'){
   if(!digits)return 'Điền số kg hàng, không tính sọt.';
   if(+digits===q.net+q.tare)return 'Em vừa tính cả sọt. Trừ khối lượng sọt rỗng nhé.';
   if(+digits!==q.net)return 'Hàng cộng sọt đang '+(+digits>q.net?'nặng':'nhẹ')+' hơn quả cân. Nhớ 1 yến bằng 10 kg.';
   s.stage++;
  }
 }else if(stage===2){
  if(/^b[0-5]$/.test(k)){
   if(ids.includes(i))s.ids=ids.filter(x=>x!==i);
   else if(ids.length===q.slots)return 'Đã kín chỗ. Chạm kiện có dấu ✓ để lấy xuống.';
   else ids.push(i);
  }else if(k==='check'){
   if(ids.length<q.slots)return 'Còn '+(q.slots-ids.length)+' chỗ trống. Chọn thêm kiện.';
   const gap=packed(q,s)-q.tens*10;
   if(gap){
    const one=ids.some(i=>q.bags.some((n,j)=>!ids.includes(j)&&q.bags[i]-n===gap));
    return 'Cả chuyến '+(gap>0?'thừa ':'thiếu ')+Math.abs(gap)+' kg. '+
     (one?'Đổi một kiện lấy kiện '+(gap>0?'nhẹ':'nặng')+' hơn.':'Cần đổi ít nhất hai kiện. Thử ghép lại nhé.');
   }
   s.stage++;
  }
 }
 return '';
}
