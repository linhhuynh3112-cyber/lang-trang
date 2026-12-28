# Mục 102 · Ngày vui của làng · 1.7.0

Nhánh `claude/man-hinh-game` nối tiếp `claude/cam-giac-cham` (#194). Đợt 2 theo yêu cầu ngày 28/12: những màn còn giống biểu mẫu web được đổi thành màn của game.

![Khay xây dựng, trứng nở, đỗ thi Hương, xây xong, bảng hỏi, danh sách, công tắc](ngay-vui.jpg)

| Trước | Sau |
|---|---|
| Xây dựng là trang dài 4,6 màn hình, khoảng 560 chữ | Khay hình cuộn ngang, chiếm nửa dưới màn hình dọc cỡ thường, vẫn thấy làng. Chạm để xem một nhà, nút đỏ để đặt |
| Thiếu tiền thì tới lúc đặt mới biết | Khay ghi thiếu bao nhiêu và có nút tới đúng môn cần luyện |
| Đỗ thi, trứng nở, thời kỳ mới chỉ có dòng chữ nhỏ | Màn ăn mừng riêng, chạm một cái là đi tiếp |
| Nhà xây xong không ai báo | Pháo giấy trên đúng ngôi nhà và lời báo |
| Hộp hỏi của trình duyệt | Trạng Cóc hỏi. Đóng hoặc bấm Escape nghĩa là không |
| Ô chọn và ô đánh dấu của máy | Danh sách nút lớn, công tắc gạt |
| Emoji ở nút nghe, gợi ý, thu giọng, khiên, quà | Hình vẽ cùng bộ |

## Tương thích

- Bản lưu, giá, phần thưởng, điều kiện mở nhà không đổi.
- Ô chọn vẫn nằm trong trang và phát đúng sự kiện cũ. Nếu trình duyệt không cho thay, danh sách của máy vẫn mở.
- Màn ăn mừng mở sau khi đã lưu xong. Tắt máy lúc đó không mất gì.
- “Giảm chuyển động” tắt tia sáng, giấy bay và nảy hình.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Màn ăn mừng, pháo giấy, 15 hình nút mới | Độ mượt trên máy yếu |
| 2. Giao diện và thao tác | Đạt mô phỏng ở 390×844, 768×1024, 844×390, 320×568, 1280×800 | Danh sách trên iPhone thật, trình đọc màn hình |
| 3. Cơ chế | Không có trò mới | |
| 4. Nội dung | Không đổi bài học | |
| 5. Kiểm thử | 569/569, `play-smoke`, `touch-smoke`, `road-smoke` ở 390 và 768, `one-road`, `progress`, `fest`, `navigation`, `offline`, `station` trò Movers | `save-recovery` đã sửa theo bảng hỏi mới, chưa chạy lại |

Chưa đủ tiêu chí 3 và 4 của chuẩn Hội đèn trăng. Người phụ trách cân nhắc khi duyệt.

**Còn lại.** Tranh từ vựng trong Trạm Movers, Khoa học, Sử và Địa vẫn dùng emoji vì là nội dung bài. Trong kho có `camp-smoke` cũ chưa chạy được từ trước bản này.
