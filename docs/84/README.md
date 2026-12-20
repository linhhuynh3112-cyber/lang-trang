# Mục 84 · Đèn kéo quân · 0.30.0

## Phiếu trước khi sửa · 20/12/2026

Sau [Mục 83](../83/README.md), [LT-051](../../AUDIT_BACKLOG.md#lt-051). Đèn hiện chỉ sáng khi lân diễn. Trẻ chưa tự làm mặt đèn, chưa thể mang bóng đã chọn sang phố khác.

1. Trong 60 giây đầu từ sân, tìm xưởng từ Chợ nổi → Hải đồ hoặc kết quả múa lân. Chọn một trong bốn phố, nhìn bóng giấy và thay hai kích thước trên đèn. Đo số lần chọn tới xưởng và khi sửa riêng một cạnh.
2. Mỗi đơn phải có ít nhất hai cách viền hết dây. Thử thiếu và thừa, nhìn phần dây còn hoặc đoạn chưa phủ. Đổi khung treo có một cạnh cố định, tính cạnh kia để giữ nguyên chu vi. Phân biệt quên chia đôi và sai phép trừ. Đối chiếu Toán 4 Kết nối tập một Bài 4 tr.16, chu vi hình chữ nhật. Phần tìm cạnh ngược là vận dụng tự soạn.
3. Thắp đèn xem bóng chuyển động, ghé phố bên, đổi đơn và xem bộ sưu tập. Kiểm tra qua tải lại, hai thẻ, không cộng lặp, không đổi tài nguyên, tệp làng hay đèn múa lân. So cùng sân và Hải đồ, dọc và ngang, chạm, chuột, phím, dự phòng 2D và ngoại tuyến. Trẻ có thấy vì sao hai khung khác nhau có thể dùng cùng dây?

## Kết quả chơi · 20/12/2026

Gốc bb982f5 sau [#159](https://github.com/linhhuynh3112-cyber/lang-trang/pull/159), nhánh codex/den-84. Chromium 131, Linux, hồ sơ thử riêng, hạt 160. Tự chơi qua giao diện 2D ngoại tuyến. Ảnh sân 3D dùng SwiftShader.

**Trong phút đầu** · Từ sân chọn Chợ nổi → Hải đồ → Đèn kéo quân → phố. Bốn lần chọn để thấy dây quấn quanh mặt giấy, rồi mỗi lần bấm đổi một cạnh. Từ kết quả lân chỉ cần một lần chọn để nhận đúng đơn của phố. Cả hai đường trước đây đều không có xưởng. Đây là đường đã biết, chưa đo thời gian học sinh tự tìm.

![Trái trước và phải sau, sân 106% và Hải đồ](san.jpg)

**Phố Hội, 390 × 844** · Cùng múa lân 31 nhịp. Mầm rủ trâu xem múa lân. Khung 9 × 7 dư 8 cm dây, 11 × 10 thiếu 2 cm. Bấm giảm chiều cao một lần thành 11 × 9, thử viền lần nữa. Ngang vẫn 11. Đầu dây thừa chỉ báo còn dây, số cm chính xác hiện khi thử.

![Quà trước và sau, nhận đơn rồi sửa viền](via.jpg)

**Đổi khung treo** · Với thanh cao 8 cm, nhập 32 được nhắc chia đôi trước khi trừ. Gỡ, nhập 1, tải lại, vào đúng phố vẫn thấy 1. Thêm 2, đèn sáng. Bóng trâu chạy sau lớp giấy, có thể dừng. Hai ảnh liên tiếp cách khoảng một giây.

![Đề, lỗi, quay lại và chuyển động sau khi thắp](treo.jpg)

**Câu hỏi duyệt** · Nút so khung cho xem lại 11 × 9 và 12 × 8 với cùng 40 cm dây. Tăng ngang một thì phải bớt cao một. Đổi đơn sang 34 cm, tự viền 10 × 7. Lần này thanh ngang có sẵn dài 12, phải tìm chiều cao 5. Một bóng trâu trong bộ sưu tập, Hải đồ ghi riêng lân 1/4 và xưởng 1/4. Bóng gắn với phố đặt hàng. Ghé phố bên để làm đèn của phố ấy, vẫn xem được cả bộ tại xưởng.

![Khung cũ, đơn khác, quà, bộ sưu tập, Hải đồ và khung treo đầu tiên](doi.jpg)

**Biến thể 768 × 1024** · Phố Cốm dư 2 rồi thiếu 2. Sửa ngang 11 thành 10. Nhập 17 với thanh 11 được nhắc đây mới là tổng hai cạnh kề. Gõ 6 để thắp. Khung 10 × 7 và 11 × 6 cùng cần 34 cm.

![Phố Cốm từ chọn phố đến so khung](tho.jpg)

Tiếp tục Ngõ Trà 36, Bến Đò 38, Phố Hội 40. Sau tải lại vẫn đủ bốn bóng, ví Toán / Tiếng Việt / Anh giữ 28 / 20 / 8. Mỗi phố lưu tỉ lệ mặt đèn tự viền lần thành công gần nhất trong trình duyệt này.

![Cá, cò, trâu và bốn bóng sau tải lại](pho.jpg)

![Ngang 844 × 390 và 1280 × 800](ngang.jpg)

## So với [Hội đèn trăng](../63/README.md)

Đạt mức thay đổi qua mô phỏng. Thay cho hành trình gom sen và đua thuyền ở bốn bến, mỗi phố giao một vật cần thiết kế rồi đổi cách treo. Cảnh phố ven sông, bốn bóng cắt giấy, viền và chuyển động là phần mỹ thuật mới trong xưởng 2D. Sân 3D giữ nguyên. Lời nhờ tạo lý do làm đèn, hệ quả dừng ở đèn của từng phố. Chưa có diễn biến quan hệ dài hạn.

Toán 4 Kết nối tri thức với cuộc sống tập một, Bài 4 tr.16 có biểu thức chu vi (a + b) × 2. Dựng khung là bước dễ, có thể dò bằng dấu cộng trừ. Tìm cạnh là bước vận dụng ngược tự soạn, cần tính với số mới, không có vị trí đáp án để nhớ. Vẫn có thể thử số nhiều lần. Chưa có quan sát trẻ giải thích hoặc tự chuyển cách làm. Dữ liệu nằm ở shadow-grade4.js, luật ở shadow-game.js.

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | via, treo, pho · dây khép, bóng trâu chạy, đèn sáng quanh sông | Xem màu trên máy thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | san, ngang, tho · hai lối vào, nút ≥ 44 px trong các trạng thái đã đo, trả tiêu điểm về Hải đồ | Thử trình đọc màn hình |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | doi · 4 phố × 4 đơn, mỗi đơn có ít nhất hai khung. Đổi thanh cố định theo lựa chọn | Quan sát trẻ tự chọn tỉ lệ |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | tho, pho · chu vi, tìm cạnh và sưu tập 4 bóng | Đề nghị trẻ giải thích |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | shadow-smoke trên làng mới và mẫu cũ thiếu history, so nguyên chuỗi lưu và thử hai thẻ | Thử thêm bản lưu thực |
| Tiêu chí riêng của mục | Đạt | 16 đơn, kiểm từng cặp cạnh cho phép và đáp số 1–99, không dùng lại đúng khung vừa làm | Kiểm tra LT-051 trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | [Tiến độ](../../PROGRESS.md#den-84), [lộ trình](../../ROADMAP.md), chỉ lưu nháp và bóng riêng | Không đồng bộ giữa máy |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | san · hạt 82 nắng, đối chiếu thêm 52%, 144%, 270%. Lối vào mới ở Hải đồ và quà lân | Theo dõi trẻ tự tìm |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | 390 × 844, 768 × 1024, 844 × 390, 1280 × 800, chạm mô phỏng, phím, chuột, xoay, giảm chuyển động | Thử cảm ứng thật |
| Bản lưu, thưởng và ngoại tuyến | Đạt | offline-smoke, số 1 còn sau tải lại, đổi đơn vẫn một bóng mỗi phố | Không cam kết khi xóa dữ liệu trang |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Mô phỏng và kiểm thử cục bộ dưới đây | Xem riêng Actions của đúng commit, thử 10 phút trên iOS và Android |

Chạy npm test (439/439, gốc 437/437), node checks/offline.mjs --check, các tệp .mjs trong tools gồm shadow-smoke, chart-smoke, lion-smoke và offline-smoke. Hai bài Hải đồ và lân cũng chạy trên gốc. Không có lỗi ở các lượt này.

Sân SwiftShader, hạt 82, nắng 135%, đo như world-benchmark. Trung vị ba lượt xen kẽ, mỗi lượt bỏ 4 khung đầu, lấy trung vị 9 khung, đơn vị ms chi tiết / tiết kiệm trước → sau. 390 là 83,0 / 80,3 → 80,6 / 61,3. 768 là 135,3 / 125,4 → 129,6 / 125,1. 390 CPU chậm 4 lần là 90,7 / 91,3 → 92,9 / 78,4. Có nhiễu tải máy, nhất là lượt đầu. Đây là thời gian vẽ sân đồng bộ, chưa đo tốc độ hiển thị xưởng trên điện thoại thật.
