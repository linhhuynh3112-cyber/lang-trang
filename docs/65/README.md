# Mục 65 · Hội diều bốn gió · 0.11.0

Phiếu trước khi sửa ngày 16/12/2026 · main `cf3b9c7` · [LT-030](../../AUDIT_BACKLOG.md#lt-030). Sau bốn tem, trẻ thấy diều nhưng không điều khiển được. Trong phút đầu, từ màn chính hoặc sân, chọn mỗi cặp một cổng, dự tính dây còn hoặc thiếu rồi thả. Đường dây phải đi theo lựa chọn và dừng đúng chặng thiếu. So cùng màn chính và làng Người Trái Đất, thung lũng sáng nắng 82 ở 106%, thêm 83 ở 165%.

1. Tạo bốn vùng trời, diều chuyển động trên đường đã chọn. Cho trẻ tính phần dây qua ba chặng, so hai đường tới cùng đích, quan sát đoạn bị hụt, phân biệt tính sai và chọn đường quá dài. Thử thiếu, vừa đủ, dư. Giữ lựa chọn khi thoát, sửa một cổng bằng một lần chạm.
2. Gió đổi làm hỏng một chặng của đường vừa bay. Giữ hai chặng còn lại, quan sát dấu gió và sửa đúng chỗ. Mỗi miền góp một diều vào bộ sưu tập nhìn thấy khi quay lại. Thêm săn sao với bài toán ngược, tìm đường dùng hết dây và dữ kiện đổi khi chơi lại. So chiều sâu, hình ảnh, giao diện, truyện và phần thưởng với bốn bến và đua thuyền của 0.9.0.
3. Toán 4 T1 B2, cộng trừ số tự nhiên, nội dung tự soạn tách khỏi luật. Không thay tiến độ, nguồn thu, cấu trúc bản lưu, chương trình hay cơ chế 3D. Thử lại làng cũ, đèn và tem, hai thẻ, tải lại, không thưởng lặp. Dùng Node 22, chỉ mục, nâng ngoại tuyến, đo sân. Chạm, chuột, phím 390 × 844, 768 × 1024, kiểm tra ngang, giảm chuyển động và âm hiệu.

**Câu hỏi duyệt** · Khi gió đổi, trẻ có thể giữ hai cổng đúng, tìm khoản dây thiếu, sửa riêng cổng còn lại rồi áp dụng cách cộng trừ đó cho đường mới không?

## Cùng cảnh, cùng thiết bị mô phỏng

| 0.10.0 | 0.11.0 |
|---|---|
| ![Màn đầu cũ](end64-390-home.jpg) | ![Vào hội trong một chạm](kite65-390-home.jpg) |
| ![Sân 106%](end64-390-yard.jpg) | ![Diều bên trái sân 106%](kite65-390-yard.jpg) |
| ![Sân 165%](end64-768-yard.jpg) | ![Sân 165% có Hội diều](kite65-768-yard.jpg) |

Trong 60 giây đầu, từ màn chính hoặc sân, chạm diều một lần là có thể thả, cả khi chưa có tem. Trước đây phải hoàn tất Bưu trạm để xem diều kết hội và vẫn chưa thể điều khiển. Bây giờ trẻ chọn một trong hai cổng mỗi chặng. Vệt đứt báo đường dự tính, vệt liền cho biết đã bay tới đâu. Các số là lượng dây cần thả theo gió ở từng cổng, không đo theo khoảng cách trên màn hình.

| Chọn | Đang bay | Hụt chặng cuối |
|---|---|---|
| ![Bãi sông](kite65-390-intro.jpg) | ![Cá chép qua cổng](kite65-390-air.jpg) | ![Thiếu 1 m](kite65-390-short.jpg) |
| ![Còn 2 m](kite65-390-spare.jpg) | ![Gió đổi](kite65-390-gust.jpg) | ![Bay trọn](kite65-390-prize.jpg) |

## Chơi qua giao diện

- **Bãi sông**. Tự chơi ngoại tuyến trên Chromium 131, chạm mô phỏng 768 × 1024. Dự tính đúng vẫn có thể hụt đường. Với 16 m, chọn 7 + 7 + 3, thiếu 1 m. Đổi riêng cổng đầu thành 4, đoán dư 2, thả tới đích. Gió đổi cổng giữa thành 11. Thoát, tải lại vẫn giữ đường. Thiếu 2 m, đổi 11 thành 9 trong một chạm. Thêm hai thao tác dự đoán và thả là nhận Cá chép.
- **Đồi chè**. Cuộn 28 m, 12 + 6 + 15 thiếu 5. Đổi 15 thành 9 để dư 1. Gió đổi lần này ở cổng ba, 13 làm thiếu 3. Thoát và tải lại rồi thay bằng 10, lấy [Bướm vàng](kite65teaWin.jpg). Hai chặng đúng vẫn nguyên. Cùng một vị trí bấm như ở Bãi sông không sửa được chặng ba.
- **Săn sao**. Lần này phải dùng hết 15 m và thả lần lượt qua ba cổng. Chọn đường 7 + 5 + 3. Sau 7, thử 5, được nhắc cộng số đã thả. Thoát và tải lại vẫn qua cổng một. Chọn 12 rồi 15 nhận sao. [Tự sửa](kite65-768-reel.jpg) · [Bộ sưu tập](kite65-390-stars.jpg) · [Trở về](kite65-390-final.jpg). Có thể chọn lại từng miền đã có sao với dữ kiện khác.

## Đối chiếu với Hội đèn trăng

| Mặt đánh giá | Kết quả trên bản chạy | Khoảng cách còn lại |
|---|---|---|
| Mỹ thuật | Đạt. Thêm bốn dáng diều tự vẽ, đuôi đung đưa, mây trôi, chuyển từ bãi sông đến [đêm rằm](kite65-1280-sky3.jpg), bay theo đường trẻ chọn. Dùng lại cảnh nền của kho. | Hội riêng 2D. Sân 3D có lối vào và diều thưởng, không đổi mô hình. |
| Giao diện | Đạt. Dọc xếp theo chiều cao, [ngang](kite65-390-wide.jpg) đặt đường và thao tác cạnh nhau. Dấu chọn, số cổng, trạng thái chữ, phím Esc và tiêu điểm. | Bảng dự đoán có tới tám lựa chọn. Cần nghe thử với trình đọc màn hình. |
| Cách chơi | Đạt. So nhiều đường, sửa khi gió đổi, sau đó tự điều chỉnh dây qua ba cổng. Khác bài gom sen, dịch thước và đua thuyền. Đổi đường thay cả số và vị trí. | Có thể thử dần các nút dự đoán. |
| Cốt truyện và thưởng | Đạt trong hội. Mây đón đò, Mầm gọi bạn, Mực đón thuyền sen, Vừng gọi trăng. Mỗi miền có đoạn kết, một diều và một sao. Hiện số diều khi trở về. | Hệ quả trong truyện mới qua lời kể, chưa thấy bạn ra bến trong sân. |
| Học tập | Đạt về cơ chế. Toán 4, [T1 B2 tr.9](../47-52/52-bao-phu.md), m-add và m-subtract, ôn cơ bản, tăng độ khó qua tổng ba số, tìm hiệu và tích lũy. Đề tự soạn theo kỹ năng đã đối chiếu trong kho. Tách dữ kiện trong kite-lessons.js. | Chưa kiểm lại trực tiếp trang sách hay đo chuyển giao ở trẻ. |

**Trả lời câu hỏi duyệt**. Có thể sửa riêng một cổng, giữ hai chặng, giải tiếp với chặng khác và áp dụng cộng dồn trong Săn sao. So với bốn bến của 0.9.0, hội có đủ tuyến riêng, quyết định làm thay đổi đường bay, thử thách sau lượt đầu và bộ thưởng độc lập.

## Chất lượng và tiến trình

- Node 22.16, npm test 382/382, kiểm chỉ mục ngoại tuyến. Kiểm 168 lượt × 4 miền × 8 đường cho mỗi chế độ, kể cả mọi đường hợp lệ trước đổi gió. Kiểm khôi phục sai định dạng.
- Kịch bản trình duyệt bổ sung khi tắt WebGL, ngoại tuyến sau khi sẵn sàng. Hai khổ dọc 390 × 844 và 768 × 1024 có chạm, chuột, phím. Thêm máy tính 1280 × 720, xoay 844 × 390, giảm chuyển động ở 768, bật tắt âm, dự đoán sai và bỏ trống. Không tràn ở các màn đo, nút cao từ 44 px. Cả ba khổ chính đủ bốn diều và bốn sao, chơi lại và tải lại vẫn 4 + 4. Hai thẻ lần lượt sửa cùng đường, thẻ cũ nạp lại lựa chọn mới. Chưa mô phỏng ghi đúng cùng thời điểm.
- WebGL SwiftShader, làng 0.10.0 có một đèn và một tem bằng dữ liệu thử. Vào hội từ sân và thoát, ví, kho, tiến độ, đèn, tem giữ nguyên. Hồi quy Bưu trạm trên hai khổ. Diều và sao lưu cục bộ riêng theo miền, không cộng ví, không thay cấu trúc lưu làng hay đổi thưởng môn học.
- Đo sân riêng với Chromium, hạt 82, zoom 135%, đồng bộ đọc điểm ảnh, trung vị 9 sau 4 lần làm nóng, ms chi tiết/tiết kiệm. 390 từ 85,3/96,0 đến 120,4/98,3. 768 từ 138,8/143,3 đến 165,4/200,2. 390 CPU chậm 4 lần từ 118,8/145,5 đến 157,0/221,0. Bộ đo chỉ dựng Scene, không nạp hội, bản vẽ sân không đổi. Có tải thử khác cùng máy, chưa cô lập được nguyên nhân chênh lệch. Không suy ra tốc độ trên điện thoại.
- Chưa thử iPhone, Android thật, nhiệt, nghe âm thực tế, trình đọc màn hình hay quan sát học sinh. Lặp [quy trình thiết bị](../../QUALITY_STANDARDS.md#thiet-bi) và nhờ trẻ giải thích vì sao phải chọn 12 thay vì 5.
- Cả thử chuyển 0.10.0 → 0.11.0 và node tools/offline-smoke.mjs đều đạt. 390 giữ câu đang làm có số thứ tự 2, ví 40/20/8. 768 hoàn tất, ví 52/20/8. Chỉ là mô phỏng cho [LT-016](../../AUDIT_BACKLOG.md#lt-016).
- Tự chơi lại Săn sao Bãi sông ngay sau lượt 15 m. Cuộn đổi thành 23 m, chọn dưới, trên, dưới thay vì cả ba dưới. Các vạch 6, 16 và 23 m đưa diều đến đích. Vẫn chỉ có một sao cho miền đó.
- Đo lại lần lượt khi không chạy đồng thời kịch bản trình duyệt khác, cùng cấu hình. 390 từ 61,5/52,5 đến 62,1/70,7. 768 từ 110,3/126,7 đến 110,2/155,1. 390 CPU chậm 4 lần từ 85,2/73,1 đến 82,7/104,1. Chế độ chi tiết gần nhau, tiết kiệm dao động dù không đổi mã dựng sân. Cần đo máy thật.
