import {bookReference} from './grade4-pages.js';
import {SKILLS} from './questions.js';

// M1/M2/V1/V2 are historical grouping keys, never evidence of a textbook page.
export const learningSources=Object.freeze({
 school:'https://vbpl.moj.gov.vn/bogiaoducdaotao/Pages/vbpq-toanvan.aspx?ItemID=146721',
 movers:'https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/movers/preparation/'
});
const groupCodes={
 math:{'Số và phép tính':'add subtract multiply divide place round sum-diff order average fraction-read fraction-compare fraction-add fraction-multiply',
  'Hình học và đo lường':'area unit angles perimeter','Đọc dữ liệu':'sequence'},
 vi:{'Từ và câu':'noun proper verb adj subject predicate time place purpose reason','Biện pháp và dấu câu':'personification quotes dash parentheses',
  'Đọc hiểu':'reading topic'},
 en:{'Từ vựng':'vocabulary meaning','Mẫu câu và ngữ pháp':'present continuous past comparative superlative how-many can before-after need'}
};
export const coverageGaps={
 math:'Còn thiếu một số dạng hình học, thống kê và xác suất. Phần phân số chưa có phép trừ và phép chia.',
 vi:'Cần bổ sung viết đoạn, đọc nhiều thể loại, nói và nghe. Đoạn đọc tự soạn chỉ luyện tìm chi tiết và suy luận ngắn.',
 en:'Tham khảo A1 Movers; chưa đối chiếu Tiếng Anh 4 theo bộ sách và chưa đủ nghe, nói, đọc, viết.'
};
export function learningCoverage(subject){
 const prefix=subject==='math'?'m':subject;
 const groups=groupCodes[subject];if(!groups)return [];
 const lookup=new Map(Object.entries(groups).flatMap(([group,ids])=>ids.split(' ').map(id=>[prefix+'-'+id,group])));
 return SKILLS[subject].map(({id,name,source,rank})=>{
  const reference=bookReference(id);
  return {id,name,group:lookup.get(id)||'Chưa phân nhóm',reference,lesson:reference?.lesson??null,
   source,rank,difficulties:['Cơ bản','Nâng cao'],
   evidence:reference?'Đã đối chiếu kỹ năng · '+reference.label:
    subject==='en'?'A1 Movers · tham khảo':'Bài tự biên soạn · chưa đối chiếu bài/trang'};
 });
}
