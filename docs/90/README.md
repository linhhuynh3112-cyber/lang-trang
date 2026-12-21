# Mục 90 · Đôi thuyền rước đèn · 0.36.0

## Phiếu trước khi sửa · 21/12/2026, 09:04

Gốc 3dd1d1c sau #175 và #177. [LT-060](../../AUDIT_BACKLOG.md#lt-060). Trên Phố đèn, đổi đề nhưng chọn trên rồi dưới vẫn tới trống, 75 + 50 thành 70 + 65. Đầm sen thì cặp trên và giữa cho 115 thay vì 90. Trẻ chưa thể chia một nhóm việc giữa hai đội mà mỗi lần đổi việc tác động cả hai.

1. Trong 60 giây đầu tại Sân hội, mở Đôi thuyền, chọn bến, chuyển một đèn giữa Rồng và Sen, thấy đèn sang thuyền kia và thử đua. So cùng Sân hội trước và sau. Đếm số đội bị ảnh hưởng mỗi lần chuyển, xem đội nào lỡ hội khi cổng sáng.
2. Bốn bến, hai đề mỗi bến. Mầm cần hai thuyền thắp đủ sáu đèn và cùng đến đúng giờ. Tìm cách chia, ứng phó dòng đổi chiều, tự sửa vài đèn mà giữ phần đúng, tua lại cuộc đua và mang đèn về Sân hội. Đổi đề buộc chia lại. Đối chứng ở bến thứ hai. Vận dụng đổi phút ra giây và cộng trừ theo Toán 4 Kết nối tri thức tập một, Bài 19 tr. 66–67. Tách học liệu khỏi điều khiển.
3. Xử lý cả nguyên nhân nhớ vị trí trong đường bay. Sau Gió mới, số cặp vị trí cũ còn kịp trống phải bằng 0 ở bốn miền. Giữ giá trị và chỉ số trong bản lưu cũ, thử phục hồi đích 210 giây. Không sửa bản đồ, kinh tế, tài nguyên, định dạng làng hay chương trình.
4. Kiểm tra hai thẻ, tải lại ngoại tuyến, dấu một lần, làng cũ, thao tác lặp, giảm chuyển động, chuột, phím và chạm, hai khổ dọc, ngang và máy tính. Đối chiếu [Hội đèn trăng](../63/README.md) theo năm tiêu chí. Câu hỏi duyệt là trẻ có thể thấy vì sao một lần chuyển làm một thuyền nhanh lên và thuyền kia chậm đi, rồi tự chọn cách khác khi nước đổi hay không?

## Kết quả chơi và đối chiếu Hội đèn trăng

Gốc 3dd1d1c, nhánh `codex/doi-thuyen-90`. Chromium 131 Linux, 2D ngoại tuyến, hồ sơ thử riêng. Đọc ảnh từ trái sang phải. Vào Chợ nổi → Sân hội → Đôi thuyền → Bến đa.

![Sân hội cũ, mới, trước và sau chuyển đèn 20 giây](dau.jpg)

Trong 60 giây đầu ở Sân hội, sau hai lần chọn có thể giao việc. Trước đây chưa có cặp thuyền nhận đèn ở sân này. Nay một chạm làm đổi cả hai phép cộng và hai bộ đèn, không cần gõ đáp số. Hạt 82, Người, Trái Đất, thung lũng, đặt nắng, 390 × 844, 106%. Thử lại hạt 84, 768 × 1024, 165%.

![Cùng sân trên máy tính bảng, vào bến và đèn Cá chép mang về](san.jpg)

**Cách chơi và khả năng tự sửa.** Tại Bến đa, Rồng mất 100 giây, Sen 90. Đúng 95 giây, chỉ Sen có dấu đến. Chuyển đèn 30 sang Sen và 25 sang Rồng, hai chạm giữ nguyên bốn đèn. Khi nước đổi, Rồng chèo nhanh hơn 10 giây và Sen chậm hơn 10 giây. Đổi tiếp 20 lấy 30. Cùng đến vì 30 + 10 + 25 + 30 = 25 + 15 + 20 + 35 = 95. Tua về 0, rồi 94 và 95 để phân biệt đang thắp và đã về.

![Xuất phát, đang thắp, sai, sửa, nước đổi và về đích](dua.jpg)

**Biến thể và cốt truyện.** Ở Phố lụa, Mầm cần đèn để thắp sáng cầu. Rồng sớm 30 giây. Đổi 60 và 30. Khi Rồng chậm thêm 10 giây, thoát và tải lại ngoại tuyến vẫn giữ cách chia. Chuyển bốn đèn đầu để có 70 + 30 + 45 + 20 = 40 + 25 + 60 + 40 = 165. Tua bằng chạm rồi đổi đề, đạt 185 với hai tổng khác, giữ một đèn Quạt gấm. Đèn treo ở sân là hệ quả thấy được. Câu chuyện từng bến còn ngắn, không thay tuyến truyện làng.

