// Original reading tasks. The labels also serve as text alternatives to the drawings.
export const lesson={
 grade:4,subject:'en',skills:['en-before-after','en-how-many','en-meaning'],
 levels:['A1 Movers · tham khảo','A2 Flyers · thử sức'],
 goods:['mango','apple','banana','orange','fish','cake','flower','kite'],
 colours:['red','blue','green','yellow'],
 ports:[
  ['Bến Sen','Mực','Bày mâm quả đón thuyền sen.','Mực mời bạn trên thuyền sen cùng ăn trái cây.',[0,1,2,3]],
  ['Rạch Dừa','Mầm','Mang quà đến lớp ven sông.','Mầm chia quà cho cả lớp dưới bóng dừa.',[5,3,7,1]],
  ['Cồn Mây','Mây','Chở đồ cho bữa cơm nhà bè.','Mây dọn bữa tối, cả nhà ngồi bên cửa sổ.',[4,2,5,0]],
  ['Bến Trăng','Vừng','Đưa quà đến đêm hội.','Vừng giương cờ đón đoàn thuyền rước trăng.',[6,7,1,5]]
 ]
};
export function request(job,phase,hard){
 const [a,b,c]=job.order.map(n=>lesson.goods[n]);
 const [colour,n]=job.boats[job.target];
 const flag=lesson.colours[colour];
 const lamps=n===1?'one lamp':'two lamps';
 if(phase===2)return hard?
  'My flag is '+flag+'. My boat does not have '+(n===1?'two lamps':'one lamp')+'.':
  'Look for a '+flag+' flag and '+lamps+'.';
 if(phase===1)return hard?
  'Keep the '+[a,b,c].filter((_,i)=>i!==job.change).join(' and the ')+'. Put the '+lesson.goods[job.spare]+' in the other basket.':
  'Please replace the '+[a,b,c][job.change]+' with the '+lesson.goods[job.spare]+'.';
 if(hard)return [
  'The '+b+' goes between the '+c+' and the '+a+'. The '+c+' goes after the '+a+'.',
  'The '+c+' goes after the '+b+'. The '+a+' goes before the '+b+'.',
  'Put the '+a+' before the '+c+'. The '+b+' goes between them.',
  'The '+b+' goes in the middle. The '+c+' is not first. Where does the '+a+' go?'
 ][job.pattern];
 return [
  'First the '+a+', then the '+b+', then the '+c+'.',
  'Put the '+b+' in the middle. The '+a+' goes before it. The '+c+' goes last.',
  'The '+c+' goes last. Put the '+a+' before the '+b+'.',
  'Put the '+b+' after the '+a+' and before the '+c+'.'
 ][job.port];
}
