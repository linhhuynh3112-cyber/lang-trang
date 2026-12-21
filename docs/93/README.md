# Mục 93 · Sân gạch hoa · 0.39.0

## Phiếu trước khi sửa · 15:04 ngày 21/12/2026

Sau #182, main 91fbcf8. Trên màn kết quả Xóm gốm và Bản Mây, trẻ giao quà xong chỉ đổi đề hoặc tuyến. Chọn [LT-012](../../AUDIT_BACKLOG.md#lt-012) để thử chuyển cách đọc hai mốc từ nhịp cầu sang cả hai chiều của sân. Bài tự soạn, Toán 4 Kết nối tri thức tập một, bài 18 trang 60–62. Mỗi ô 1 m² bằng 100 dm². Tính phần còn lại và ghép hình là vận dụng thêm. Giữ nguyên làng, kho, bản đồ 3D, chương trình và phần thưởng kinh tế.

1. Trong 60 giây đầu tính từ kết quả, một chạm mở sân đúng nơi vừa giúp. Cũng mở được từ danh sách tuyến. Thấy sân, hồ, mốc thước và lý do cần lát. So cùng hồ sơ Người Trái Đất thung lũng 82, nắng, Xóm gốm 390 × 844 và Bản Mây 768 × 1024.
2. Dự đoán chiều ngang, dọc và diện tích lát trừ hồ. Sai một số chỉ sửa số đó. Đo trước và sau bằng số chiều tự đo, số thao tác chữa một viên đặt sai, phần đúng giữ lại, số cách lát. Không cho chồng, đè hồ hay vượt biên. Xoay gạch, tự nhấc riêng một viên. Lát kín làm sân mở hội và có dấu riêng. Đổi sân thử thước và đơn vị khác, không lặp thưởng.
3. Thử chạm, chuột và phím, hai khổ dọc, 844 × 390 và 1280 × 800, tải lại ngoại tuyến giữa lượt, hai thẻ, ví trống, làng mới và cũ. So bản lưu cầu và làng. Kiểm thử Node 22, danh sách ngoại tuyến, chuyển bản, đo hiệu năng, CI, [chuẩn Hội đèn trăng](../../QUALITY_STANDARDS.md#chuan-hoi-den).

Câu hỏi duyệt là trẻ có thể dùng hai hiệu để đặt đủ gạch, hiểu vì sao cần chừa hồ và đổi cách lát khi hình sân thay đổi không?

## So cùng cảnh trên codex/san-gach-93

**Giao diện trong 60 giây đầu.** Trái là 91fbcf8, phải là nhánh này. Hàng trên 390 × 844 (106%), dưới 768 × 1024 (165%). Giữ nguyên màn đầu và bản đồ. Từ Chợ nổi → Sân hội → Cầu tre chở quà, chọn Sân gạch hoa hoặc hoàn thành cầu. Ở kết quả cầu, một lần chọn Lát sân mở đúng nơi vừa giao quà. Từ 0 lên 2 chiều cần tự đo, trước khi có lưới gạch. Đây là đường đi đã biết, chưa đo thời gian trẻ tự tìm.

![Xóm gốm và Bản Mây trước và sau](cau.jpg)

**Cách chơi.** Nhập nhầm 7 m thay cho 7 − 3, sửa thành 4 mà giữ cạnh dọc. Tính cả hồ được 16, chỉ xóa chữ số cuối và thay bằng 2. Đặt viên ngang giữa hàng đầu rồi hai viên dọc. Hai góc bị kẹt. Sau Gợi ý, Enter nhấc riêng viên đầu trong một thao tác, giữ cả hai viên đặt sau. Không cần nhấc cả ba rồi đặt lại hai viên đúng.

![Đọc hai thước, trừ hồ và nhấc viên đầu](gom.jpg)

**Mỹ thuật.** Khi tải lại ngoại tuyến vẫn còn 4 m². Lát đến 10 m² rồi thử mở hội sớm. Gợi ý chọn hướng và chỉ ô còn thiếu. Đặt nốt, mở hội bằng chuột. Mèo nhảy dưới cờ, sao lóe và gạch sáng lên quanh cá bơi. Hàng dưới có hai cách lát thật cho cùng sân 12 m². Mỗi cách dùng sáu viên, đổi hướng làm thay đổi cả hoa văn và chỗ trống kế tiếp.

![Tiếp tục, mở hội và lát cách khác](hoa.jpg)

**Câu chuyện.** Sau khi Mầm nhận cờ, chuẩn bị sân đón đoàn múa. Thử đặt lên hồ, ra ngoài và chồng gạch. Bốn viên vuông chiếm 16 m² nhưng cô lập hai ô. Nhấc hai viên bên phải, giữ bên trái, lắp 2 ngang và 3 dọc. Mở lại còn đủ 18 m² và một hoa. Kết quả lưu ở sân từng nơi. Đoàn múa chưa xuất hiện trong làng 3D.

![Bản Mây và kết quả sau khi tải lại](may.jpg)

**Học tập.** Quay lại Xóm gốm, Đổi sân. Mốc 8 và 13, 2 và 6. Trừ hồ 2 m² còn 18 m². Nhập 18 vào ô dm² thấy nhắc mỗi mét vuông gồm 100 đề-xi-mét vuông. Thêm hai số 0, lát lại, vẫn một hoa. Đây là bài tự soạn khó hơn đổi đơn vị đơn lẻ vì cần hai hiệu, tích rồi hiệu diện tích. Dữ liệu ở gach-grade4.js, tách khỏi luật ghép. Trẻ vẫn có thể đếm hoặc dùng gợi ý tuần tự. Chưa có bằng chứng trẻ tự giải thích hai mốc ở sân lạ.

![Đổi kích thước, hồ và đơn vị](doi.jpg)

![Khổ ngang ở Xóm gốm và Bản Mây](ngang.jpg)

## Đo và kiểm tra

- Linux, Chromium 131, hồ sơ riêng, phím, chuột, chạm mô phỏng. Dùng Node 22.16 và máy chủ cổng 8000 với CHROMIUM theo hướng dẫn trong tools. Đã chơi Xóm gốm và Bản Mây từ cầu ở cả hai bản. Thêm thử sai, sửa, thoát ngoại tuyến và hai cách lát bằng giao diện trên nhánh.
- Gốc 482/482. Nhánh 492/492 qua `npm test`, gồm 8 sân, khôi phục sai và gợi ý. `node checks/offline.mjs --check`, gach-smoke.mjs, tre-smoke.mjs ở bốn khổ, offline-smoke.mjs chuyển bản mô phỏng ở hai khổ dọc. Kiểm tra hai thẻ thay phiên, giữ nguyên chuỗi bản lưu cầu và làng. Dấu hoa và mẫu lát chỉ ở trình duyệt, không đi theo tệp xuất làng.
- world-benchmark.mjs, cùng máy, thung lũng 82 nắng, 135%, SwiftShader, bỏ 4 lần đầu rồi lấy trung vị 9 lần vẽ đồng bộ. Chi tiết và tiết kiệm (ms) từ gốc sang nhánh ở 390 × 844 là 124,5 → 106,4 và 104,7 → 75,2. 768 × 1024 là 428,9 → 177,5 và 371,6 → 155,6. 390 × 844 giới hạn CPU 4 lần là 310,6 → 166,7 và 171,7 → 98,8. Đo riêng sân làng, không tải cảnh lát. Bản gốc chạy cùng phép đo cư dân, tải máy khác nhau. Chưa thể quy chênh lệch cho nâng cấp. Chưa thử 10 phút trên iOS và Android, pin, nhiệt, trình đọc màn hình hay học sinh. Dùng [quy trình máy thật](../../QUALITY_STANDARDS.md) khi có thiết bị.

## Phiếu duyệt

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Cổng hội, cá bơi, men hoa và mèo nhảy](hoa.jpg) | Xem trên máy thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Dọc](gom.jpg), [ngang](ngang.jpg), xoay, vùng chạm từ 44 px, phím mũi tên, Enter, Esc | Thử trình đọc |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | [Hai cách lát](hoa.jpg), [đổi sân và đơn vị](doi.jpg) | Đo mức cần gợi ý |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | 4 địa điểm × 2 sân, tự tính diện tích, [hoa và bố cục khi về](may.jpg) | LT-012 còn mở |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | 492/492, hai thẻ, làng mới, hồ sơ 0.38.0, ví rỗng, giữ dữ liệu cầu | iOS thật |
| Tiêu chí riêng của mục | Đạt | Nhấc riêng viên đầu, giữ 4 m². Không cho đè hồ hoặc lấn bờ | Xác minh main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | Không đổi lưu làng, kho và kinh tế. Cập nhật phiếu, bàn giao và lộ trình | Theo dõi nhật ký |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Thêm lựa chọn ngay sau khi qua cầu](cau.jpg) | Đo tự tìm |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | [Xóm gốm](gom.jpg) và [Bản Mây](may.jpg) | Máy thật |
| Bản lưu, thưởng và ngoại tuyến | Đạt | Một hoa sau ba lần mở hội ở Xóm gốm, ví 28/20/8, offline-smoke | LT-016 |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Kết quả mô phỏng bên trên | Đối chiếu Actions đúng SHA trước hợp nhất |

**Kết luận so với Hội đèn trăng.** Đạt mức thay đổi trong mô phỏng. Người chơi nhận việc tại bốn nơi, chuyển từ đo sang ghép hình trực tiếp trong cảnh mới, sửa riêng một viên và giữ mẫu lát tự chọn. Cách lát cũ không đủ khi hình hồ và kích thước thay đổi. Cơ chế cho phép dùng hai hiệu và giải thích vì sao trừ hồ. Hiệu quả với trẻ thật vẫn cần quan sát.
