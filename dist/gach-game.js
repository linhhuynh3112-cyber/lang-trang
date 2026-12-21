import {garden} from './gach-grade4.js';
export const shapes=[[2,1],[1,2],[2,2]];
export const fresh=(variant=0,won=false)=>({variant,won,values:['','',''],cut:0,tiles:[],phase:0});
export const lake=(q,i)=>i%q.w>=q.x&&i%q.w<q.x+q.pw&&Math.floor(i/q.w)>=q.y&&Math.floor(i/q.w)<q.y+q.ph;
export function check(q,[a,b,c]){
 if(+a!==q.w)return [0,'Ngang tính từ '+q.left+' đến '+(q.left+q.w)+' m. Lấy mốc cuối trừ mốc đầu.'];
 if(+b!==q.h)return [1,'Dọc tính từ '+q.top+' đến '+(q.top+q.h)+' m. Đừng tính từ 0.'];
 if(+c!==q.answer){
  const tip=q.label==='dm²'&&+c===q.area?'Em đã có m². Mỗi m² bằng 100 dm².':
   'Lấy '+q.w+' × '+q.h+' trừ '+q.pond+' m² hồ.'+(q.label==='dm²'?' Đổi sang dm².':'');
  return [2,tip];
 }
 return null;
}
export function cells(q,[i,k]){
 const [w,h]=shapes[k];
 if(i<0||i%q.w+w>q.w||Math.floor(i/q.w)+h>q.h)return [];
 return Array.from({length:w*h},(_,j)=>i+j%w+q.w*Math.floor(j/w));
}
export function place(q,tiles,tile){
 const a=cells(q,tile);
 if(!a.length)return 'Gạch vượt bờ sân. Xoay hoặc chọn góc khác.';
 if(a.some(i=>lake(q,i)))return 'Chừa hồ cho cá bơi. Thử xoay gạch nhé!';
 if(tiles.some(t=>cells(q,t).some(i=>a.includes(i))))return 'Hai viên chồng nhau. Chạm viên đã lát để nhấc.';
 return '';
}
export const covered=(q,tiles)=>tiles.flatMap(t=>cells(q,t)).length;
// Tìm một cách đi tiếp từ ô trống đầu tiên. Không thay phần đã lát.
export function path(q,tiles){
 const full=new Set(tiles.flatMap(t=>cells(q,t)));
 let i=0;
 while(i<q.w*q.h&&(full.has(i)||lake(q,i)))i++;
 if(i===q.w*q.h)return [];
 for(const k of [0,1]){
  const t=[i,k];
  if(place(q,tiles,t))continue;
  const rest=path(q,[...tiles,t]);
  if(rest)return [t,...rest];
 }
 return null;
}
export function restore(raw,id){
 try{
  const s=JSON.parse(raw);
  if(![0,1].includes(s.variant)||typeof s.won!=='boolean'||![0,1,2].includes(s.phase)||![0,1,2].includes(s.cut))return fresh();
  const q=garden(id,s.variant);
  if(!Array.isArray(s.values)||s.values.length!==3||s.values.some(v=>typeof v!=='string'||!/^[0-9]{0,4}$/.test(v)))return fresh();
  if(s.phase&&check(q,s.values))return fresh();
  if(!Array.isArray(s.tiles)||(!s.phase&&s.tiles.length))return fresh();
  const seen=[];
  for(const t of s.tiles){
   if(!Array.isArray(t)||t.length!==2||!Number.isInteger(t[0])||![0,1,2].includes(t[1])||place(q,seen,t))return fresh();
   seen.push(t);
  }
  if(s.phase===2&&(!s.won||covered(q,seen)!==q.area))return fresh();
  return s;
 }catch{return fresh()}
}

// Ưu tiên tìm một viên duy nhất cần tháo. Nếu không có,
// gợi ý nhấc viên gần nhất rồi xét lại ở lần hỏi sau.
export function guide(q,tiles){
 const rest=path(q,tiles);
 if(rest)return rest.length?{put:rest[0]}:null;
 for(let j=tiles.length-1;j>=0;j--){
  if(path(q,tiles.filter((_,i)=>i!==j)))return {lift:tiles[j]};
 }
 return {lift:tiles.at(-1)};
}
