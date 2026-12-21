import {night} from './ruoc-grade4.js';

export const fresh=(id,variant=0,won=false)=>({variant,won,path:[night(id,variant).start],values:['','',''],done:false});
export const distance=(i,j)=>Math.abs(i%5-j%5)+Math.abs(Math.floor(i/5)-Math.floor(j/5));
export function obstacle(q,path,i){
 if(!Number.isInteger(i)||i<0||i>=20||distance(path.at(-1),i)!==1)return 'Chọn ô sát đầu rồng theo hàng hoặc cột.';
 if(q.pond.includes(i))return 'Ao sâu! Men theo gạch, đừng bước xuống nước.';
 if(path.includes(i))return 'Vướng thân rồng. Lùi một bước rồi rẽ.';
 const a=path.indexOf(q.a);
 if(i===q.goal&&!path.includes(q.b))return 'Hãy thắp cả hai đèn trước khi tới trống.';
 if(i===q.b&&a<0)return 'Đèn 1 còn tối. Thắp đèn ấy trước nhé.';
 if(a>=0&&!path.includes(q.b)){
  const left=q.beat-(path.length-a);
  if(i===q.b&&left>0)return 'Tới sớm '+left+' bước. Thử một đường vòng.';
  if(left===0&&i!==q.b)return 'Hết nhịp mà chưa tới đèn 2. Lùi lại để rẽ sớm hơn.';
 }
 return '';
}
// Tìm một bước tiếp theo, kể cả khi phải lùi về chỗ rẽ gần nhất.
export function solve(q,path){
 const i=path.at(-1);
 if(i===q.goal)return path;
 const target=!path.includes(q.a)?q.a:!path.includes(q.b)?q.b:q.goal;
 for(const j of [i-5,i-1,i+1,i+5].sort((a,b)=>distance(a,target)-distance(b,target))){
  if(obstacle(q,path,j))continue;
  const p=solve(q,[...path,j]);
  if(p)return p;
 }
 return null;
}
export function hint(q,path){
 for(let n=path.length;n>0;n--){
  const solution=solve(q,path.slice(0,n));
  if(solution)return n===path.length?{next:solution[n]}:{back:path[n-1]};
 }
}
export function lengths(q,path){
 return [path.indexOf(q.a),path.length-1-path.indexOf(q.b),path.length-1];
}
export function error(q,s){
 const answers=lengths(q,s.path);
 const k=answers.findIndex((v,i)=>String(v)!==s.values[i]);
 if(k<0)return null;
 if(k===2)return [k,'Cộng cả ba đoạn. Nhớ '+q.beat+' m giữa hai đèn.'];
 const mark=k?q.n:q.m;
 return [k,'Dây '+(k?'n':'m')+' bắt đầu ở '+mark+' m. Lấy '+(mark+answers[k])+' trừ '+mark+', đừng đếm cả hai đầu.'];
}
export function restore(id,raw){
 try{
  const {variant,won,path,values,done}=JSON.parse(raw);
  if(![0,1].includes(variant)||typeof won!=='boolean'||typeof done!=='boolean'||
    !Array.isArray(path)||!path.length||path.length>18||
    !Array.isArray(values)||values.length!==3||!values.every(v=>typeof v==='string'&&/^\d{0,2}$/.test(v)))return fresh(id);
  const q=night(id,variant);
  if(path[0]!==q.start||path.some((j,i)=>i>0&&
    (path[i-1]===q.goal||obstacle(q,path.slice(0,i),j))))return fresh(id);
  const s={variant,won,path,values,done};
  if(done&&(!won||path.at(-1)!==q.goal||error(q,s)))return fresh(id);
  return s;
 }catch{return fresh(id)}
}
