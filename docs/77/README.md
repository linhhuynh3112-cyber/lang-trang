# Mục 77 · Đèn biển · 0.23.0

## Phiếu trước khi sửa · 20/12/2026

Sau Mục 76, [LT-044](../../AUDIT_BACKLOG.md#lt-044) trên a8ed7ed. Hoa tiêu cho so với ê ke, chưa có cách đo độ mở giữa cầu và thuyền. Từ cùng màn Bến Sen, mở Đèn biển, đặt thước, đọc góc rồi chiếu đèn khi đổi phía mốc. Trong 60 giây đầu phải nhìn thấy tháp, thuyền, tia mốc và thước chia độ. Đo số thao tác sửa sai phía trong khi giữ tâm và số lượt giải được sau khi đảo hướng.

1. Mỗi bến có hai chuyến. Chọn tâm, phía 0°, tự nhập số đo. Sau đó dùng thước chiếu đèn theo tin báo. Sửa riêng phần sai. Thuyền phải di chuyển theo kết quả. Chơi lại với góc khác. Thu dấu bến, không lặp thưởng.
2. Toán 4 Kết nối tập một bài 7 tr.23–24, bài 8 tr.26. Tách học liệu khỏi cơ chế. Không sửa chương trình, kinh tế, bản lưu làng, cảnh 3D hoặc kiến trúc.
3. Đối chiếu Hội đèn, ảnh trước sau ở sân 106% và Hoa tiêu, chuỗi chuyển động. Thử sai, sửa, quay lại, góc nhọn và tù, hai hướng, nhiều thẻ, bản cũ, giảm chuyển động, mất mạng. Chạm, phím, chuột ở 390 × 844, 768 × 1024, 844 × 390 và 1280 × 800. Kiểm tra tự động và đo sân.

**Câu hỏi duyệt** · Đổi phía cầu có buộc đọc lại thước và dẫn thuyền theo số đo mới không? Sửa phía sai có phải đặt lại tâm không?

## Kết quả trên codex/den-bien-77 · gốc 8f36776 sau #143

**Trong 60 giây đầu** · Chợ nổi → Hoa tiêu → Đèn biển. [Cùng sân rồi cùng Bến Sen, trước bên trái và sau bên phải](san.jpg). Trước đây Mực nhờ chọn phao và giải thích bằng ê ke. Nay thêm một chạm từ Hoa tiêu là thấy thuyền chở vịt, tháp, cầu có cờ, vòng trắng và vạch chia trên biển đêm. [Đặt, sửa và đọc thước](thuoc.jpg). Đặt tâm sai và chọn gốc trái, dịch phải một lần, kiểm tra. Lúc này chỉ cần đổi gốc **một lần**, không phải dịch lại tâm. Trước đó không có thao tác đặt hay đọc thước để so thời gian.

**Chơi trực tiếp** · Chromium mô phỏng 390 × 844, hồ sơ riêng hạt 147, ngoại tuyến, sân dự phòng 2D. Chạm, chuột và phím. Ở Bến Sen nhập 110° bị nhắc đọc ngược. Gỡ ba chữ số, nhập 70°. Khi sương xuống, cầu chuyển sang trái. Chiếu 90° bị báo góc nhỏ. Xoay tới 100°, Esc, tải lại, vào tiếp, xoay phải hai lần tới 120°, dẫn thuyền về, nhận một sao. [Sửa tia và xem thuyền cập bến](ve.jpg).

Rạch Dừa đo từ trái 130°, chiếu từ phải 80°. Thử 90° quá lớn, sửa một nấc. Thuyền mang sách về và được sao thứ hai. Đổi góc đo từ phải 110°, chiếu từ trái 60°. Hoàn tất cả ba lượt sau khi đổi phía, ví vẫn 28/20/8, hai sao. Đổi gốc làm đổi cách đọc cùng một vạch. Nhớ vị trí cũ không giải được lượt mới. Có thể dò từng 10° theo phản hồi, chưa chứng minh trẻ hiểu bài.

**So với [Hội đèn trăng](../63/README.md)** · Tự đánh giá đạt mức thay đổi trong mô phỏng. Hội cho gom sen, dịch thước và đua thuyền. Ở đây cùng một dụng cụ có hai vai trò ngược nhau, từ hình tìm số rồi từ số dựng hướng. Trẻ tự căn chỉnh và sửa từng phần, có bốn bến với tám chuyến đổi hướng, đổi hàng và đổi góc khi chơi lại. Phần thưởng hiện ngay trên biển và trong hải trình, phạm vi hẹp hơn đèn ở sân làng.

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Mỹ thuật](ve.jpg) · Biển đêm SVG tự vẽ, sương che thuyền, tia xoay, thuyền chạy vào cầu, đèn lồng và hàng hiện ra | Hoạt cảnh 2D, chưa có hệ quả 3D ở sân |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Dọc](doc.jpg), [ngang](ngang.jpg) · Một nút mở, chạm thước, gõ số, mũi tên, nút ít nhất 44 px trong các bước đo, quay về đúng nút | Vạch số nhỏ ở điện thoại, chưa thử trình đọc màn hình |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | [Đo và dựng tia](thuoc.jpg) · Đọc ngược, sửa số, đổi gốc, thay góc ở Rạch Dừa | Theo dõi khả năng dò đáp án |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | [Hải trình](ngang.jpg) · Cốt truyện ngắn, Mực đưa vịt về mẹ, Mầm đón sách. Sao bến giữ khi trở lại. Luyện số đo góc và hướng | Chưa quan sát học sinh |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | Node 22 npm test 421 → 423 đạt. Làng mới và làng thiếu history, tải lại, hai thẻ, so nguyên chuỗi lưu trước sau | Sao riêng trên trình duyệt, không theo tệp làng |
| Tiêu chí riêng của mục | Đạt | 64 tổ hợp chuyến và lượt bằng hàm. Tám chuyến và chơi lại ở từng khổ trên trình duyệt. Vẫn 8/8 | Xác minh LT-044 trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | [Học liệu](../47-52/52-bao-phu.md) tách theo lớp, môn, bài, kỹ năng. Đối chiếu sách chủ dự án, đọc số đo cơ bản và vận dụng đổi phía tự soạn | Không suy rộng ra cả chương trình |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Sân 106%](san.jpg) Người, Trái Đất, thung lũng, hạt 82, sáng nắng, 390 × 844, cùng góc. 52%, 144%, 270% giữ bố cục. Thay đổi ở Hoa tiêu | Người gần nhau vẫn khó tách ở góc rộng |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Tự chơi như trên. Kịch bản trộn chạm, Enter, chuột ở 390 × 844, 768 × 1024, 844 × 390 và 1280 × 800. Thử thêm xoay rồi xoay lại khi sai, tắt tiếng, giảm chuyển động ở 768 | Cần thử tay trên máy |
| Bản lưu, thưởng và ngoại tuyến | Đạt | node checks/offline.mjs --check, node tools/offline-smoke.mjs ở hai khổ dọc và node tools/light-smoke.mjs ngắt mạng sau khi sẵn sàng | Kiểm tra lại sau triển khai |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Kiểm thử cục bộ và đo sân dưới đây. git diff --check và git diff --cached --check | Đối chiếu Actions đúng SHA trước khi hợp nhất |

