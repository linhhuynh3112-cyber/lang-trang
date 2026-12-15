# 58 · Xưởng mộc của Mực

## Phiếu trước khi sửa · 16/12/2026

Sau [57](../57/README.md), theo [tiến độ](../../PROGRESS.md#thuoc-57) và [LT-012](../../AUDIT_BACKLOG.md#lt-012). Gốc `0b52d55`, 0.8.6. Chỉ thêm thử thách tự chọn sau khi hoàn thành kệ ở sân. Giữ đường đo đơn, luật thưởng, kho, chương trình và các bản lưu trước. Không triển khai mục khác.

Mỗi kệ hiện nhận riêng một miếng chêm. Có thể dò vì kệ nghiêng ngay khi chọn. Người chơi chưa phải dự đoán đồng thời hai phần của một thanh gỗ. Trong 60 giây đầu sau khi kê xong, trẻ sẽ thấy lời mời của Mực, đọc hai thước, chọn hai độ dài rồi thử cắt. Mỗi miếng dựng đứng thành chêm. Nếu chọn nhầm kệ, đổi chỗ cả hai bằng một lần chạm. Kê vừa thì Mực mới xếp sách lên cả hai kệ.

1. So cùng hồ sơ Người 82, Trái Đất, thung lũng, sáng nắng, sau bữa cơm và lần chêm đầu. Đếm số kệ chịu tác động một quyết định và số độ dài phải dự đoán trước khi thấy kết quả. Có ảnh trước, sau, sai và sửa.
2. Thử thiếu gỗ, thừa gỗ, đúng tổng nhưng sai chỗ, đổi chỗ và cắt lại. Hình, số, nhãn phải khớp. Không lộ kết quả trong lúc dự đoán. Giải thích hiệu hai mốc và tổng hai phần sau khi làm đúng.
3. Đổi mốc và đảo nhu cầu khi tổng giữ nguyên, thử lại lựa chọn cũ. Thử thêm tổng khác. Đo đơn vẫn chơi được. Không thưởng lặp hoặc tự ghi thành thạo.
4. 390 × 844 và 768 × 1024, chuột, phím và chạm mô phỏng. Kiểm tra vùng chạm, tiêu điểm, đóng và mở lại, tải lại ngoại tuyến, hai thẻ, ví, kho, sổ giao, bản lưu cũ, giảm chuyển động, tắt tiếng. Node 22, chỉ mục ngoại tuyến, nâng bản và CI trên đầu nhánh.

**Câu hỏi duyệt** · Trẻ có thể dùng hai phép trừ để lập kế hoạch, kiểm tra bằng tổng, rồi tự sửa khi đủ gỗ mà cả hai kệ vẫn nghiêng không?

## Chơi thử và đối chiếu LT-012

Hồ sơ thử riêng, Người ở thung lũng Trái Đất, đã giao rau và chia bữa cơm. Mở Nhiệm vụ → Chuyến xe của Mầm → Chêm chân kệ của Mực. Thử sai mốc, kê thiếu, Esc và tải lại rồi kê đúng. Sau đó chọn xưởng ngay tại sân. Hai ảnh đầu cùng hạt 82, buổi sáng nắng, 390 × 844, 106%.

| 0.8.6 sau khi kê | 0.8.7 sau khi kê | Dự đoán tại xưởng |
|---|---|---|
| ![Sân cũ](final-390-yard3.jpg) | ![Sân mới](wood-390-yard3.jpg) | ![Đọc hai thước](wood-390-plan3.jpg) |
| [Kê lại từng kệ](final-390-one3.jpg) | Còn chơi được từng kệ | Chờ cả hai lựa chọn mới cho thử |

| 7 cm, kê ngược | Đổi chỗ một lần | Kệ kế tiếp, làm y như cũ |
|---|---|---|
| ![Sen cao, Tre thấp](wood-390-bad3.jpg) | ![Sách lên cả hai kệ](wood-390-win3.jpg) | ![Đổi mốc và đổi khe](wood-390-reverse3.jpg) |

- **Trong 60 giây đầu** của tình huống, Mực mời cắt một thanh dùng chung. Trước đây chọn một miếng đã thấy một kệ thay đổi. Nay phải dự đoán hai độ dài trước khi thử, một lần cắt tác động hai kệ. Trong lượt mô phỏng từ mở xưởng đến kết quả đầu dưới 2 giây với thao tác lập trình sẵn. Thời gian này không đo tốc độ đọc của trẻ.
- **Cách chơi** · 1 + 2 còn dư, 5 + 5 thiếu. 4 + 3 đủ gỗ vẫn kê sai. Esc, tải lại ngoại tuyến và quay lại giữ đúng lỗi. Xem gợi ý, Enter đổi thành 3 + 4, hai kệ cùng thẳng. Dùng lại 3 + 4 ở cặp tiếp thất bại, tự sửa thành 4 + 3. Hạt 83 thử với 6 cm và đảo 4 + 2 thành [2 + 4 trên màn lớn](wood-768-win24.jpg). Thử riêng 1 + 5, dịch từng cm qua 2 + 4, [3 + 3](wood-390-same.jpg), tới 4 + 2. Ở 3 + 3 chỉ dời đường cắt vì đổi chỗ không có tác dụng.
- **Mỹ thuật** · Hai kệ Sen và Tre có biểu tượng, thước, chêm và độ nghiêng riêng. Đọc được sai bên nào khi tắt chuyển động. Đây là tranh tương tác trong bảng nhiệm vụ, sân 3D chưa đổi.
- **Giao diện** · Khi mở xưởng không tràn ngang. Nút nhỏ nhất 52 × 44 ở 390 × 844 và 85 × 44 ở 768 × 1024. Phản hồi nhận tiêu điểm. Thử chạm giả lập, chuột, Enter và Esc.
- **Truyện** · Mực đợi kê xong cả hai kệ mới xếp sách. Chơi lại tùy chọn, không khóa đường cũ hay thay quan hệ.
- **Học tập** · Toán 4, ôn cộng và trừ số tự nhiên mức cơ bản, m-add và m-subtract theo [đối chiếu tập 1 bài 2 trang 9](../47-52/52-bao-phu.md). Bài vận dụng tự soạn. Lấy hiệu hai vạch cho từng khe rồi kiểm tra tổng. Ghi nhớ vị trí cũ không vượt được cặp đảo. Vẫn có thể thử dần. Chưa quan sát trẻ giải thích nên giữ LT-012 mở.

Chromium 131 Linux, Canvas dự phòng, 106% và 165%, giảm chuyển động, tắt âm, hồ sơ từ 0.8.6. Không có lỗi JavaScript trong bốn lượt. Hai thẻ cùng mở, sau thao tác đầu nút cũ ở thẻ kia đã được thay. Không suy ra kết quả ghi đồng thời tuyệt đối. Ví, kho, số lượt và giao hàng không đổi, chỉ ghi hoàn tất kệ một lần. Thử lại kệ đơn khe 2, 3, 4 ở cả hai khổ. Node 22, npm test từ 357 lên 361 ca đạt, gồm 6 cặp × 25 cách chọn. Kiểm tra chỉ mục ngoại tuyến, mở lại và nâng bản 0.8.6 → 0.8.7 trên máy chủ thử ở hai khổ. Chưa thử thiết bị thật, VoiceOver, trẻ thật hay đo FPS phần cứng.
