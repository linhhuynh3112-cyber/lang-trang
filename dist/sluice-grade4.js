// Toán 4 Kết nối tri thức tập một Bài 2 tr.9. Ba đáy bằng nhau, số đo theo dm.
export const villages=[
 ['Xóm Dừa','Ghe chở dừa chờ qua bến.','Mạ mới cấy đang khát.'],
 ['Cồn Én','Ghe đưa bạn nhỏ tới lớp.','Ruộng lúa sắp trổ bông.'],
 ['Bãi Bồi','Ghe mang tre sửa cầu.','Lúa non cần thêm nước.'],
 ['Rạch Sen','Ghe đưa đèn về hội.','Cánh đồng sắp khô.']
];
export function plan(id,round){
 const field=id>=4,place=id%4;
 const [name,boat,rice]=villages[place];
 const k=(place+round)%4;
 const triple=(a,b)=>[a,21-a-b,b];
 const initial=triple(6+k%2,6+Math.floor(k/2));
 const first=triple(9+k%2,4+Math.floor(k/2));
 const before=triple([5,6,4,5][k],8+k%2);
 const change=[1+k%2,0,2+Math.floor(k/2)];
 if(field){first.reverse();before.reverse();change.reverse();}
 // Dự báo chỉ tác động hai khoang ngoài. Kho giữa có mái che.
 if((round+place+Number(field))%2)change.forEach((v,i)=>change[i]=-v);
 const final=before.map((v,i)=>v+change[i]);
 return {name,place,field,initial,first,change,final,stories:field?[rice,boat]:[boat,rice]};
}
