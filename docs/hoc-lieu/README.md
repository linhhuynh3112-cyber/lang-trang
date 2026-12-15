# Phiếu HL4 · Sổ khám phá · 15/12/2026

Yêu cầu tích hợp ngay của chủ dự án sau Mục 54, trước 55. Gốc `aa678fc`. Bản 0.8.2 chưa mở được bộ 100 câu trong làng. Trong 60 giây đầu từ Luyện tập, trẻ sẽ chọn được kỹ năng, đọc đề và tự sửa bằng gợi ý. Từ Làng em có thể nhận bốn việc phụ, giải đố và gom dấu vào sổ.

1. Đo số thao tác từ sân để vào một câu. Cùng cảnh Người 82, so hai khổ trước và sau. Chơi thêm luồng khác môn, thử đúng và sai, đổi vị trí đáp án, ôn phần sai.
2. Đủ 42 Toán, 20 Tiếng Việt, 16 A1 Movers, 6 A2 Flyers và 16 câu trong bốn nhiệm vụ. Giữ mã, nguồn, mức và kỹ năng riêng. Chỉ gắn nguồn đã biết, Công nghệ là bổ sung. Không chép sách.
3. Thử đóng và mở lại khi mất mạng, đổi nhóm, thao tác lặp, bản lưu trước nâng cấp và hai thẻ. Chấm vào sổ riêng trên máy, giữ ví, kho, bài dở, lịch ôn và thưởng chính. Đánh giá riêng phần dùng căn cứ ở Mục 55.

## Đối chiếu cùng cảnh

| Khung | Trước 0.8.2 | Sau 0.8.3 |
|---|---|---|
| 390 × 844 | ![Trước](390-truoc.jpg) | ![Sau](390-sau.jpg) |
| 768 × 1024 | ![Trước](768-truoc.jpg) | ![Sau](768-sau.jpg) |

- **Giao diện.** Trong phút đầu, ngay dưới ba môn xuất hiện Sổ khám phá. Ba lần chọn từ sân để vào Toán (Luyện tập → Sổ khám phá → kỹ năng), bốn lần nếu đổi môn. Làng em → Đố vui quanh làng → [chọn việc](390-phu.jpg) cũng mất ba lần. Bản cũ không có các đường này. Khi đang làm bài chính, dùng “Môn, mức bài và kỹ năng”.
- **Mỹ thuật.** Sổ dùng lại tranh biển hiệu, giấy vàng và mực xanh của trò chơi. Câu sai được gạch và ghi rõ. Không đổi cảnh, mô hình hay hoạt ảnh 3D. Ảnh giao diện dùng Canvas dự phòng.
- **Cách chơi.** Mỗi nhóm giữ riêng thứ tự câu và lựa chọn. Chơi so sánh phân số 2/3 đúng ngay, [sai một](390-sua-LT4-092.jpg), [tự sửa](390-dung-LT4-092.jpg) và mở ôn đúng một câu. Đổi sang chỉ đường 3/4 đúng ngay, tự sửa một. Cả hai lần tắt mạng và tải lại giữa lúc sai vẫn giữ đề và lựa chọn đã loại. Thoát rồi chọn lại đúng nhóm để tiếp tục.
- **Truyện.** Bốn việc phụ có lời nhờ và kết quả trong sổ. Mầm cần biết hướng chèo, trẻ đọc bản đồ để giúp bạn tìm bến. Kết quả là dấu trong sổ, chưa thay đổi cảnh vật hay tuyến truyện chính.
- **Học tập.** [Dữ liệu lớp 4](../../dist/extra-grade4.js) theo môn, nguồn, kỹ năng, mức và mã LT4. Ví dụ Toán tập 2 bài 58 so sánh phần cùng mẫu, [Tiếng Việt tập 1 bài 1](390-dung-LT4-039.jpg) đọc chi tiết tự soạn, Lịch sử và Địa lí bài 1 tra chú giải và hướng bắc. LT4-051 đủ dữ kiện khi đứng riêng. [Thử sức đọc và nối ý](768-dung-LT4-077.jpg) theo dạng [A2 Flyers](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/flyers/format/) sau [A1 Movers](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/movers/format/). Không phải đề thi Cambridge. Công nghệ chưa đối chiếu SGK gốc. Đảo vị trí giảm học thuộc nút, vẫn có thể đoán bằng loại trừ. Chưa kết luận trẻ tự vận dụng được, giữ Mục 55 riêng.

## Xác minh

Node 22.16.0, 342/342 trên gốc, 346/346 trên nhánh. Kiểm tra đủ 100 câu qua hàm, tính độc lập 24 đáp án số học đầu, thử dữ liệu lỗi và thao tác lặp. Đạt kiểm tra chỉ mục ngoại tuyến và `tools/offline-smoke.mjs`. Chromium mô phỏng, hồ sơ riêng, chạm, chuột và Enter, khổ lớn giảm chuyển động. Mỗi khổ chơi 19 câu thuộc bốn nhóm trên, gồm sáu câu đọc Việt và sáu câu thử sức Anh. Hai thẻ cùng trả lời rồi cùng bấm tiếp chỉ tới câu 2/6. Bài chính 25 + 28 và ví giữ nguyên khi trở lại. Dấu và lượt phụ nằm riêng trên trình duyệt theo thế giới, không đi theo tệp xuất làng. Chưa thử thiết bị thật, trình đọc màn hình hay học sinh. LT-016 còn chờ iOS.
