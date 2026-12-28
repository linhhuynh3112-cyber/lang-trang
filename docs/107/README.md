# Mục 107 · Làng lên nét mực · 2.2.0

Nhánh `claude/net-muc-ban-do`, chồng lên Mục 106. Hợp nhất #199 trước.

![Từng cặp trước và sau: trưa, đêm, chiều](net-muc.jpg)

| Phần | Trước | Sau |
|---|---|---|
| Nét vẽ | Bản đồ 3D không viền, lệch với tranh truyện | Viền mực nâu đen quanh nhà, cây, người, bờ đất. Nét mảnh dần khi nhìn xa |
| Ánh sáng | Đều | Bóng mây trôi qua ruộng, bếp lửa và đèn tỏa sáng ban đêm, bốn góc tối nhẹ |
| Màu | Cỏ buổi trưa bị chói, gần màu neon | Phần sáng dịu lại, giữ độ đậm |

## Giữ cho máy yếu chạy được

- Cần WebGL 2. Máy chỉ có WebGL 1 vẫn dùng cách vẽ cũ.
- Máy báo có từ 2 GB bộ nhớ trở xuống không bật nét viền.
- Khi bản đồ phải giảm độ nét vì chậm, nét viền tắt hẳn trong lần chơi đó, tránh bật tắt liên tục. Chọn Chi tiết trong Cài đặt thì giữ nét viền.
- Trình điều khiển đồ họa báo lỗi thì bỏ nét viền, bản đồ vẫn vẽ tiếp.
- Giảm chuyển động: bóng mây đứng yên, không có quầng sáng.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Trái Đất lúc trưa, chiều, đêm, mưa. Mặt Trăng và Sao Hỏa ban ngày. Khổ 390×844, mật độ 2 | Máy thật |
| 2. Giao diện và thao tác | Chạm, kéo, xoay không đổi | |
| 3. Cơ chế | Không đổi | |
| 4. Nội dung | Không đổi | |
| 5. Kiểm thử | 589/589, `navigation` ở 390 và 768 | **Chưa đo tốc độ trên điện thoại thật.** Máy thử không có card đồ họa nên số đo ở đây không nói lên điều gì |
