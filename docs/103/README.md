# Mục 103 · Ba sừng đội mũ Trạng · 1.8.0

Nhánh `claude/logo-va-thong-bao`, từ main 1.7.0. Theo yêu cầu ngày 28/12: thiết kế lại logo, rà soát đồ họa, thông báo như ứng dụng thật cho bản đã cài.

![Biểu tượng, màn chính, bản đồ, Sổ lưu làng, thông báo và chín tranh bìa](logo-va-thong-bao.jpg)

## Logo

- Ba sừng con đội mũ cánh chuồn, cùng nét mực và bảng màu với Trạng Cóc. Dấu huyền trong tên là cánh mũ, dấu nặng là quả trứng.
- Nguồn vẽ ở `dist/logo.js`. `CHROMIUM=… node tools/render-art.mjs` xuất mọi cỡ: iOS 180, Android 192 và 512, bản 512 chừa lề cho máy cắt tròn, 32 cho trình duyệt, 96 một màu cho thanh trạng thái.
- Trâu Trạng cũ rút khỏi game, còn trong lịch sử git.

## Đồ họa, đã sửa

| Chỗ | Trước | Sau |
|---|---|---|
| Bìa 9 trò ở Đại hội | Ảnh chụp màn hình thu nhỏ, đầy chữ không đọc được | Tranh vẽ riêng ở `tools/cover-art.mjs` |
| Tiêu đề bảng và trò chơi | Có thể hiện khung viền đen trắng khi mở bằng bàn phím | Bỏ khung ở tiêu đề, nút vẫn giữ |
| Biển tên làng trên điện thoại | Bốn dòng, che bản đồ | Hai dòng: tên, giờ và trời |
| Sổ lưu làng | Khung kiểu cũ | Cùng khung với các bảng khác |
| Nút trong Sổ làng | So le | Thẳng hàng trên điện thoại |

## Đồ họa, còn lại

| Ưu tiên | Chỗ | Việc |
|---|---|---|
| Cao | Danh sách bài và hình trong 9 trạm học | Còn khoảng 270 emoji, mỗi máy hiện một kiểu. Vẽ bộ hình riêng, bắt đầu từ khoảng 55 hình ở danh sách bài |
| Cao | Màn chính, Hội đèn trăng, Én đưa thư, băng đầu Làng em và Sổ thị trưởng | Tranh bóng, nhiều chi tiết, lệch với nét khắc gỗ. Chọn một nét rồi vẽ lại |
| Vừa | Bản đồ hành tinh | Ba quả cầu mờ, chưa có nét mực |
| Vừa | Chợ Mây, Tàu tre, Đội cứu hộ, Vẽ tranh khắc | Khoảng trống lớn phía trên, cảnh chơi nhỏ |
| Vừa | Mật mã cổng đình, Thuyền đèn đôi bạn, Học liệu | Chủ yếu là chữ, thiếu hình |
| Thấp | Các mục gập trong Cài đặt, Góc phụ huynh | Mũi tên mặc định của trình duyệt |
| Thấp | iPhone, lúc mở bản đã cài | Có thể nháy nền trống trước màn chào vì chưa có ảnh khởi động theo từng cỡ máy |

## Thông báo

- Hai loại: làng vừa xong việc (nhà, luống rau), và lời mời học ở giờ bố mẹ chọn.
- Lời mời gửi vào ngày 1, 2, 4, 7 kể từ lần chơi cuối, rồi thôi. Tin làng cách nhau ít nhất ba giờ. Không báo từ 20:30 tới 6:30.
- Bật ở Cài đặt, mặc định tắt. Có nút Gửi thử, bật tắt từng loại, chọn giờ. Chạm vào tin thì tới đúng bảng.
- iPhone chưa cài thì mục này hướng dẫn thêm vào Màn hình chính.
- Máy chủ chỉ giữ địa chỉ nhận tin và mốc giờ, không có tên, tuổi, bài làm. [Cách bật](../../may-chu/README.md).
- Khi `sender` trong `dist/notify-config.js` còn trống, mục Thông báo không hiện.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Logo và 9 bìa mới, xem ở 5 khổ | Bảng còn lại ở trên |
| 2. Giao diện và thao tác | Đạt mô phỏng ở 390×844 và 768×1024 | Android, iPhone thật |
| 3. Cơ chế | Không có trò mới | |
| 4. Nội dung | Không đổi bài học | |
| 5. Kiểm thử | 575/575, `notify`, `play`, `touch`, `offline`, `navigation`, `progress`, `one-road`, `road`, `fest` | Tin đi qua Google và Apple thật |

Chưa đủ tiêu chí 3 và 4 của chuẩn Hội đèn trăng.

Phần mã hóa khớp ví dụ mẫu của RFC 8291. Máy chủ chạy được trên môi trường Cloudflare giả lập. `hud-smoke` cũ dừng ở dòng 14, trên main 1.7.0 cũng vậy, nên chưa dùng được.
