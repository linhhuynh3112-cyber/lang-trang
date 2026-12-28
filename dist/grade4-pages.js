// Grade 4 only. Printed pages in the supplied Kết nối tri thức volumes.
// A reference identifies a related skill, not the source of a generated item.
import {hk2Math} from './hk2-math.js';
import {hk2Vi} from './hk2-vi.js';
// Lessons of volume 2 checked against its table of contents, page not verified.
const lessonOnly=Object.fromEntries(Object.entries({...hk2Math,...hk2Vi}).map(([id,[name,lesson]])=>[id,[2,lesson,null,name]]));
const viPages={'vi-sentence':9,'vi-main-parts':42,'vi-adverbial':49,'vi-means':82,'vi-org-name':107,'vi-word-choice':114,'vi-punctuation':129};
for(const [id,page] of Object.entries(viPages))lessonOnly[id][2]=page;
const grade4Pages={
 ...lessonOnly,
 'm-add':[1,2,9,"Ôn phép cộng với số nhỏ"],
 'm-subtract':[1,2,9,"Ôn phép trừ với số nhỏ"],
 'm-multiply':[2,38,4,"Nhân với số có một chữ số"],
 'm-divide':[2,39,6,"Chia hết cho số có một chữ số"],
 'm-area':[1,36,126,"Tính diện tích mảnh đất hình chữ nhật"],
 'm-place':[1,11,37,"Giá trị chữ số theo hàng"],
 'm-round':[1,6,21,"Chỉ khớp phần làm tròn đến hàng chục"],
 'm-sum-diff':[1,25,86,"Tìm hai số khi biết tổng và hiệu"],
 'm-unit':[1,17,56,"Đổi yến, tạ sang ki-lô-gam"],
 'm-angles':[1,8,26,"Nhận dạng góc, chưa thực hành đo"],
 'm-perimeter':[1,4,16,"Công thức chu vi hình chữ nhật"],
 'm-order':[1,2,11,"Thứ tự thực hiện các phép tính"],
 'm-average':[2,46,29,"Tính trung bình cộng"],
 'm-fraction-read':[2,53,49,"Nhận biết phần của một toàn thể"],
 'm-fraction-compare':[2,58,64,"So sánh các phân số cùng mẫu"],
 'm-fraction-add':[2,60,74,"Cộng hai phân số cùng mẫu"],
 'm-fraction-multiply':[2,63,86,"Nhân hai tử số và hai mẫu số"],
 'm-sequence':[2,49,36,"Đọc và so sánh số liệu"],
 'vi-noun':[1,1,9,"Nhận ra từ gọi tên sự vật"],
 'vi-proper':[1,3,18,"Phân biệt danh từ chung và riêng"],
 'vi-verb':[1,9,41,"Nhận biết từ chỉ hoạt động"],
 'vi-adj':[1,21,94,"Nhận biết từ chỉ đặc điểm"],
 'vi-subject':[2,5,26,"Luyện tìm chủ ngữ"],
 'vi-predicate':[2,7,32,"Luyện tìm vị ngữ"],
 'vi-time':[2,13,57,"Trả lời câu hỏi Khi nào?"],
 'vi-place':[2,13,57,"Trả lời câu hỏi Ở đâu?"],
 'vi-purpose':[2,15,65,"Tìm mục đích của hoạt động"],
 'vi-personification':[1,17,78,"Nhận biết cách nhân hoá"],
 'vi-quotes':[2,19,90,"Đánh dấu lời nói trực tiếp"],
 'vi-dash':[1,27,119,"Đánh dấu lượt lời trong đối thoại"],
 'vi-reading':[2,3,17,"Tìm chi tiết và suy luận lí do nhân vật hành động"],
 'vi-topic':[1,1,10,"Tìm câu nêu ý chính của đoạn"],
 'vi-parentheses':[2,21,100,"Nhận ra phần chú thích"],
 'vi-reason':[2,15,65,"Tìm nguyên nhân của sự việc"],
};

// The catalogue shows an example. A live task must not point a child
// studying time to a page about mass, or hundreds to a task about tens.
function matchingPage(id,prompt){
 if(prompt&&id==='m-round'&&!prompt.includes('hàng chục'))return null;
 if(prompt&&id==='m-unit'){
  if(prompt.includes('m²'))return [1,18,61,'Đổi mét vuông sang đề-xi-mét vuông'];
  if(prompt.includes('giây'))return [1,19,66,'Đổi phút sang giây'];
  if(prompt.includes('giờ'))return [2,71,113,'Đổi giờ sang phút'];
  if(/ kg.* g[ .]/.test(prompt))return [1,36,125,'Đổi ki-lô-gam sang gam'];
  if(!/ (yến|tạ) /.test(prompt))return null;
 }
 return grade4Pages[id];
}

export function bookReference(id,prompt){
 const entry=matchingPage(id,prompt);
 if(!Array.isArray(entry))return null;
 const [volume,lesson,page,scope]=entry;
 return {volume,lesson,page,scope,label:`Tập ${volume} · Bài ${lesson}${page?' · trang '+page:''}`};
}

// The second term is volume 2 of each textbook. English has no volume.
export const secondTerm=id=>id.startsWith('en-')||grade4Pages[id]?.[0]===2;
