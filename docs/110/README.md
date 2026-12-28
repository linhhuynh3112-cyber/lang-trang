# Mục 110 · Hội kéo co · 2.5.0

Nhánh `claude/hoi-keo-co`, chồng lên Mục 109. Hợp nhất PR của Mục 109 trước. Mở rộng [Mục 108](../108/README.md) từ bảy trạm ra cả 40 trò.

![Danh sách sân, sân Rối nước, sân Múa lân, sân Chợ nổi](hoi-keo-co.jpg)

- Vào Đại hội, bấm **Hội kéo co với Trạng Cóc**. Mỗi trò đang mở là một sân, có năm khăn riêng, tổng 200 khăn.
- Bảy trạm học dùng câu của chính trạm, chung khăn với nút trong trạm.
- 33 trò còn lại dùng kho câu lớp 4 của mục Luyện tập, đúng kỹ năng trò đó rèn. Ví dụ Rối nước hỏi đọc hiểu và nguyên nhân, Múa lân hỏi phép nhân, Chợ nổi hỏi tiếng Anh về lời nhờ.
- **Chắc tay** lấy kỹ năng quen thuộc. **Liều một phen** lấy kỹ năng khó hơn hoặc câu vận dụng.
- Khi ghép tệp lưu từ máy khác, bậc khăn cao hơn được giữ. Bản 2.3.0 bỏ sót phần này, nay đã sửa.

Cách chơi bên trong 33 trò không đổi. Phần thêm là sân đấu ôn lại đúng kỹ năng của trò đó.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Sân đấu và nhân vật của Mục 108 | |
| 2. Giao diện và thao tác | Cảm ứng ở 390×844, 768×1024, 844×390, 320×568. Rời sân thì về đúng thẻ vừa bấm | Máy thật |
| 3. Cơ chế | Dùng cơ chế của Mục 108 | Quan sát trẻ chơi |
| 4. Nội dung | 33 bộ kỹ năng ghép tay cho từng trò | Giáo viên xem bảng ghép trong `dist/fest-courts.js` |
| 5. Kiểm thử | 597/597. Mọi sân đủ 12 câu khác nhau, câu nào cũng chấm được | |
