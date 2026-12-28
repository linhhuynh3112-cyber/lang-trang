# Mục 104 · Một nét vẽ cho cả làng · 1.9.0

Nhánh `claude/net-khac-go`, từ main 1.8.0. Làm nốt ba mục còn lại trong [danh sách đồ họa của Mục 103](../103/README.md).

![Màn đầu, Hội đèn trăng, Én đưa thư, hành tinh, bốn trò và bộ hình bài học](mot-net-ve.jpg)

| Mục | Trước | Sau |
|---|---|---|
| Hình bài học | Emoji, mỗi máy hiện một kiểu | 203 hình trong `dist/assets/hinh.svg`, giống nhau trên mọi máy, cả trên bản đồ |
| Màn đầu | Tranh bóng, em bé cưỡi trâu | Em bé cưỡi Ba sừng, giơ đèn ông sao |
| Hội đèn trăng, Én đưa thư, chín hình nút | Tranh bóng | Nét mực, cùng bảng màu với logo |
| Nền Hội diều | Tranh bóng | Dùng chung bốn cảnh mới của Én đưa thư |
| Ba hành tinh | Quả cầu mờ | Có nét viền, lục địa, hố, dải cát |
| Chợ Mây, Tàu tre, Đội cứu hộ, Bưu ảnh | Cảnh cao khoảng 180 tới 250 điểm ảnh trên màn hình 390×844 | Cảnh cao khoảng 360 tới 490, kích thước hình và số trong đề giữ nguyên |

Ba kịch bản `prints`, `rail`, `rescue` hỏng từ khi trò mở dần theo sao, nay chạy lại được.

Sửa thêm: công tắc trong mục Thông báo đúng kiểu của game, bỏ khung viền còn sót ở tiêu đề trò chơi.

## Nguồn tranh

- Màn đầu, sông đèn, Én, nút và hành tinh: `tools/scene-art.mjs`, xuất bằng `tools/render-art.mjs`. Con Ba sừng lấy thẳng từ logo.
- Hình bài học: dáng gốc của [OpenMoji](https://openmoji.org/) 17.0.0, giấy phép CC BY-SA 4.0, đã đổi màu và nét. Đã ghi nguồn ở Cài đặt, mục Học liệu. File `hinh.svg` phải giữ cùng giấy phép.
- Năm hình vẽ riêng vì hình chung không hợp bài: đèn lồng, chong chóng, bập bênh, thác nước, chai dầu.
- `node tools/pictures.mjs <thư mục openmoji>` tạo lại bộ hình khi bài học có emoji mới. Kiểm thử báo lỗi nếu thiếu hình.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Đạt mô phỏng ở 5 khổ | Chín băng tranh trong Sổ thị trưởng và nền bếp, vườn vẫn là tranh bóng |
| 2. Giao diện và thao tác | Bốn trò xem ở 390×844, 768×1024, 844×390 | Máy thật, Safari |
| 3. Cơ chế | Không đổi | |
| 4. Nội dung | Không đổi bài, chỉ đổi hình. Én đưa thư giữ đúng cặp nhà ngói, nhà lá | Giáo viên xem lại hình từ vựng |
| 5. Kiểm thử | 578/578. Bốn trò đổi cảnh chơi tự động trọn lượt bằng `prints`, `rail`, `rescue` ở 4 khổ, có xoay máy. `notify`, `play`, `touch`, `offline`, `progress`, `road`, `one-road`, `fest`, `station` ở nature và movers | Các kịch bản cũ khác chưa chạy lại |

Chưa đủ tiêu chí 3 và 4 của chuẩn Hội đèn trăng.
