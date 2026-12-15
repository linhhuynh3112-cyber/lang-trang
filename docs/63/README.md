# Hội đèn trăng · 0.9.0

Bản Hội đèn được xây từ `a95cfbf`, sau Mục 56. Mục 63 tích hợp phần thay đổi vào `3fcf48f` sau Mục 62, giữ hệ thống đo kệ, xưởng mộc, sa bàn và lời nhờ của khách. Trò đo khe ở bến sông dùng thước riêng. Thành tích hội không cộng tài nguyên vào kho chung.

## Kiểm tra bản tích hợp ngày 16/12/2026

- Chrome mở lại Làng Bên Suối có hai đèn và kho 28 vàng, 20 năng lượng, 8 ngoại giao. Trong Cài đặt, lịch sử có 0.9.0 và các phiên bản 0.8.6–0.8.11.
- Tại bến Cánh én, gom 18 + 15 + 17 = 50. Dịch thước từ vạch 5 và 8 sang 3 và 6. Chọn 3 cm rồi trả lời “when” và thắp đèn. Kết quả 3/4 đèn, kho giữ nguyên.
- Node 22.16.0 đạt 376/376 bài. Kiểm tra cả hai cách đọc thước và giữ nguyên bộ thử cho Mục 57–62. Đã tạo lại danh sách ngoại tuyến, chạy `node checks/offline.mjs --check` và `git diff --cached --check`.
- Ảnh và kết quả bên dưới thuộc bản Hội đèn trước tích hợp. Chưa chơi lại toàn bộ nhiệm vụ trên thiết bị cảm ứng thật hoặc kiểm tra mất mạng ở bản tích hợp.

## Phiếu thử

- Từ màn đầu, vào ngay bến sông hoặc tạo làng, tìm được lối trở lại hội từ trong làng. Thử khi có và chưa có bản lưu.
- Chèo đi gom sen, chọn thừa, sửa riêng, thử đích mới. Đặt thước, đọc hai mốc cách nhau 2–4 cm rồi thay đổi điểm đầu, kiểm tra cùng một độ dài.
- Thử đố vui, xem lý do, sửa và thắp đèn. Về sân, vào lại, kiểm tra đèn và bản lưu. Thử bật tắt tiếng, giảm chuyển động, phím và chuột, hai khổ dọc và ngang.
- Đối chiếu giao diện trước và sau, ngân sách ngoại tuyến, chạy kiểm thử cũ và mới. Ghi rõ các giới hạn.

## Kết quả ngày 15/12/2026

| Màn đầu 0.8.5 | Màn đầu 0.9.0 | Sân sau hai bến |
| --- | --- | --- |
| <img src="old.jpg" width="245" alt="Giao diện cũ"> | <img src="new.jpg" width="245" alt="Trâu Trắng và đèn ông sao"> | <img src="village.jpg" width="245" alt="Hai đèn trong sân"> |

| Gom sen | Đo khe | Đua thuyền |
| --- | --- | --- |
| <img src="lotus.jpg" width="245" alt="Chọn hoa đúng tổng"> | <img src="wedge.jpg" width="245" alt="Đọc hai vạch"> | <img src="fish.jpg" width="245" alt="Đua thuyền và bảng chia"> |

![Bến Cá chép khi xoay ngang](land.jpg)

Ảnh chụp trong khi thử trên Chrome. Kiểm tra ở khung 390 × 844, 768 × 1024, 844 × 390 và màn hình máy tính. Dùng chuột, phím mũi tên và Enter. Chưa thử trực tiếp bằng ngón tay trên iPhone, iPad hoặc Android, chưa thử cùng học sinh, chưa xác nhận mọi chế độ âm thanh, giảm chuyển động hay mất mạng trên máy thật.

- Mở bản lưu 0.8.5 khi cập nhật trên cùng địa chỉ. Sau bến Sen hồng vẫn còn 28 vàng, 20 năng lượng và 8 điểm ngoại giao. Đèn ở sân phản ánh bến đã hoàn tất. Tạo làng Dân Rừng sau hai bến thấy hai đèn. Thành tích hội lưu riêng theo trình duyệt và địa chỉ, dùng chung giữa các làng tại đó.
- Đổi 5 + 6 thành 7 + 6 để có 13. Dịch hai mốc từ 5 và 7 sang 3 và 5 vẫn đo được 2 cm. Chọn sai câu Tiếng Việt, sửa lại và nhận đèn. Bến Cá chép thử 12 + 9, khe 4 cm và 2 tạ bớt 35 kg.
- Đua không tính giờ, tạm dừng và chơi tiếp. Chọn nhầm 15 khi tìm số chia hết cho 2, nhận phản hồi dư 1. Kết thúc 7/8.
- Node 22.16.0 đạt 359/359, gồm 1.000 lượt gom sen, 2.000 bộ cá, kiểm tra cấu trúc đáp án của 100 câu hiện có, thước đo và vật thể ở sân. Đã đồng bộ và kiểm tra danh mục ngoại tuyến. Không coi kiểm thử mã là xác nhận trải nghiệm của trẻ.

## Kiểm tra tiếp

Ưu tiên chơi đủ bốn bến trên máy cảm ứng và thử mở lại sau khi ngắt mạng. Với LT-012, quan sát xem trẻ có đọc được khoảng cách khi vạch đầu khác 0 ở cả bến sông và kệ thật trong sân. Kiểm tra lại trên main sau khi hợp nhất.
