# Phiếu nâng cấp 0.3.0–0.8.0

Đã duyệt ngày 14/12/2026. Mỗi mục là một PR tính năng. Từng mục dùng thêm [chuẩn chung](../../QUALITY_STANDARDS.md), [luật game](../../GAME_DESIGN.md), [bảng ưu tiên](../../AUDIT_BACKLOG.md) và [các bước kiểm tra](../../HANDOFF.md#kiem-thu). Ghi kết quả riêng cho từng dòng, kèm ảnh hoặc clip trước và sau, giới hạn và cách thử lại. Tình huống minh họa dưới đây là cách kiểm chứng, có thể điều chỉnh theo học liệu thực có.

<a id="47"></a>
## 47 · 0.3.0 · Sân làng trong tầm tay

Trẻ vào sân, tìm Mầm rồi quay lại bài dở. Giữ nguyên không gian 3D, bản lưu và cách chấm. Kiểm tra bằng hồ sơ riêng Người 82, sáng nắng 106%, có và không có diều, cả hai khổ.

1. Nhìn ngay thấy mục tiêu, ví, thời tiết và lối học. Làm lại bố cục, hình vẽ và phân cấp của cả năm lối đi. Phân biệt lối quay lại bài dở, giữ phím mũi tên, Home, End và nhãn đọc được.
2. LT-008. Ở góc chuẩn, chạm Mầm hoặc củ cà rốt tới đúng cận cảnh, kể cả lúc hiện lời mời. Chạm lời mời chỉ tham gia một lần. Không che nhân vật, không cho chạm xuyên. Giữ cách thoát và quay lại.
3. Thu gọn điều khiển, vẫn thấy mức phóng. Mở được bằng phím, chạm và chuột. Thử phóng, thu, xoay bốn hướng, toàn cảnh, về sân, toàn màn hình, Escape, kéo và chụm. Giữ nút xoay ở cận cảnh 3D, không hiện xoay trên 2D.
4. Thử sai, thoát và tự sửa khi cân 1, 2, 3 kg, tải lại ngoại tuyến. Đối chiếu ví, kho và tuyến luyện tập với bản cũ. Giữ LT-017 cho phần học tập. Cập nhật lịch sử phiên bản và thử chuyển bản.
5. Chạy thêm các kịch bản trong tools gồm hud-smoke, focus-smoke, navigation-smoke và offline-smoke bằng Node 22 với Chromium. Câu hỏi duyệt là trẻ còn phải né bảng điều khiển để bắt đầu giúp Mầm không.

<a id="48"></a>
## 48 · 0.4.0 · Mỹ thuật 3D thống nhất

1. Tại sân, bờ suối và đường ra công trình, phân biệt mặt đất, mép nước, lối đi và vật có thể chạm khi tắt nhãn. Dùng dáng mái, vật liệu, đồ dùng và ánh sáng có bản sắc Việt, đúng thời kỳ. Đối chiếu thêm làng đã phát triển và các hành tinh đã mở.
2. Theo Mầm và một cư dân làm việc. Thấy hướng nhìn, chuyển trọng tâm, chân chạm đất, tay chạm vật và phản ứng khi giao đồ. Quay bốn hướng, thử sáng, tối, giảm chuyển động và dự phòng 2D.
3. So sánh chuỗi khung hình ở bốn mức phóng theo chuẩn chung. Chạy world-smoke, world-benchmark và kiểm tra vùng chọn, lớp che, đường đi, ngoại tuyến, thiết bị. Ghi khả năng nhận ra nơi cần đến mà không dựa vào chữ.

<a id="49"></a>
## 49 · 0.5.0 · Dùng kiến thức để hành động

1. Chuyển vòng nhận việc, quan sát, thử, sửa và nhận kết quả vào thế giới 3D. Ví dụ giúp khách tìm địa điểm, chỉ sai thì thấy khách dừng nhầm chỗ, sửa đúng thì khách đến hội. Không cho chọn mò một vị trí cố định để nhận thưởng.
2. Thử một biến thể mới cùng kỹ năng, đổi dữ kiện và vị trí. Đối chiếu thư viện, lời giải thích, trợ giúp từng bước và tiến độ. Giữ lối luyện trực tiếp. Kiểm tra LT-002, LT-011 và LT-017 trong luồng liên quan.
3. Thoát sau khi sai, khôi phục, đổi thẻ và làm đúng. Chỉ nhận đúng một thưởng, báo cáo phân biệt tự làm và có trợ giúp. Đối chiếu bằng ảnh tại chỗ sai và hệ quả sau khi sửa.

<a id="50"></a>
## 50 · 0.6.0 · Lời hẹn có hệ quả

1. Từ một vấn đề của cư dân, theo nhiệm vụ liên hoàn có hai lựa chọn dẫn tới hai phản ứng và kết quả phân biệt được trong làng.
2. Quay lại sau khi lưu, kiểm tra cư dân nhớ lời hẹn, nói đúng những gì đã làm, có đường tiếp tục ở cả hai nhánh. Không phạt vì nghỉ chơi.
3. Đối chiếu trạng thái nhân vật, đồ vật, lời thoại, sổ nhiệm vụ và thưởng khi làm theo hai thứ tự, xem lại, đổi hành tinh. Trẻ có thể kể mình vừa giúp ai và vì sao.

<a id="51"></a>
## 51 · 0.7.0 · Làng phát triển theo quyết định của trẻ

1. Cho thấy đánh đổi giữa sử dụng và tích trữ tài nguyên, xây dựng và khám phá. Thử hai quyết định từ cùng bản lưu. Xem trước chi phí, lối đi và hậu quả trước xác nhận.
2. Thấy sự phát triển qua công trình, sinh hoạt, văn hóa và kinh tế khi qua thời kỳ. Đối chiếu cấp kỹ thuật, thời kỳ và phát minh với thiết kế.
3. Thử thiếu hàng, hết lượt, đổi hành tinh, hủy quy hoạch, khôi phục, giao lặp và chơi dài. Đối soát kho chung, nguồn thu, tài nguyên đã dùng và đường thoát khi mắc kẹt.

<a id="52"></a>
## 52 · 0.8.0 · Học liệu lớp 4 và nền tảng lớp 5

1. Lập bảng bao phủ môn, bài, kỹ năng, độ khó, nguồn và khoảng trống của lớp 4 Kết nối tri thức với cuộc sống. Rà đề, hình, đơn vị, lời giải và gợi ý cùng ngữ cảnh. Không gán nhãn SGK khi thiếu căn cứ.
2. Tách dữ liệu khỏi cơ chế chơi. Thử thêm bộ dữ liệu lớp 5 trong môi trường kiểm thử, không ghi đè lịch ôn, thành tích hoặc bài dở lớp 4. Không công bố học liệu lớp 5 chưa duyệt.
3. Với từng môn, thử sai, tự sửa, đổi tình huống, ôn lại, kiểm tra báo cáo và phần thưởng. Phân biệt nhớ vị trí với vận dụng. Tổng hợp bằng chứng, giới hạn và đề xuất đợt sau để duyệt.

### Tự kiểm tra Mục 52 · 15/12/2026 · 13 giờ 08 · Chưa nghiệm thu

1. [Bảng nguồn](52-bao-phu.md) đã có địa chỉ cho 18 kỹ năng Toán và 16 Tiếng Việt. [LT-023](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md#lt-023) đối chiếu kỹ năng với Bài 3, tập hai, trang 17. Chưa xác minh đủ biến thể, hình, đơn vị và độ khó. Tiếng Anh chỉ tham khảo Movers.
2. [Đoạn đọc riêng của lớp 4](../../dist/reading-grade4.js) dùng phiên bản lưu trong bài dở và nhật ký. [Kiểm thử](../../checks/learning-packs.test.js) giữ được đề cũ, không thưởng hai lần, dữ liệu lớp 5 chỉ trong thử nghiệm.
3. [Ảnh, kết quả và giới hạn](../../PROGRESS.md#doc-hieu-52) cho hai mức đọc hiểu, kể cả khi chọn lại vị trí và lí do cũ, sai, gợi ý, ôn, kiểm tra thưởng và nhật ký. Tiếp tục đối chiếu ba môn trước khi tổng kết. Đề xuất sau 52 để chủ dự án xem xét là thêm câu hỏi yêu cầu chỉ ra bằng chứng trong đoạn và thử với học sinh. Chưa triển khai đề xuất.
