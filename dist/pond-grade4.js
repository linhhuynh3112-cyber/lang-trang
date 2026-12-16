// Toán 4, tập hai, bài 46. Tìm đàn đến là phần vận dụng ngược.
export const unit={grade:4,subject:'math',lesson:46,skill:'m-average'};
export const beds=[
 ['Cầu tre','Ếch Cốm cần soi lối qua cầu.','Cốm qua cầu, gọi cả nhà tới nghe mưa.'],
 ['Bến sách','Mầm tìm sách rơi bên bờ.','Mầm tìm thấy cuốn truyện cho em.'],
 ['Vạt lúa','Cò con lạc mẹ lúc sẩm tối.','Cò mẹ nhận ra tiếng con bên ruộng.'],
 ['Đầm sen','Vừng tìm đường ra sân hội.','Vừng đánh trống, cả đầm cùng hát.']
];
export const sum=a=>a.reduce((x,y)=>x+y,0);
export function puzzle(id,round){
 const mean=3+(id*3+round)%4;
 const delta=[[2,0,-2],[-2,1,1],[1,2,-3],[-1,-2,3]][(id+round)%4];
 const shift=Math.floor(round/4);
 const start=delta.map((_,i)=>mean+delta[(i+shift)%3]);
 const next=mean+(mean<=4?1:-1);
 const incoming=4*next-sum(start);
 return {mean,next,start,incoming};
}
export const begin=(round=0)=>({round,step:0,moves:[]});
export function board(q,s){
 const a=s.step<2?q.start.slice():Array(3).fill(q.mean);
 if(s.step>=3)a.push(q.incoming);
 for(const [i,j] of s.moves){
  if(i===j||!a[i]||a[j]===undefined||a[j]>=10)throw Error('Nước đi không hợp lệ');
  a[i]--;a[j]++;
 }
 return a;
}
export function restore(id,raw){
 try{
  const {round,step,moves}=JSON.parse(raw);
  if(!Number.isInteger(round)||round<0||round>=12||![0,1,2,3,4].includes(step))return begin();
  if(!Array.isArray(moves)||(!(step%2)&&step!==4&&moves.length))return begin();
  if(!moves.every(m=>Array.isArray(m)&&m.length===2&&m.every(Number.isInteger)))return begin();
  const s={round,step,moves},a=board(puzzle(id,round),s);
  if((step===4||step===2)!==a.every(n=>n===a[0]))return begin();
  return s;
 }catch{return begin();}
}
export function predict(q,s,n){
 const extra=s.step===0?n*3-sum(q.start):sum(q.start)+n-q.next*4;
 if(extra&&s.step===0)return 'Mỗi lá '+n+' con thì cần '+(3*n)+' con. Đầm có '+sum(q.start)+' con. Thử số '+(extra>0?'bé':'lớn')+' hơn.';
 if(extra)return 'Đón '+n+' con thì có '+(sum(q.start)+n)+' con. So với '+q.next*4+' con cần có, '+(extra>0?'thừa ':'thiếu ')+Math.abs(extra)+' con.';
 s.step++;return '';
}
export function move(q,s,i,j){
 const a=board(q,s);
 if(![1,3].includes(s.step)||i===j||!a[i]||a[j]===undefined||a[j]>=10)return false;
 s.moves.push([i,j]);
 a[i]--;a[j]++;
 if(a.every(n=>n===a[0])){
  s.step++;
  if(s.step===2)s.moves=[];
 }
 return true;
}
