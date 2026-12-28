# Bảo trì · Giữ chắc tiến trình · 1.4.1

Nhánh `claude/giu-tien-trinh` từ ef9a483 (1.4.0). Chỉ sửa lỗi, không tính là bản nâng cấp.

| Lỗi ở 1.4.0 | Cách sửa |
|---|---|
| Tệp từ Sổ lưu làng không có sao các trò. Máy A 14 sao, 16 trò mở, sang máy B còn 0 sao, 8 trò | Tệp có thêm mục `games`. Khi mở, sao của hai máy được gộp, không bên nào mất |
| Bấm “Để sau” hoặc tải lại khi đang thi, đang chăm Ba sừng thì phải làm từ câu 1 | Giữ đề, câu đang làm và kết quả từng câu trên máy cho tới khi nộp |
| Chưa xin trình duyệt giữ dữ liệu | Xin khi đã có làng. Sổ lưu làng ghi rõ trình duyệt đã nhận hay chưa |
| Rau sống: gợi ý rửa tay trước nhưng chấm sai khi làm vậy | Nhận cả hai thứ tự |
| Đồng hồ máy từng chạy tới tương lai khóa việc chăm và phụ việc | Ngày lưu vượt quá hai tuần được coi là đồng hồ sai |

Sửa kèm: chữ nhỏ trên bản đồ lên 12 px, tên đọc máy của la bàn, vạch gây hiểu lầm trên ống nước, gợi ý câu đố dấu thanh, cách viết số lớn, dung lượng ngoại tuyến, lời giới thiệu trang.

![Sổ lưu làng](so-luu.jpg)

## Tương thích

- Bản lưu làng trong trình duyệt không thêm trường. Tệp cũ mở được, sao trên máy giữ nguyên.
- Bản 1.4.0 vẫn mở được tệp mới nhưng bỏ qua phần sao.
- Bài thi dở nằm ngoài tệp, không đi sang máy khác.
- Lùi đồng hồ hơn hai tuần có thể làm lại việc trong ngày. Chỉnh tới tương lai vốn đã làm được điều này.

## Đã thử

`npm test`, `node tools/progress-smoke.mjs site` ở 390×844 và 768×1024, `road-smoke` ở 390, `offline-smoke`. Chưa thử điện thoại thật, Safari hay trình đọc màn hình.
