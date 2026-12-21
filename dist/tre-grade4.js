// Bài 2, Toán 4 tập một. Mỗi bộ gồm mốc đầu, ba độ dài và độ dịch trụ.
export const topic={grade:4,subject:'math',unit:2,pages:[9],skills:['m-add','m-subtract']};
export const routes=[
 ['Đồi chè','Lan','hạt giống','vườn chè xanh lá',[[2,4,3,5,1,2],[6,5,4,3,0,-2]]],
 ['Bến sen','Tí','hoa đăng','sen hồng sáng bến',[[5,3,5,4,0,2],[3,4,5,3,1,-2]]],
 ['Xóm gốm','Mực','ngói đỏ','nhà kho có mái',[[7,6,3,5,0,-1],[4,3,6,5,1,-1]]],
 ['Bản Mây','Mầm','cờ hội','cờ bay trên bản',[[8,5,6,4,1,-2],[2,4,5,6,0,2]]]
];
export function request(id,variant,second){
 const [name,who,gift,end,sets]=routes[id];
 const [offset,x,y,z,joint,shift]=sets[variant];
 const total=x+y+z,base=offset+(second?5:0);
 const marks=[base,base+x,base+x+y,base+total];
 if(second)marks[joint+1]+=shift;
 return {name,who,gift,end,total,marks,joint,ask:(id+variant+1)%3};
}
