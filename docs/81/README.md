# Mục 81 · Máng tre bản Mây · 0.27.0

## Phiếu trước khi sửa · 20/12/2026

Sau [Cống nước](../80/README.md), [LT-048](../../AUDIT_BACKLOG.md#lt-048). Trẻ đang bơm qua đường nước có sẵn. Lần này trẻ sẽ tự chọn giúp lúa hoặc sen trước, nối bốn đoạn tre xuống dốc, tính số mét còn cho thửa kia và tận dụng máng đã dựng. Đổi thứ tự để tìm nhánh chung, đổi vụ để gặp cách chia mới. Tám dấu theo bốn bản và hai thứ tự, chỉ trên trình duyệt. Giữ kho, tệp làng, luật chở hàng và học liệu cũ.

Trong 60 giây từ Hải đồ, cần thấy lối lên bản, guồng nước quay, hai thửa khô, đặt được đoạn đầu và nhận ra các chỗ nối kế tiếp. So cùng Hải đồ, sân 106% và lượng kho. Đo số tuyến tự lắp, số lần tháo để sửa nhánh, số thửa giữ được sau tải lại và dấu khi chơi lại. Thử biến thể khác số, đảo thứ tự, nhảy bậc, sai tổng và sai phép trừ. Chỉ đạt khi nước chạy dọc đường đã chọn, từng thửa biến đổi riêng, nhìn lại được thành quả, không mất phần đúng. Đối chiếu năm tiêu chí [Hội đèn trăng](../../QUALITY_STANDARDS.md#chuan-hoi-den) trước phát hành.

## Chơi thử trên codex/mang-tre-81 từ 07dd007 sau [#152](https://github.com/linhhuynh3112-cyber/lang-trang/pull/152)

Trong 60 giây từ Chợ nổi → Hải đồ, thấy nút Máng tre bản Mây kèm số dấu, chọn tưới lúa trước, thấy guồng quay giữa hai nhà sàn, hai ô đất khô. Chạm +4, hai cọc nối tiếp hiện dấu + và đoạn tre đầu hiện trên sườn. Trước đây chỉ có đường nước cố định. Nay mỗi lượt tự nối hai tuyến, mỗi tuyến bốn bậc.

![Hàng trên trước, hàng dưới sau. Sân 106% bên trái, Hải đồ bên phải](san.jpg)

Chơi qua giao diện Chromium 131, hồ sơ riêng ngoại tuyến hạt 147, 2D dự phòng. Thử cả hai khổ dọc, chạm, chuột, Enter, Backspace, Escape và phím số. Không có người chơi thật tham gia.

1. **Giữ đầu máng.** Bản Mây, thử nhảy xuống bậc ba bị từ chối. Nối 4 + 3 + 2 + 4, thiếu 3 m. Chạm lại cọc 3 m rồi nối 5 và 4. Ba lần chạm để sửa thay vì gỡ hai đoạn rồi lắp hai đoạn trong bốn lần. Dẫn nước, ruộng lên lúa và ao còn khô.
2. **Chừa tre cho sen.** Điền 19, game chỉ ra 19 + 16 = 35, chưa đủ 36. Gõ lại 2 rồi tải lại giữa phép tính. Còn nguyên chữ số 2 và ruộng lúa. Điền tiếp 0. Chọn đường 7 + 9 + 8 + 6 bị dài hơn 10 m. Quay về guồng một lần thay cho bốn lần gỡ. Dùng lại 4 m đầu với chi phí 0, nối 6 + 8 + 6, thấy cả hai thửa đủ nước. Lượt đầu nhận một dấu.
3. **Đảo thứ tự.** Sen dùng 24, lúa dùng thêm 12. Dấu thứ hai. Sang vụ khác, đường sen cũ thành 23 m trong khi cần 20. Đổi cọc đầu, dùng 3 + 5 + 7 + 5, còn 10. Tận dụng hai đoạn 3 và 5, chỉ thêm 4 + 6. Tải lại vẫn hai dấu, ví 28/20/8.
4. **Đổi bản.** Trên 768 × 1024 trước chỉnh tỉ lệ guồng, thử thêm Dốc Gió (18 và 12, chung hai đoạn), Đồi Sim (27 và 29), Thung Nắng (31 và 24). Về Hải đồ, tải lại vẫn 5/8. Sau chỉnh tỉ lệ đã chơi lại Bản Mây hai thứ tự và đổi vụ trên 390 × 844, chạy lại kịch bản bốn khổ.

![Đổi đoạn thứ ba rồi mở nước, lúa mọc](lua.jpg)
![Tính sai, trở lại, đi quá dài, về guồng, dùng chung rồi thấy sen nở](sen.jpg)
![Sen trước, hai dấu, dùng lối cũ ở vụ sau rồi hoàn thành và trở lại](vu.jpg)

## Đánh giá

- **Mỹ thuật.** Cảnh SVG riêng với địa hình tầng, guồng, đường tre, dòng nước, cây và ánh đêm. Dốc Gió có diều, Đồi Sim có bụi hoa, Thung Nắng có đèn. Đã tách guồng để giữ hình tròn ở khổ ngang. Sân 3D giữ nguyên. Ở 52%, 106%, 144%, 270% không thấy thay đổi bố cục khi so ảnh cùng làng Người, Trái Đất, thung lũng hạt 82 nắng, cùng thời điểm, Chromium SwiftShader 390 × 844. Cảnh máng còn ít chuyển động nhân vật hơn Hội đèn.
- **Giao diện.** Dọc đặt bảng tính dưới đồi, ngang đặt bên cạnh. Tên thửa, dấu +, dấu kiểm, số và lời nhắc hỗ trợ khi không nghe âm thanh. Lối lên bản nằm trong Hải đồ, cần quan sát xem trẻ tự tìm được không.
- **Cách chơi.** Dựng đường theo địa hình, tách nhánh và chỉnh một phần. Đã loại gợi ý dẫn vào ngõ cụt ở thửa thứ hai. Đổi thứ tự làm đổi số mét phải tính. Bốn bộ số xoay vòng nên có thể học thuộc sau nhiều vụ.
- **Cốt truyện.** Mạ chờ cấy, sen chờ nở. Tưới bên nào trước thì bên ấy có nước trước. Hệ quả còn trên thửa khi mở lại, chưa có hội thoại dài hoặc thay đổi quan hệ trong làng.
- **Học tập.** Toán 4, Kết nối tri thức với cuộc sống, tập một, Bài 2 tr.9, ôn cộng trừ trong phạm vi 100 000. Số nhỏ hơn bài trong sách, khó ở chỗ phải lập đường đi, tính phần còn và tránh tính hai lần đoạn chung. Bài toán tự soạn, dữ liệu ở flume-grade4.js. Có thể thử nhiều đường nhưng phải tự nhập số, không có ô đáp án để nhớ vị trí. Chưa đo khả năng giải thích của học sinh.

So với [Hội đèn trăng](../63/README.md), tự đánh giá đạt mức thay đổi ở phạm vi trải nghiệm mới. Bốn bản và tám dấu gắn với việc thiết kế, chia vật liệu và điều chỉnh tuyến. Mỗi thành quả biến đổi cảnh và giữ lại để xem khi trở về. Hội đèn có nhiều loại trò riêng hơn, còn ở đây hai thử thách nối nhau bằng cùng lượng tre và hình máng đã lắp.

![Máy tính bảng dọc, chọn bản, kiểm tra lại, hoàn thành](doc.jpg)
![Ngang 844 và 1280, trước khi nối và sau khi tưới](ngang.jpg)

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Guồng và ruộng](lua.jpg), [ao](sen.jpg) | Xem trên máy thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Dọc](doc.jpg), [ngang](ngang.jpg), xoay giữa phép tính, nút từ 44 px | Thử trình đọc màn hình |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | [Đảo thứ tự, đổi vụ](vu.jpg) | Quan sát cách trẻ chia tre |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | Bốn bản, dấu theo thứ tự, 36 − 16 và 36 − 24 | Hỏi trẻ vì sao đoạn chung tính 0 |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | Làng mới, làng thiếu history, hai thẻ và tải lại, chuỗi lưu làng không đổi | Dấu theo trình duyệt, không theo tệp làng |
| Tiêu chí riêng của mục | Đạt | Duyệt toàn bộ nhánh của 32 tổ hợp bản, vụ và thứ tự, mỗi tổ hợp có đúng một lời giải trọn vẹn | Xác minh lại trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | [LT-048](../../AUDIT_BACKLOG.md#lt-048), không đổi kiến trúc, kho, chương trình hay tệp làng | Chờ nhật ký sau xác minh |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Cùng sân và Hải đồ](san.jpg) | Theo dõi khả năng tìm lối vào |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Giữ đoạn đầu, giữ thửa đúng và đổi nhánh bằng chạm, chuột, phím | Thử bàn phím ngoài |
| Bản lưu, thưởng và ngoại tuyến | Đạt | Chơi lại giữ 2/8, cập nhật ngoại tuyến hai khổ dọc | LT-016 chờ iOS thật |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Kết quả mô phỏng bên dưới | Chỉ hợp nhất khi Actions đạt đúng đầu PR |

Node 22, npm test 430/430 trước và 432/432 sau, node checks/offline.mjs --check, node tools/offline-smoke.mjs. Phục vụ dist qua HTTP, đặt CHROMIUM, chạy node tools/sluice-smoke.mjs trước và sau, node tools/chart-smoke.mjs và node tools/flume-smoke.mjs sau ở 390 × 844, 768 × 1024, 844 × 390, 1280 × 800. Máng tre có kiểm tra lỗi console, xoay, giảm chuyển động ở 768, tắt âm, thẻ cũ, tiêu điểm khi thoát và tải lại không có mạng. Ở 390 × 844, còn thử nhập số khi thẻ khác đã chia tre. Đã sửa lỗi đặt tiêu điểm vào nút biến mất, giữ thông báo để người chơi biết thẻ khác vừa đổi máng. Đã sửa lỗi cú pháp phần vẽ trong khi phát triển, thêm kiểm tra dựng cảnh và chạy lại.

**Đo sân 3D** · Chromium 131 SwiftShader, hạt 82 nắng 135%, đồng bộ đọc điểm ảnh theo world-benchmark. Loại lượt chạy đồng thời với bài thử trình duyệt do tải máy biến động. Đo lại xen kẽ ba lượt mỗi bản, bỏ bốn lần đầu mỗi lượt, trung vị của chín lần rồi trung vị ba lượt. Đơn vị ms trước → sau.

| Khổ và CPU | Chi tiết | Tiết kiệm |
|---|---|---|
| 390 × 844 | 72,2 → 75,7 | 68,5 → 64,9 |
| 768 × 1024 | 115,8 → 112,7 | 124,8 → 127,7 |
| 390 × 844 chậm bốn lần | 83,2 → 87,6 | 80,0 → 91,1 |

Ở chế độ tiết kiệm khi làm chậm CPU, trung vị tăng 11,1 ms, ba lượt trước 73,1–90,1 và sau 71,4–92,9. Mã vẽ sân không đổi. Chưa quy được chênh lệch cho bản mới, chưa đo tốc độ hoạt cảnh máng trên [máy thật](../../QUALITY_STANDARDS.md#thiet-bi).
