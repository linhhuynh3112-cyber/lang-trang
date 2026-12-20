// Câu tự soạn, Tiếng Việt 4 Kết nối tri thức tập hai, Bài 3 tr.18.
export const lesson={grade:4,subject:'vi',unit:3,skills:['vi-subject','vi-predicate']};
export const people=['Mầm','Bé Na','Bạn áo xanh','Cô bé đội nón'];
export const actions=['đánh trống mở hội','rước đèn ông sao','thả diều sáo','múa quạt'];
export const roles=['bạn Mầm','bạn tên Na','bạn mặc áo xanh','bạn đội nón lá'];
export const wishes=['gọi hội bằng tiếng trống','soi đường bằng ánh sao','đưa cánh sáo lên trời','xòe cánh quạt như hoa'];
export const endings=['Tiếng trống gọi cả làng ra sân.','Đường về nhà sáng lung linh.','Tiếng sáo ngân trên đồng.','Cánh hoa nở giữa sân đình.'];
export const streets=['Phố Cốm','Ngõ Trà','Bến Đò','Phố Hội'];
// Người, việc, người mới, việc mới, phần đổi trước (0 là chủ ngữ).
const scores=[
 [[0,2,1,3,0],[3,1,2,0,1],[1,3,3,2,0]],
 [[1,1,3,2,1],[2,0,0,3,0],[0,2,1,1,1]],
 [[2,3,0,1,0],[1,2,3,0,1],[3,0,2,3,0]],
 [[3,0,2,1,1],[0,3,1,2,0],[2,1,0,0,1]]
];
export function script(id,round){
 const [who,what,next,task,first]=scores[id][round];
 return {scenes:[[who,what],first?[who,task]:[next,what],[next,task]],first};
}
