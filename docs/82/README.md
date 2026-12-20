# Mục 82 · Xe hàng mùa gặt · 0.28.0

## Phiếu trước khi sửa · 20/12/2026

Sau [81](../81/README.md), [LT-049](../../AUDIT_BACKLOG.md#lt-049). Hiện lúa chín và sen nở nhưng trẻ chưa thể giao mùa gặt cho người trong phố. Mở ngay từ hai thửa đã tưới hoặc từ bảng chọn bản. Trong 60 giây đầu kể từ lúc thu hoạch, cần thấy xe đạp, hai dãy nhà Việt và đặt được kiện đầu tiên theo địa chỉ trên phiếu.

Trẻ chọn thứ tự giao, dựa vào chữ số tận cùng và bước nhảy hai để tìm cửa bị mờ số. Đến chiều về, đổi hướng, chuyển từ tìm nhà sang tự khôi phục biển số để nhận quà của phố. Bốn phố, hai cách chở, đổi số và vị trí ở chuyến khác. Dấu riêng trên trình duyệt. Không tiêu sản vật, đổi tệp làng, kinh tế hay luật tưới.

So cùng cảnh kết thúc, đếm số nhà giúp được, số thao tác sửa một địa chỉ, số phần đúng giữ qua tải lại và số dấu sau khi chơi lại. Chỉ đạt khi xe tới đúng cửa, từng nhà thay đổi, chỉ rõ sai dãy hay sai bước, không cần làm lại phần đúng và không cộng trùng. Đổi phố để kiểm tra khả năng vận dụng. So năm tiêu chí [Hội đèn trăng](../../QUALITY_STANDARDS.md#chuan-hoi-den), thử cả dọc và ngang.


## Kết quả trên codex/xe-hang-82 từ f9c5389 sau [#154](https://github.com/linhhuynh3112-cyber/lang-trang/pull/154)

**60 giây đầu sau thu hoạch.** Chợ nổi → Hải đồ → Máng tre bản Mây → Bản Mây, lúa trước. Dẫn 4 + 3 + 5 + 4, nhập 20, tận dụng máng đầu và nối 6 + 8 + 6. [So cùng góc](san.jpg), hàng trên 0.27.0, dưới 0.28.0. Trước đây dừng ở hai thửa, không có địa chỉ để giao. Nay chạm **Chở mùa về** một lần đã tới Phố Cốm, thấy gạo 22, hai dãy 20–26 và 21–27. Chạm cửa thứ hai dãy trên, xe rời mép trái, người nhận bước ra, kiện sen 25 lên xe. Có thể vào thẳng từ bảng Máng tre để chọn chuyến.

**Thử qua giao diện ngoại tuyến** trên Chromium 131 với hồ sơ riêng, không dùng bản lưu người chơi.

- 390 × 844, hạt 156. Chọn dãy dưới cho 22, được nhắc chữ số tận cùng. Chọn cửa 24, được nhắc bước nhảy 2. Sửa bằng một chạm vào cửa 22 rồi tự đổi sang giao 24 trước 25. Kết quả từ 0 lên 3 nhà có người nhận. Chiều về nhập 31 cả hai ô. A đúng, B sai. Gỡ chữ số cuối, tải lại, vào cùng chuyến, A vẫn sáng và B còn 3. Gõ 2 rồi Enter. Tổng cộng ba thao tác sửa kể cả gỡ, giữ cả ba kiện và một biển đúng. Nhận bánh cốm cùng dấu 1/8.
- Chuyến mới có dãy trên 111, 109, 107, 105. Chọn lại cửa cũ cho 108 bị từ chối. Điền 114 và 117 trên đường về, vẫn 1/8. Đổi sang hai sen, sửa 84 và 83, lên 2/8. Ngõ Trà cần 56 và 59, lên 3/8. Ví giữ 28/20/8. [Các bước màn dọc](doc.jpg) gồm ảnh kiểm thử lặp lại và kết quả chuyến mới.
- 768 × 1024, hạt 156. Từ thu hoạch đi thẳng, thử lại hai lỗi, dùng chuột giao 22, đổi kiện bằng chạm, Enter quay xe. [Xe đến nhà](giao.jpg). [Thoát bằng Esc, trở lại sau khi gỡ một số, hoàn tất](ve.jpg). Sang [Bến Đò](doi.jpg), đếm lùi từ 86, giữ 83, sửa 86 thành 84 để nhận cơm nắm. Dấu thứ hai trong hồ sơ này. [Khổ ngang](ngang.jpg) đặt phố và bảng cạnh nhau.

## Đánh giá so với [Hội đèn trăng](../63/README.md)

- **Mỹ thuật.** Cảnh phố riêng bằng SVG tự vẽ, nón lá, sọt hàng, mái ngói, đò và ao sen. Từ trưa qua chiều tới đêm, từng cửa có người nhận, đom đóm sáng. Sân 3D giữ nguyên. Cử động người nhận còn đơn giản, nhà dùng chung dáng.
- **Giao diện.** Hai lối vào trong Máng tre, đổi kiện và chạm cửa trực tiếp, phím số, Backspace, Enter, Esc. Có chữ, viền, dấu kiểm và nhãn vị trí. Quay về đúng nút mở. Tìm từ sân lần đầu vẫn qua nhiều lớp hơn Hội đèn.
- **Cách chơi.** Tự xếp thứ tự ba điểm đến rồi đổi vai từ tìm cửa sang sửa biển. Hai cách chở cho mỗi phố và tám lượt số mỗi cách. Đổi hướng buộc xem lại cả mốc lẫn bên đường. Thứ tự giao không thay số dấu.
- **Cốt truyện.** Mùa gặt phục vụ chợ sớm, ấm trà, đội chèo và cỗ rằm. Người nhận xuất hiện và tặng quà theo phố. Mở lại thấy dấu và kết quả chuyến đã xong. Quà mang ý nghĩa trong chuyến, không nhập kho hay đặt vật mới trên sân.
- **Học tập.** Đã đối chiếu sách trong thư viện, Toán 4 Kết nối tri thức với cuộc sống tập một, Bài 3 trang 12, số chẵn và số lẻ theo chữ số tận cùng, hai dãy nhà. Số hai đến ba chữ số, tìm cửa dễ hơn tự điền khi đảo hướng. Đơn hàng và chiều về tự soạn. Có thể thử mò lượt đi, nhưng lượt về phải ghi hai số mới. Chưa có căn cứ về mức tự làm của học sinh. Dữ liệu lớp, môn, bài, kỹ năng và phố tách trong courier-grade4.js.

**Tự duyệt đạt mức thay đổi của Hội đèn trong phạm vi mô phỏng.** Bằng chứng là hành trình mới có hai kiểu suy luận nối tiếp, đổi được thứ tự, có hồi đáp tại từng nhà và mục tiêu quay lại ở bốn phố. Không tính phần tưới hay sân cũ vào mức thay đổi.

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Xe, nhà nhận hàng](giao.jpg), [phố lên đèn](ve.jpg) | Đánh giá chuyển động trên máy thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Dọc](doc.jpg), [ngang](ngang.jpg), chuột, phím, chạm, xoay, nút từ 44 px | Thử bàn phím ngoài |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | Giao 22, 24, 25 rồi quay xe sửa biển, chuyến sau đổi mốc và chiều | Quan sát cách trẻ chọn dãy |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | [Bến Đò](doi.jpg), chẵn lẻ, đếm lùi, cơm nắm, dấu riêng | Xem trẻ tự suy luận tới đâu |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | Làng mới, bản cũ thiếu history, so toàn chuỗi lưu, hai thẻ | Chưa thử trình đọc màn hình |
| Tiêu chí riêng của mục | Đạt | 64 tổ hợp chuyến và lượt, hai loại lỗi, giữ biển đúng, chơi lại 1/8 | Xác minh trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | [LT-049](../../AUDIT_BACKLOG.md#lt-049), giữ kiến trúc, tệp làng, luật kinh tế và chương trình | Chờ ghi kết quả trên main |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Sân và thu hoạch](san.jpg), thêm đường vào ngay khi tưới xong | Theo dõi khả năng tìm đường |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | 31 → 32, 86 → 84, giữ A qua thoát và tải lại | Kiểm tra với học sinh |
| Bản lưu, thưởng và ngoại tuyến | Đạt | Chơi mất mạng, dấu lưu riêng trên trình duyệt, không cộng trùng | Xóa dữ liệu trình duyệt sẽ mất dấu |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Kết quả môi trường mô phỏng bên dưới | Chỉ hợp nhất khi Actions đúng đầu PR đều đạt |

Node 22, npm test 432/432 trước, 435/435 sau. Chạy node checks/offline.mjs --check, node tools/offline-smoke.mjs (cập nhật và mở lại ở hai khổ dọc). Phục vụ dist qua HTTP, đặt CHROMIUM, chạy node tools/flume-smoke.mjs trước và sau, node tools/courier-smoke.mjs sau ở 390 × 844, 768 × 1024, 844 × 390 và 1280 × 800. Thử 2D dự phòng, tắt âm, giảm chuyển động ở 768, xoay lúc sửa, kiểm tra tràn, tiêu điểm, lỗi console và tải lại. Thẻ cũ ở 390 nhận cảnh báo khi đổi kiện sau khi thẻ kia vừa giao.

Sân WebGL cùng Người, Trái Đất, thung lũng, hạt 82, sáng nắng, 390 × 844, cố định nhịp vẽ. 52% thấy bờ và rừng, 106% thấy sân, bếp và lối Chợ nổi, 144% và 270% thấy nhóm người gần bếp. Không thấy thay đổi bố cục có chủ đích hay mất vật thể. Đối chiếu thêm hạt 156 ở 2D. LT-018 được đo riêng trong [nhật ký](../../AUDIT_BACKLOG.md#lt-018).

### Thời gian vẽ sân 3D

Chromium 131 SwiftShader, hạt 82 nắng 135%, theo world-benchmark, đồng bộ đọc điểm ảnh. Chạy xen kẽ ba lượt mỗi bản, mỗi lượt bỏ bốn mẫu đầu rồi lấy trung vị chín mẫu tiếp. Trung vị ba lượt tính bằng ms, trước → sau.

| Khổ và CPU | Chi tiết | Tiết kiệm |
|---|---|---|
| 390 × 844 | 73,9 → 64,1 | 69,3 → 69,9 |
| 768 × 1024 | 122,0 → 110,2 | 124,4 → 123,2 |
| 390 × 844 chậm bốn lần | 80,3 → 83,5 | 75,4 → 86,6 |

Đo thêm bốn cặp theo thứ tự ngược ở ô chậm bốn lần, tiết kiệm. Trung vị cả bảy cặp 74,4 → 80,1 ms, khoảng 70,7–82,6 và 72,4–96,1. Cả 61 tệp JS truy theo import của scene.js và world.js giống nhau từng byte. Bài đo dựng sân riêng, không mở phố. Chưa xác định nguyên nhân dao động, không suy ra tốc độ hoạt cảnh giao hàng. iPhone và Android thật 10 phút, nhiệt, pin và quan sát trẻ lớp 4 đều **Chưa thử**.
