# Mục 76 · Tàu tre chở thư · 0.22.0

## Phiếu trước khi sửa · 17/12/2026 · LT-043

Sau 75, ở c2c8b48, trẻ in được bưu ảnh nhưng chưa tự tổ chức chuyến gửi. Bài m-order có thể hỏi phép nào làm trước, chưa buộc dùng kết quả để chọn đường. Từ sổ hoặc tranh đã in, mở tuyến tàu nhỏ qua bốn ga. Trẻ gạt ba ghi để gom thư theo yêu cầu, chọn phép tính đầu tiên rồi tự nhập kết quả. Tàu phải chạy theo đúng đường đã chọn. Khi đường cũ đóng, tìm phương án khác gửi cùng số thư. Chuyến sau đổi cách đóng gói để cần dùng ngoặc.

1. Trong 60 giây đầu, thấy đầu tàu, các nhánh ray, thư cần gửi. Đổi một ghi phải thấy đường và biểu thức cùng đổi. Đo trên cùng tranh trước và sau, số chạm để sửa một nhánh, số ghi đúng còn nguyên, hai đường đạt cùng đích.
2. Bốn ga, mỗi ga hai chuyến. Tự thử sai thứ tự, sai kết quả, thiếu thư, sửa, đi nhánh khác, thoát và tải lại. Mở huy hiệu riêng từng chuyến, không nhân thưởng khi đi lại. Học liệu riêng Toán 4 Kết nối tập một B2 tr.11. Không sửa kinh tế, tệp làng, kiến trúc hoặc chương trình.
3. So với Hội đèn trên năm mặt. Ảnh trước sau cùng sân 106%, chuỗi tàu chạy và biến thể có ngoặc. Thử chuột, phím, chạm, giảm chuyển động, ngoại tuyến, thẻ cũ, bản lưu mới và cũ, 390 × 844, 768 × 1024, 844 × 390, 1280 × 800. Chạy bộ kiểm thử và đo sân.

**Câu hỏi duyệt** · Trẻ có phải thay cách tính và cách xếp thư khi đổi quy tắc hoặc đóng đường, và có thể sửa riêng chỗ sai không?

## Chơi thử và trả lời phiếu

Nhánh codex/tau-tre-76 từ c2c8b48, đã cập nhật và so lại với 00944784d944508f7edaeb3c960d1fb8bd569676 sau [#141](https://github.com/linhhuynh3112-cyber/lang-trang/pull/141). Bản thử là cây mã của đầu PR 0.22.0, SHA ghi trong mô tả PR. Xem [LT-043](../../AUDIT_BACKLOG.md#lt-043).

**Trong 60 giây đầu** · Luyện tập → Bưu ảnh Chợ Mây → in tin đầu Bản Đào. Trước đây câu chuyện dừng ở tranh đã đóng dấu. Nay chạm Tàu tre một lần để xem lời mời hội hoa của Vy, ba ghi, ray vàng và đích 14 thư. Cũng có thể vào từ sổ mà chưa cần in. Từ 2 + 3 × 3, đổi Số túi từ 3 thành 4 trong một chạm. Đường cuối đổi, hai ghi đầu giữ nguyên. Ở bản cũ không có thao tác tương ứng.

**Có, phải đổi cách tính và tự sửa được.** Chơi qua giao diện ngoại tuyến ở 390 × 844, hạt 147. Thử cộng 2 + 3 trước, nhận gợi ý thư lẻ chỉ tính một lần. Chọn nhân, nhập ngay 14 bị nhắc chỉ đếm thư trong túi. Gỡ hai số bằng Backspace, nhập 9 rồi 11. Tính đúng nhưng thiếu 3 thư. Đổi một ghi như trên, nhập 12 rồi 14. Tàu chạy theo ray. Chuyển đường, thoát bằng Esc, tải lại. Nhánh 3 thư mỗi túi vẫn đóng. Chuyển từ 4 túi về 3 để đi bằng 2 + 4 × 3. Hai cách cùng hiện trên vé đầu.

**Chuyến khác** · Khi mỗi túi có cả hai màu, nhân trước bị nhắc xét một túi. Giao 24 thư bằng (2 + 4) × 4 và (3 + 5) × 3. Sau hai chuyến được 2/8 vé, ví vẫn 28 vàng, 20 năng lượng, 8 ngoại giao. Đối chiếu Toán 4 Kết nối tri thức với cuộc sống, tập một, bài 2 trang 11, bài tập 3 về tính giá trị biểu thức. Số nhỏ để ôn cơ bản, tự đặt tình huống tìm hai cách xếp là phần vận dụng. Dữ liệu lớp, môn, bài và kỹ năng m-order ở rail-grade4.js. Vị trí phép tính thay đổi và phải tự nhập số trung gian nên chép đích không đủ. Vẫn có thể thử hết các đường hoặc nhớ lại số sau nhiều lần.

## Tự đánh giá theo chuẩn Hội đèn trăng

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Trước bên trái, sau bên phải](san.jpg) và [tàu đi qua cầu](tau.jpg). Đầu tàu có phong thư, mái ga cong, cờ, mặt hồ, đường sáng theo lựa chọn và dấu × khi sửa ray. | Dùng chung dáng cầu ở bốn ga. |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Dọc](doc.jpg), [ngang](ngang.jpg). Bảng dưới hoặc bên cạnh ray. Nút đo được từ 44 px ở các bước đã kiểm tra. Thoát trả tiêu điểm về Tàu tre. | Chưa thử trình đọc màn hình. |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | [Tự sửa](tinh.jpg). Đủ số một lần mới qua nửa chuyến. Đường đóng tùy lượt đầu, có đúng hai lời giải trong tám đường mỗi chuyến. | Quan sát cách trẻ chọn đường mới. |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | Tám chuyến của Vy, Bà, Mầm và Mây. Đổi quy tắc đóng túi, nhận kết chuyện và [vé sáng sao](ngang.jpg) còn sau tải lại. | Kết chuyện bằng lời, chưa có cảnh người nhận mở thư. |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | Node 22, npm test từ 418 lên 421, đều đạt. Làng mới, làng thiếu history, hai thẻ, chơi lại đảo thứ tự vẫn 1/8. So chuỗi bản lưu làng trước và sau. | Vé và nháp riêng theo trình duyệt, không đi theo tệp làng. |
| Tiêu chí riêng của mục | Đạt | 14 và 24 thư như trên. [Chuỗi hình](tau.jpg) đọc từ trái sang phải, trên xuống dưới. | Báo giao ngay khi đúng, có thể chuyển bước trước khi tàu chạy hết 2,6 giây. |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | LT-043, cập nhật tiến độ, bàn giao và lộ trình. Không đổi kho, luật thưởng, chương trình hay định dạng lưu làng. | Kiểm lại trên main. |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Sân và tranh](san.jpg), Người, Trái Đất, thung lũng, hạt 82, sáng nắng, 390 × 844, WebGL cùng góc. Xem thêm 52%, 144%, 270%. Không thấy thay đổi sân, phần mới nằm trong Bưu ảnh. | Cảnh tàu là minh họa tương tác 2D, không nâng cấp 3D. |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Chạm, chuột, phím Enter, nhập số, thoát giữa chuyến. Giảm chuyển động ở 768, khi ấy tàu tới thẳng ga. | Thử lại trên thiết bị thật. |
| Bản lưu, thưởng và ngoại tuyến | Đạt | node checks/offline.mjs --check và node tools/offline-smoke.mjs đạt hai khổ dọc. Chơi đủ tám chuyến mất mạng sau khi tải xong. | Không xóa dữ liệu trình duyệt nếu cần giữ vé. |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt trong mô phỏng | node tools/rail-smoke.mjs và node tools/prints-smoke.mjs đạt 390 × 844, 768 × 1024, 844 × 390, 1280 × 800 với Chromium dự phòng 2D. | Xem Actions đúng SHA. Máy thật chưa thử. |

