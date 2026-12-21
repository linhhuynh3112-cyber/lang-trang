# Mục 91 · Dẫn đom đóm về nhà · 0.37.0

## Phiếu trước khi sửa · 21/12/2026, 10:04

Sau Mục 90, gốc ec46ef2. Khi tua về giây 0 ở Vịnh đá, lời vẫn báo Tí về vịnh. [LT-058](../../AUDIT_BACKLOG.md#lt-058) tái hiện một phần. Trẻ xem được cuộc đua nhưng chưa dùng được thời điểm của hai thuyền để điều khiển một sự kiện khác. Chọn việc này để kiểm tra khả năng vận dụng sau khi đã cân hai tổng.

1. Đồng bộ lời kể khi tua, so giây 0, trước trống một giây và lúc trống vang. Đây là bảo trì. Giữ kết quả, đèn và ví.
2. Trong 60 giây đầu từ kết quả đua, mở rừng đom đóm, chọn lúc bật và thời gian sáng, thử cho đàn bay. So cùng kết quả trước và sau. Mỗi bến có hai lần dẫn đường. Lần đầu từ lúc thuyền thứ nhất chèo xong tới khi thuyền kia chèo xong. Lần sau từ khi sáng chiếc đèn đầu của một thuyền tới trống. Đổi đề hoặc bến phải tính lại. Dùng chính cách xếp đèn đã lưu. Đối chiếu Toán 4 Kết nối tri thức tập một, Bài 19 tr. 66–67, đổi phút ra giây rồi cộng trừ. Không thêm chương trình.
3. Đo số thông số có thể chỉnh riêng từ 0 lên 2. Thử bật muộn, tắt sớm, giữ mốc đúng khi sửa, thấy đàn dừng ở chỗ hết sáng rồi bay về tổ. Giữ tiến độ khi thoát, thưởng một tổ sáng mỗi bến. Thử đề khác, hai thẻ, làng cũ, ví rỗng, ngoại tuyến và giảm chuyển động. Không thay lưu làng, kinh tế, bản đồ hay kiến trúc.
4. Đối chiếu năm tiêu chí Hội đèn trăng với ảnh cùng cảnh 390 × 844 và 768 × 1024, thử thêm ngang, chuột, phím, chạm. Câu hỏi duyệt là trẻ có thể dùng hai mốc để tìm khoảng sáng, nhận ra mốc sai và áp dụng lại khi lịch đua thay đổi hay không?

## Kết quả chơi · 21/12/2026

Gốc `ec46ef2` (0.36.0), nhánh `codex/dom-dom-91`. Chạy từ dist trên Chromium 131 Linux, hồ sơ thử riêng. Làng cũ Người Trái Đất, thung lũng hạt 82, nắng, ngoại tuyến sau khi bộ đệm sẵn sàng. Chợ nổi → Sân hội → Đôi thuyền → Vịnh đá. Màn chính giữ nguyên. Trong 60 giây đầu **từ kết quả đua**, nút vàng mở đầm đêm. Chỉnh hai thanh, nhìn giờ tắt và thử ngay. Làng mới phải vượt cả hai lượt đua trước. Chưa đo thời gian tự tìm đường của học sinh.

### Cùng Vịnh đá · 390 × 844, 106%

Chia sai ban đầu, Sen muộn và Rồng sớm 15 giây. Đổi đèn 35 với 50 rồi chuyển 20 sau khi nước đổi. Cả hai cùng về ở 140 giây. Trên main, tua về 0 hoặc 139 vẫn báo Tí đã về dù hình thuyền và đèn đúng. Trên nhánh, Home báo chưa rời bến, 139 báo đang thắp đèn, End mới nhận đèn. Không cộng thêm đèn khi tua. So theo hàng, bên trái trước, bên phải sau.

![Vịnh đá lúc trống, giây 0 và giây 139](tua.jpg)

**Hành động mới.** Từ 0 lên 2 đại lượng có thể điều chỉnh độc lập sau cuộc đua. Bật ở giây 0 làm ếch thức. Đặt 15 rồi để sáng 5 giây, đàn dừng ở giây 20. Giữ 15, tăng lên 60 để tới tổ ở giây 75. Vệt sáng dài ra theo quãng bay. Gợi ý chỉ cách trừ, phản hồi nhắc giữ phần đúng.

![Mở đầm, bật sớm, tắt sớm, đang bay, về tổ và nhận nhiệm vụ sau](bay.jpg)

Đàn sau cần đèn đầu của Sen, bật ở 15 + 20 = 35. Cho sáng 110 giây thì đèn vẫn bật lúc trống 140. Một phím ← giảm 5 giây, một lần Dẫn đường để xem kết quả. Khi sáng vừa đủ 105 giây thì tổ sáng. Trước đây chưa có lượt dẫn đàn để so số lần sửa. **Đề khác** đổi trống thành 155, Rồng chèo xong lúc 40, Sen lúc 60. Hai khoảng lần này là 40 → 60 và 90 → 155 (40 + 50 rồi thêm 65). Chỉ còn một sao tại Vịnh đá, bộ đèn 1/4 và ví 28/20/8.

![Tắt muộn, sửa đúng, đổi dữ kiện và về lại danh sách bến](de-khac.jpg)

### Đầm súng · 768 × 1024, 165%

Tua cùng cuộc đua 120 giây. Bật 40 quá muộn, lùi một nấc về 35, giữ 5 giây. Đàn sau lấy 35 + 20 = 55. Thoát, tải lại ngoại tuyến, vẫn còn 55. Chỉnh 65 giây, bấm chuột dẫn đường, 55 + 65 = 120. Mở lại thấy tổ sáng. Luân phiên chạm mô phỏng, phím và chuột. Kiểm tra thêm bố cục ngang 844 × 390 và 1280 × 800 qua kịch bản trình duyệt.

![Tua trước và sau, bật muộn, quay lại, về tổ, xem sao ở Đầm súng](dam.jpg)

![Bố cục ngang lúc bắt đầu và về tổ](ngang.jpg)

### Đánh giá

- **Mỹ thuật.** Trăng, lau, ếch, đàn bay và tổ treo tạo thành cảnh riêng. Mắt ếch, vị trí đàn và giờ sáng bổ sung cho màu. Cảnh này là SVG 2D, không thay cảnh làng 3D.
- **Giao diện.** Từ kết quả chỉ cần một lần mở. Đã sửa hai thanh chỉ đọc giá trị trong cây trợ năng Chromium. Kiểm tra tên Lúc bật và Sáng trong tách biệt. Có nút ±5 và đường lui về cuộc đua. Khó tìm hơn lối vào Hội đèn từ màn đầu.
- **Cách chơi.** Phải ghép hai mốc của chính chuyến đi, sửa được một đại lượng và đổi chiến lược khi đổi người chèo trước. Có thể dò dần theo phản hồi.
- **Câu chuyện.** Đèn thuyền còn giúp hai đàn về nhà. Ếch thức khi bật sớm. Kỷ niệm ở danh sách bến, chưa đổi cảnh làng hoặc quan hệ nhân vật.
- **Học tập.** Đối chiếu SGK Toán 4 Kết nối tri thức với cuộc sống tập một, Bài 19 Giây, thế kỉ, tr. 66–67. Dùng 1 phút = 60 giây và đổi đơn vị. Tự soạn bước tính thời điểm rồi tìm khoảng bằng phép trừ, khó hơn đổi đơn vị trực tiếp. Dữ kiện và mã kỹ năng m-unit, m-add ở twin-grade4 và glow-grade4, chấm riêng ở glow-game. Cách cũ 35 và 105 không giải được đề 155. Chưa có bằng chứng trẻ tự giải thích được.

### Kiểm tra

Node 22.16, `npm test` 473/473 gồm 9 ca mới. `node checks/offline.mjs --check`. Máy chủ thử ở cổng 8000. Chạy `node tools/twin-smoke.mjs`, `node tools/glow-smoke.mjs` ở bốn khổ và `node tools/offline-smoke.mjs` ở hai khổ dọc. Kịch bản giao diện dùng Chromium không WebGL. Đã kiểm tra hai thẻ cùng bến, giảm chuyển động, làng không có lịch sử, ví và kho rỗng, tải lại. Tiến độ dẫn đàn riêng cho từng bến, đề và cách chia, sao riêng cho từng bến, lưu trên trình duyệt như đèn hội. Không nằm trong tệp xuất làng. Xoá dữ liệu trình duyệt có thể mất kỷ niệm.

- Đo 70 khoảng giữa các khung hình mỗi lượt bằng requestAnimationFrame ở Vịnh đá 390 × 844. Phân vị 95 màn kết quả trên gốc 16,8 và 33,3 ms, trên nhánh sau tối ưu 16,8 và 16,8 ms. Cảnh bay mới ban đầu 66,8 và 66,7 ms, sau khi thay bóng đổ di động bằng quầng SVG có sẵn, 16,8 và 16,7 ms. Lượt đầu có tác vụ đồng thời, đã đo lại riêng.
- `node tools/world-benchmark.mjs`, Chromium 131 SwiftShader 135%, mỗi cấu hình vẽ 13 lần bỏ 4 đầu. Trung vị mili giây chi tiết và tiết kiệm trước → sau ở 390 là 279,9/364,1 → 236,5/316,8, ở 768 là 380,8/464,9 → 388,2/447,0 và ở 390 CPU chậm 4 lần là 275,5/303,5 → 336,1/260,5. Sân làng giữ nguyên mã vẽ. Số đo đồng bộ đọc điểm ảnh dao động cả hai chiều trên máy ảo, chưa xác định nguyên nhân chênh lệch, chưa suy ra tốc độ máy thật.
- Chưa thử iOS, Android thật, đọc màn hình hoặc quan sát học sinh. Cần đo 10 phút theo [quy trình thiết bị](../../QUALITY_STANDARDS.md), thử tải lại và nhờ trẻ giải thích vì sao chỉ giảm 5 giây.

### Phiếu duyệt

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Đầm, ếch thức, vệt sáng, tổ](bay.jpg) | Xem trên màn hình thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Dọc](dam.jpg), [ngang](ngang.jpg), phím, chuột, chạm mô phỏng, ô từ 44 px | Thử đọc màn hình |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | [Hai mốc độc lập, đổi đề 140 → 155](de-khac.jpg) | Quan sát cách trẻ tìm mốc |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | 4 bến × 2 đề × 2 đàn. Đổi phút, tìm hiệu, [sao sau khi quay lại](dam.jpg) | Đo khả năng giải thích |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | 473/473, glow-smoke, tải lại giữ 55, đối chiếu nguyên bản lưu và cuộc đua | Thử Safari thật |
| Tiêu chí riêng của mục | Đạt | [LT-058 tại 0, 139, 140](tua.jpg), 35 + 105 và 90 + 65 | Kiểm lại trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | Giữ chương trình, kho, làng và 3D. Cập nhật phiếu, lộ trình, tiến độ và bàn giao | Theo dõi nhật ký |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Có thêm đường vào từ kết quả](tua.jpg) và [2 thanh điều khiển](bay.jpg) | Đo thời gian tự tìm |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Bật trễ, tắt sớm, tắt muộn, phím ← giữ 35, thoát rồi mở lại | Máy thật |
| Bản lưu, thưởng và ngoại tuyến | Đạt | offline-smoke, một sao, ví 28/20/8 và 0/0/0 | LT-016 trên iOS |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Đo mô phỏng ở trên, đối chiếu Actions trên SHA cuối trước hợp nhất | Chưa thử 10 phút trên máy thật |

**Kết luận.** Đạt mức thay đổi của Hội đèn trăng trong phạm vi mô phỏng. Sau cuộc đua có một cảnh mới, tự đặt hai đại lượng để dẫn hai đàn qua thử thách nối tiếp, thay đề phải tính lại và có dấu riêng khi quay về bến. Kết quả chơi cho thấy có thể tìm và sửa đúng một mốc rồi áp dụng lại. Chưa xác nhận hiệu quả với trẻ thật. Phần sửa lời khi tua là bảo trì, không tính vào mức nâng cấp.
