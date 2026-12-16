// Toán 4 Kết nối tri thức, tập một. Tình huống đổi bờ là vận dụng tự soạn.
export const unit={grade:4,subject:'math',skills:[{lesson:4,id:'m-perimeter'},{lesson:36,id:'m-area'}]};
export const hamlets=[
 ['Bờ Suối','bắc cầu cho cò con','Cò con qua cầu về với mẹ.'],
 ['Xóm Cau','làm bè chở mạ','Bè mạ đã đến kịp ngày cấy.'],
 ['Đồi Gió','dựng chòi trú mưa','Cò mẹ che mưa cho đàn con dưới chòi.'],
 ['Vườn Tre','làm diều gọi bạn','Diều lên! Đàn cò đã tìm thấy nhau.']
];
export const area=([x,y])=>x*y;
export const fence=([x,y])=>2*(x+y);
export function season(id,round){
 const start=[[6,2],[8,2],[8,3],[9,2]][(round+id)%4];
 const sum=start[0]+start[1];
 return {start,goal:Math.floor(sum/2)*Math.ceil(sum/2),tiles:area(start),bamboo:fence(start)};
}
export function fits(q,p,step){
 return step===0?fence(p)===q.bamboo&&area(p)===q.goal:area(p)===q.tiles&&fence(p)<q.bamboo;
}
export function valid(q,p,step){
 return Array.isArray(p)&&p.length===2&&p.every((v,i)=>Number.isInteger(v)&&v>=1&&v<=[9,6][i])
  &&(step!==0||fence(p)===q.bamboo);
}
export function begin(id,round=0){
 return {round,step:0,plot:season(id,round).start,last:null};
}
export function restore(id,raw){
 try{
  const s=JSON.parse(raw);
  if([0,1,2,3].includes(s.round)&&[0,1,2,3].includes(s.step)){
   const q=season(id,s.round);
   if(valid(q,s.plot,s.step)&&(s.step<2||fits(q,s.plot,1))&&
    (s.last===null||(s.step<2&&valid(q,s.last,s.step))))return s;
  }
 }catch{/* Chỉ bỏ lượt không đọc được, giữ dấu từng xóm. */}
 return begin(id);
}