**So với [Hội đèn trăng](../63/README.md)** · Tự đánh giá đạt mức thay đổi trên năm mặt trong mô phỏng. Bên cạnh bốn bến và trò đua của Hội đèn, chuyến thư có một cơ chế xuyên suốt đòi hỏi lập đường, kiểm đếm, tìm lời giải thứ hai và thay cách nhóm. Mỹ thuật và giao diện cho thấy ngay lựa chọn đi qua đâu. Về cốt truyện, có lý do gửi và hậu quả riêng từng bản, song vé chỉ hiện trong sổ tàu và diễn biến còn ngắn. Về học tập, đã thử chuyển quy tắc ở chuyến khác. Chưa có bằng chứng trẻ tự giải thích được lý do, chưa kết luận đạt độ hoàn thiện AAA.

**Đo bổ sung** · Thử tắt tiếng, xoay màn hình khi nhập số với bản lưu do 0.21.0 tạo, trở về khổ ban đầu rồi đi đủ tám chuyến ở cả bốn khổ. Đo sân riêng bằng node tools/world-benchmark.mjs, Chromium SwiftShader, hạt 82, 135%, ba lượt mỗi bản, mỗi lượt bỏ 4 mẫu đầu lấy trung vị 9 mẫu sau. Dưới đây là trung vị ba lượt, đơn vị ms.

| Khổ và CPU | Chi tiết trước → sau | Tiết kiệm trước → sau |
|---|---|---|
| 390 bình thường | 72,7 → 69,2 | 83,1 → 69,8 |
| 768 bình thường | 114,6 → 113,3 | 125,1 → 123,6 |
| 390 chậm 4 lần | 79,2 → 77,1 | 95,6 → 76,7 |

Cùng mã vẽ sân, dao động lớn giữa các lần chạy, nhất là lượt đầu. Không quy chênh lệch cho Tàu tre hoặc suy ra FPS. Chưa thử iPhone và Android tầm trung. Trên mỗi máy cần đo 10 phút kéo, xoay, phóng, chọn và theo Mầm, ghi tỷ lệ khoảng khung hình ≤ 33 ms, nhiệt và lỗi chạm theo [quy trình](../../QUALITY_STANDARDS.md#thiet-bi). Chưa quan sát học sinh.
