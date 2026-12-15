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
 math:'Chưa phủ đầy đủ hình học, thống kê và xác suất; chưa có bảng đối chiếu từng bài/tập đã xác minh.',
 vi:'Chưa có đủ viết đoạn, đọc nhiều thể loại, nói và nghe; chưa đối chiếu theo từng bài của bộ sách.',
 en:'Tham khảo A1 Movers; chưa đối chiếu Tiếng Anh 4 theo bộ sách và chưa đủ nghe, nói, đọc, viết.'
};
export function learningCoverage(subject){
 const prefix=subject==='math'?'m':subject;
 const groups=groupCodes[subject];if(!groups)return [];
 const lookup=new Map(Object.entries(groups).flatMap(([group,ids])=>ids.split(' ').map(id=>[prefix+'-'+id,group])));
 return SKILLS[subject].map(({id,name,source,rank})=>({id,name,group:lookup.get(id)||'Chưa phân nhóm',
  lesson:null,source,rank,difficulties:['Cơ bản','Nâng cao'],
  evidence:subject==='en'?'A1 Movers · tham khảo':'Bài tự biên soạn · chưa đối chiếu bài/trang'}));
}
