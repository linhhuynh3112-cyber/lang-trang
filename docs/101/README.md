# Mục 101 · Chạm là có đáp lại · 1.6.0

Nhánh `claude/cam-giac-cham` từ 0d58ff2 (1.5.0). Đợt 1 theo yêu cầu ngày 28/12: tạo cảm giác app game thay vì trang web.

![Màn chào, màn đầu, bảng mở, bảng thu về, Đại hội mở, Đại hội đóng](cam-giac-cham.jpg)

Bốn ảnh sau chụp khi làm chậm hiệu ứng để thấy đường đi.

| Trước | Sau |
|---|---|
| Màn trống tới khi tệp giao diện tải xong, tranh hiện từng mảng | Màn chào nằm ngay trong trang, hiện sau khoảng 50 ms ở máy thử dù mỗi tệp trễ 1,2 giây. Tranh đủ mới vào, chờ tối đa 7 giây sau khi mã đã chạy |
| Tải hỏng thì đứng ở trang trống | Có lời báo và nút Thử lại |
| Bảng bật, tắt tức thì | Bảng bật lên 0,22 giây, thu về phía nút vừa chạm 0,17 giây. Trò toàn màn hình mở như thắp đèn, 0,28 giây |
| Chạm không có tiếng nếu nút chưa có âm riêng | Tiếng gỗ khẽ và rung 7 ms ở Android. Tắt rung trong Cài đặt |
| Hỏi bật tiếng sau khi đã vào làng | Nút lớn ở màn đầu, nhạc làng phát ngay |
| Kéo quá đà làm lệch trang, bôi đen chữ, ô chạm xanh | Đã khóa. Ô nhập và báo cáo phụ huynh vẫn chép được |

## Cách làm

- `touch.js` bọc `showModal` và `close` ở một chỗ nên mọi bảng, mọi trò đều có chuyển cảnh. Bảng thật đóng ngay. Phần thu nhỏ là ảnh tĩnh không chạm được, không có mã nút, không đọc bởi trình đọc màn hình.
- Bật “Giảm chuyển động” trong game hoặc trong máy thì không có hiệu ứng nào.
- Vẫn phóng to trang được bằng hai ngón ở phần chữ, không khóa thu phóng của trình duyệt.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Màn chào mới, chuyển cảnh mới | Độ mượt trên máy yếu |
| 2. Giao diện và thao tác | Đạt mô phỏng ở 390×844, 768×1024, 844×390 | Điện thoại thật, trình đọc màn hình |
| 3. Cơ chế | Không đổi | |
| 4. Nội dung | Không đổi | |
| 5. Kiểm thử | 569/569, `touch-smoke`, `road-smoke`, `one-road-smoke`, `progress-smoke`, `fest-smoke`, `navigation-smoke`, `offline-smoke` | |

Không có cơ chế chơi hay bài học mới nên **chưa đủ năm tiêu chí của chuẩn Hội đèn trăng**. Người phụ trách cân nhắc khi duyệt.

**Giới hạn.** Rung cần trình duyệt hỗ trợ, phần lớn trên Android. Kịch bản thử cũ được chỉnh để chọn đúng bảng thật thay vì ảnh thu nhỏ.