**Đo sân** · world-benchmark với URL cục bộ, Chromium SwiftShader, nắng hạt 82, 135%, đọc điểm ảnh. Trung vị ba lượt, mỗi lượt bỏ bốn mẫu đầu lấy trung vị chín mẫu còn lại. Thời gian vẽ tính bằng ms, chi tiết và tiết kiệm trước → sau.

| Khổ và CPU | Chi tiết | Tiết kiệm |
|---|---|---|
| 390 × 844 | 80,2 → 67,9 | 96,4 → 77,8 |
| 768 × 1024 | 148,9 → 109,2 | 157,4 → 147,0 |
| 390 × 844 chậm 4 lần | 82,0 → 84,8 | 89,8 → 89,8 |

Không sửa bộ vẽ sân. Dao động lớn khi chạy nhiều tác vụ cùng máy, nhất là lượt đầu. Không thể quy chênh lệch cho Đèn biển hay suy ra tốc độ trên điện thoại. **Chưa thử** iPhone, Android tầm trung và học sinh thật. Cần làm [quy trình 10 phút](../../QUALITY_STANDARDS.md#thiet-bi) từng máy, kéo, xoay, thu phóng, chọn và theo Mầm, ghi tỷ lệ khoảng khung hình ≤ 33 ms, lỗi chạm và nhiệt.
