# 57 · Hai vạch thước của Mực

**Phiếu trước khi sửa · 16/12/2026** · Tiếp sau [56](../56/README.md), chỉ thay việc chêm kệ ở sân chung. [LT-012](../../AUDIT_BACKLOG.md#lt-012). Không đổi phần thưởng, chương trình, định dạng bản lưu hay bản đồ.

Trên main `a95cfbf` 0.8.5, thước chỉ ghi 0 và 5. Có thể ghép số in sẵn với nút cùng số, không cần đo. Khi kê dày, lời gợi ý vẫn bảo nhìn khoảng trống dù chân đã tì lên miếng chêm.

**Trong 60 giây đầu**, trẻ nhìn kệ thật trong bảng việc và hình đo khi kệ ngang, đặt lại thước, chỉ vạch sàn và vạch chân, dùng hiệu chọn miếng chêm. Thử sai để thấy bên phải cao hoặc thấp, tự thay riêng miếng gỗ. Mực nhận kệ khi cả hai mốc và miếng chêm đúng. Thử lại trên kệ khác.

1. Cùng Người 82, Trái Đất, thung lũng, sáng nắng, khe 3 cm. So số mốc bắt buộc và khả năng hoàn thành chỉ bằng ghép số. Đổi hạt 81 và 83 để thử 2 và 4 cm. Cả 390 × 844 và 768 × 1024.
2. Dịch thước không đổi độ dài. Sai mốc không xóa phần đúng. Khi đổi khe và mốc đầu, dùng lại miếng cũ phải thất bại. Hình đo, nhãn tương đương và lời gợi ý phải thống nhất khi thiếu, thừa, vừa.
3. Chuột, phím, chạm, giảm chuyển động, tắt tiếng. Đóng, tiếp tục ngoại tuyến và kiểm tra tiêu điểm. Giữ miếng chêm cũ. Kiểm tra hai thẻ, lệnh lặp, ví, kho và dấu hoàn thành.
4. Node 22, chỉ mục ngoại tuyến, thử cập nhật, CI đúng đầu nhánh. Không ghi thành thạo từ thao tác đúng. Tách đánh giá cơ chế với quan sát học sinh.

**Câu hỏi duyệt** · Khi thước bắt đầu ở vạch khác 0, người chơi có thể tìm chiều cao cần kê từ hai đầu khe, thử lại khi dịch thước và vận dụng ở kệ khác không?

## Chơi lại · 0.8.5 → 0.8.6

Vào Nhiệm vụ → Chuyến xe của Mầm → Chêm chân kệ của Mực sau khi giao rau, đã ăn cùng Vừng. Hai bản dùng chung bản lưu thử, sân 106% ở 390 × 844 và góc mặc định 165% ở 768 × 1024. Chromium 131 Linux, hồ sơ riêng, ngoại tuyến sau khi bộ nhớ đệm sẵn sàng. Bảng việc trên nền 2D dự phòng. Kiểm tra thêm tuyến kệ → gửi thư trên WebGL phần mềm.

| Trước · hạt 82 | Sau · cùng cảnh |
|---|---|
| ![Đề ghi sẵn 3 cm](base-390-3start.jpg) | ![Dò ngang sàn và đáy chân kệ](feat-390-3start.jpg) |
| ![Thước dịch, 5 cm quá dày](feat-390-3read.jpg) | ![5 trừ 2 bằng 3, sách nằm ngang](feat-390-3fit.jpg) |

**Kết quả trong phút đầu** · Với cả sáu tổ hợp màn hình và khe, trước đây chỉ cần chọn số in sẵn rồi thử. Nay cùng miếng chêm đúng vẫn chưa qua nếu thiếu mốc. Đường ngắn nhất từ lúc mở kệ tăng từ 2 lên 4 thao tác có chủ đích, gồm chỉ sàn, chỉ chân, chêm và thử. Chọn sai mốc thứ hai vẫn giữ dấu sàn. Dịch thước giữ miếng gỗ và yêu cầu đọc lại. 4 − 1 và 5 − 2 đều cho 3 cm.

| Biến thể | Kết quả quan sát |
|---|---|
| [Khe 2 cm ở màn lớn](feat-768-2thin.jpg) | Miếng 1 cm làm bên phải thấp, 5 cm đẩy quá cao. Thay bằng 2 cm thì ngang. |
| [Kệ thứ hai trên cùng hồ sơ](feat-390-again.jpg) | Chọn lại vạch 5 bị báo thấp. Đọc đúng 6 và 2, dùng lại 3 cm vẫn thấp. Dịch về 0 và 4, kê 4 cm thì Mực nhận. Không suy ra trẻ đã hiểu bằng cách nào. |

### Tự đánh giá

- **Mỹ thuật** · Góc nghiêng của sách, chân chạm miếng gỗ và đường ngang giúp so với hình kệ được giữ thẳng. Hai hình cùng tỉ lệ. Đây là bảng việc, chưa có cảnh Mực kê sách trực tiếp trong sân 3D.
- **Giao diện** · Nút nhỏ nhất 45 × 44 và 73 × 44 px ở bước chọn vạch. Không tràn ngang. Có nhãn hai đầu khe, chữ chỉ bên cao thấp, phím Enter chuyển tiêu điểm sang miếng chêm. Chưa nghe trình đọc màn hình.
- **Cách chơi** · Chạm mô phỏng trên khổ nhỏ, chuột trên khổ lớn, phím trên cả hai. Đóng bằng Escape hoặc nút đóng, tải lại khi chêm 5 cm và khi vừa chỉ sàn. Giữ được cả hai trạng thái. Giảm chuyển động, tắt tiếng.
- **Truyện** · Mực cần chỗ để tập mẫu. Khi sửa đúng, Mực xếp sách và có thêm kệ cần giúp. Giữ nguyên tuyến giao rau, lời hẹn và đối thoại sau việc.
- **Học tập** · Toán 4, phép trừ số nhỏ mức cơ bản, liên hệ [m-subtract, tập 1 bài 2 trang 9](../47-52/52-bao-phu.md). Đo khe bằng hiệu hai số là tình huống tự soạn. Chưa đối chiếu riêng bài đo độ dài trong sách. Trẻ vẫn có thể dò lần lượt. Cần quan sát trẻ giải thích vì sao dịch thước không đổi độ dài. Không tính điểm thành thạo.

### Hồi quy

Node 22.16.0, `npm test` từ 353/353 lên 357/357. [Bốn ca mới](../../checks/shelf.test.js) kiểm tra bản lưu cũ, lời gợi ý cũ, miền giá trị, dịch thước, đổi khe và lệnh trùng. Hai thẻ cùng mở kệ thứ hai, sau lần gửi đầu nút ở thẻ kia đã rời giao diện. Chỉ một dấu hoàn thành, ví 28/20/8, kho một kiện rau, bộ đếm không đổi. Chưa tạo được hai giao dịch đồng thời tuyệt đối.

`node checks/offline.mjs --check`, `node tools/offline-smoke.mjs` đạt hai khổ. Thử thêm bằng cách phục vụ hai thư mục dist thật nối tiếp trên cùng địa chỉ cục bộ, giữ câu đang làm trên điện thoại và hoàn thành câu trước khi máy tính bảng tự cập nhật. Ở 768 × 1024, hai lần đợi 15 giây không đủ vì hộp tự cập nhật đã đếm ngược 15 giây. Nâng thời hạn chờ của kịch bản lên 45 giây, đã thấy 0.8.6 và đối chiếu toàn bộ bản lưu sau tải lại. Không thay thời gian chờ của game. Tuyến `tools/mail-smoke.mjs` qua cả hai khổ trước khi thay lời nhắc cho bản lưu cũ. Chưa thử iPhone, Android thật, độ trễ khi dùng lâu hoặc quan sát học sinh. [Quy trình đo trên máy](../../QUALITY_STANDARDS.md).