![Phố lụa, quay lại khi nước đổi, thắng và giải đề sau](lua.jpg)

**Học tập.** Đã đối chiếu Toán 4 Kết nối tri thức với cuộc sống tập một, Bài 19 tr. 66–67, 1 phút = 60 giây. Dữ liệu riêng trong twin-grade4.js. Đổi đơn vị và cộng trừ (m-unit, m-add) rồi cân bằng hai tổng là vận dụng tự soạn, khó hơn đổi đơn vị đơn lẻ. Nút Cách chia gợi trừ thời gian chèo. Trẻ có thể thử mò, chưa có bằng chứng trẻ tự giải thích.

**LT-060.** Trên main, ở Phố đèn, trên rồi dưới ghép đúng 75 + 50 rồi 70 + 65 khi Gió mới. Đối chứng Đầm sen, trên rồi giữa từ 25 + 50 sang 60 + 55, muộn 25 giây. Trên nhánh, Phố đèn chọn lại vị trí cũ được 145 thay vì 135. Đổi đúng một nút 75 sang 65. Sau gió, hai đàn về ở 210. Hàng hiển thị của chặng hai đổi cùng đường vẽ và chim. Chỉ số lưu cũ giữ nguyên. Cặp đúng lặp giữa hai đề giảm từ 7/12 xuống 0/12.

![Cùng Phố đèn sau Gió mới, thử cặp cũ, sửa và về đích](gio.jpg)

**UI và mỹ thuật.** Hai thuyền có hình mũi và tên riêng, người đội nón, mái chèo, ánh đèn đổi theo giây. Bố cục dọc đặt hai phép tính ngay dưới sông, ngang đặt bên cạnh. Đã sửa cảnh co trái khi xuất phát và chụp lại. Thẻ cũ báo đổi cách chia và báo nguồn chiến thắng. Không suy ra an toàn khi ghi đồng thời đúng cùng thời điểm. Đèn thuộc trình duyệt, không nằm trong tệp xuất làng.

![Hai thẻ, ngang 844 × 390 và máy tính 1280 × 800](the.jpg)

**Hiệu năng.** Hạt 84, cùng Sân hội nắng, lấy 75 khoảng giữa các khung requestAnimationFrame, p95 lần lượt ở 390 và 768, main 33,3 và 50,1 ms, nhánh 16,8 và 16,8 ms. Khi đua đều 16,8 ms. Mẫu ngắn trên máy dùng chung, không kết luận tăng tốc hay hiệu năng máy thật.

### Phiếu duyệt

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | Như đèn sáng ở hội 63, sông bốn cảnh, thuyền, mái chèo, đèn thắp và về sân [chuỗi đua](dua.jpg) | Quan sát ở ngoài trời |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | Lối vào từ Sân hội, chuyển đèn tại chỗ, hai bố cục, về đúng nút [dọc](dau.jpg) và [ngang](the.jpg) | Máy thật |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | So với gom sen và đua theo bảng chia, một quyết định đổi hai tổng, nước đổi buộc chia lại [165 và 185](lua.jpg) | Quan sát cách trẻ tính |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | Bốn bến như mốc 63, mỗi bến hai đề hai lượt, đổi phút, cộng và bù thời gian, [đèn về sân](san.jpg) | Chưa đo mức ghi nhớ |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | Làng 0.35.0, làng mới, thiếu lịch sử, hết hàng, hai thẻ, giữ chuỗi lưu làng và đường 210 giây | iOS thật |
| Tiêu chí riêng của mục | Đạt | 8 đề × 2 trạng thái × 64 cách, mỗi trạng thái ít nhất hai cách đúng, không cách nào đúng cả hai. [LT-060](gio.jpg) | Xác minh trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | Mục 90, tách học liệu, không đổi mô hình 3D, lưu làng, ví hay chương trình | Không tính phần bảo trì thành nâng cấp |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Trước và sau](dau.jpg) cùng hạt 82, một chạm đổi hai thuyền | Cảnh hội 2D |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Chuột, chạm mô phỏng, Enter, Escape, Home, End, mũi tên, chạm đúp, giảm chuyển động | Chưa nghe trình đọc màn hình |
| Bản lưu, thưởng và ngoại tuyến | Đạt | Đề khác vẫn 1/4, ví 28/20/8. offline-smoke qua hai khổ dọc, twin-smoke kiểm hai thẻ | LT-016 trên iOS |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Node 22, npm test 464/464, chỉ mục ngoại tuyến khớp, twin-smoke và lac-smoke qua bốn khổ, p95 ở trên | Kiểm tra Actions độc lập trên SHA cuối trước khi hợp nhất |

Đánh giá mô phỏng đạt mức thay đổi của Hội đèn trăng qua năm tiêu chí trên. Câu trả lời cho phiếu là người chơi thấy cả hai phép tính thay đổi và có thể dùng phần chênh để sửa riêng vài đèn. Chưa quan sát học sinh, chưa xác nhận mức hoàn thiện AAA.
