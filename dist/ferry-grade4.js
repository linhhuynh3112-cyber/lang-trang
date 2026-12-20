// Ngữ liệu tự soạn. Mỗi vé gồm hai trạng ngữ và một nòng cốt câu.
export const lesson={grade:4,subject:'vi',unit:13,pages:[57,58],skills:['vi-time','vi-place']};
export const times=['Sáng','Trưa','Chiều','Tối'];
export const piers=['Gốc đa','Hồ sen','Sân đình'];
export const fairs=['Hội trống','Hội sao','Hội diều','Hội quạt'];
export const gifts=['Trống hội','Đèn sao','Diều sáo','Quạt hoa'];
export const reasons=['Mưa to, hội lùi giờ','Cầu trơn, hội đổi bến'];
export const questions=['Khi nào?','Ở đâu?'];
const when=[
 ['Sáng sớm','Lúc bình minh','Khi mặt trời vừa mọc'],
 ['Giữa trưa','Đúng giữa trưa','Vào buổi trưa'],
 ['Chiều nay','Lúc xế chiều','Vào buổi chiều'],
 ['Tối nay','Khi trời đã tối','Vào buổi tối']
];
const where=[
 ['Dưới gốc đa','Bên cây đa cổ thụ','Dưới tán đa'],
 ['Bên hồ sen','Ven đầm sen','Bên hồ đầy hoa sen'],
 ['Trên sân đình','Giữa sân đình','Ở sân đình']
];
const shows=['đội trống mở hội','đoàn rước thắp đèn','cả làng thả diều','đội múa xòe quạt'];
const friends=['Na mang trống tới','Tí cầm đèn đợi đò','Lan ôm diều đợi đò','Na cầm quạt chờ đò'];
// Ba giờ, ba bến, yếu tố thay đổi (0 giờ, 1 bến), giá trị mới.
const trips=[
 [[0,1,2, 0,1,2, 1,0],[0,1,2, 2,0,1, 0,3],[0,2,3, 1,2,0, 1,2]],
 [[0,2,3, 2,1,0, 1,1],[1,2,3, 0,2,1, 1,0],[0,1,2, 1,0,2, 0,3]],
 [[0,1,2, 1,2,0, 1,2],[0,1,2, 0,1,2, 1,1],[0,1,2, 2,0,1, 1,0]],
 [[0,1,2, 2,0,1, 0,3],[0,2,3, 1,2,0, 1,2],[1,2,3, 0,1,2, 1,1]]
];
export const rounds=trips[0].length;
export function itinerary(id,round){
 const values=trips[id][round],change=values[6];
 const people=[[1,0],[2,1],[3,2],[1,3]];
 const passengers=[people[id],people[(id+1+round%2)%4]];
 if(passengers[1][0]===passengers[0][0])passengers[1]=people[1];
 const legs=[0,1,2,3].map(i=>{
  const j=Math.min(i,2),goal=[values[j],values[j+3]];
  if(i===3)goal[change]=values[7];
  const v=(round+i+id)%3;
  const words=[when[goal[0]][v],where[goal[1]][v],i<2?friends[passengers[i][1]]:shows[id]];
  const order=(round+Number(i>1)+id)%2?[1,0,2]:[0,1,2];
  const second=order[1];
  words[second]=words[second][0].toLowerCase()+words[second].slice(1);
  const ask=i===3?change:(Number(i===1)+Math.floor(round/2)+Math.floor(id/2))%2;
  return {words,order,ask,goal};
 });
 return {legs,passengers,change};
}

// Đọc ngược từ cảnh lên đò. Dùng cách nói khác và đổi vị trí của hai trạng ngữ.
export function recollect(id,round,q){
 const which=(Math.floor(id/2)+round)%2;
 const pool=q.legs.slice(0,2).flatMap(({goal},i)=>{
  const variant=(id+round+i+1)%3;
  return [when[goal[0]][variant],where[goal[1]][variant]];
 });
 const first=q.legs[which].order[1];
 const answer=[which*2+first,which*2+1-first];
 const deck=[[3,0,1,2],[2,1,3,0],[1,2,0,3],[0,3,2,1]][(id+round)%4];
 return {which,pool,answer,deck,subject:q.legs[which].words[2]};
}
