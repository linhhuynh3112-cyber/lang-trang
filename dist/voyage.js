import {questions} from './extra-grade4.js';

export const routes=[
 ['Sen hồng','Tiếng Việt','Đàn đom đóm lạc đường. Cùng Trâu Trắng thắp đèn dẫn các bạn về nhé!'],
 ['Cá chép','Toán','Cá Chép cần một ngọn đèn để tìm lối qua chân cầu.'],
 ['Cánh én','Tiếng Anh','Én Nhỏ mang thư từ phương xa. Hãy soi sáng bến đò cho bạn!'],
 ['Trăng rằm','Khám phá','Tìm ánh trăng cho đèn cuối bến, rồi đưa cả đoàn về sân làng!']
];
const rand=n=>Math.floor(Math.random()*n);
function shuffle(values){
 const a=values.slice();
 for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[j],a[i]]=[a[i],a[j]];}
 return a;
}
export function voyage(i,previous){
 const pool=questions.filter(q=>i===3?!routes.slice(0,3).some(r=>r[1]===q.subject):q.subject===routes[i][1]);
 const q=shuffle(pool.filter(q=>q.id!==previous))[0];
 const count=i<2?2:3,base=[1,6,10,15][i];
 const numbers=shuffle(Array.from({length:9},(_,k)=>base+k)).slice(0,6);
 const goal=numbers.slice(0,count).reduce((a,b)=>a+b,0);
 return {i,count,goal,numbers:shuffle(numbers),gap:2+rand(3),offset:1+rand(3),q,answers:shuffle(q.choices)};
}
export function canFinish(nums,left,total){
 if(left<=0)return left===0&&total===0;
 return nums.some((n,i)=>canFinish(nums.slice(i+1),left-1,total-n));
}
