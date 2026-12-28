import {bookReference} from './grade4-pages.js';
import {SKILLS} from './questions.js';

// M1/M2/V1/V2 are historical grouping keys, never evidence of a textbook page.
export const learningSources=Object.freeze({
 school:'https://vbpl.moj.gov.vn/bogiaoducdaotao/Pages/vbpq-toanvan.aspx?ItemID=146721',
 movers:'https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/movers/preparation/'
});
const groupCodes={
 math:{'Số và phép tính':'add subtract multiply divide place round sum-diff order average fraction-read fraction-compare fraction-add fraction-multiply properties powers distribute two-digit divide-two estimate unit-rate fraction-division fraction-equal fraction-simplify fraction-common fraction-order fraction-sum fraction-subtract fraction-divide fraction-of',
  'Hình học và đo lường':'area unit angles perimeter','Đọc dữ liệu':'sequence chart event'},
 vi:{'Từ và câu':'noun proper verb adj subject predicate time place purpose reason sentence main-parts adverbial means org-name word-choice','Biện pháp và dấu câu':'personification quotes dash parentheses punctuation',
  'Đọc hiểu':'reading topic'},
 en:{'Từ vựng':'vocabulary meaning','Mẫu câu và ngữ pháp':'present continuous past comparative superlative how-many can before-after need relative must when adverb joining give','Bước sang A2 Flyers':'going-to past-continuous perfect should if senses'}
};
export const coverageGaps={
 math:'Phần học kì 2 bám các bài 38 đến 65 của tập 2. Còn thiếu một số dạng hình học của học kì 1.',
 vi:'Phần học kì 2 bám các bài luyện từ và câu của tập 2. Viết đoạn văn, nói và nghe cần thầy cô hoặc người lớn cùng luyện.',
 en:'Tham khảo cấu trúc A1 Movers và ngữ pháp nền của A2 Flyers. Chưa đối chiếu Tiếng Anh 4 theo bộ sách.'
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
