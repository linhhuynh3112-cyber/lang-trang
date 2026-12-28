# Mục 111 · Bé Tễu cổ vũ · 2.6.0

Nhánh `claude/ba-sung-co-vu`, tách từ `main` 2.5.0.

![Sai một câu, đúng ba câu liền, trò Chợ nổi, dấu đỏ xong việc, khoảnh khắc lớn](be-teu.jpg)

- **Linh vật Bé Tễu**, chú Tễu của sân khấu rối nước, vẽ riêng cho game. 50 câu có giọng: 15 câu khen, 15 câu trêu, câu riêng khi gỡ được câu sai, khi đúng 3, 5, 10 câu liền, xong việc, xây xong nhà. Mỗi câu chỉ quay lại khi cả túi đã hết.
- Tễu trêu đáp án, trêu chính mình, không chê bé. Có kiểm thử chặn các từ chê bai.
- **Chuỗi câu đúng:** đàn tranh lên cao dần theo thang năm cung, ngọn lửa đếm số câu, giấy bay nhiều hơn.
- **Sự kiện:** dấu đỏ "Xong việc" khi hoàn thành nhiệm vụ, pháo và chữ "Cấp 3" ngay trên ngôi nhà vừa xong, hai súng giấy ở mọi khoảnh khắc lớn, 11 tiếng động mới.
- **Trong các trò Đại hội:** 20 trò trước đây im lặng khi bé làm sai, nay có tiếng và có Tễu. Tễu đứng trên lời sửa, không che chữ và không chặn nút.
- Lựa chọn sai trong bài học nay hiện màu cam kèm chữ "Thử lại". Trước đây nó giữ màu xanh giống câu đúng.
- Vá ảnh hỏng ở màn sang thời kỳ mới (lỗi từ 2.4.0).

Cài đặt có công tắc **Bé Tễu cổ vũ**. Giảm chuyển động thì không có gì bay, câu nói vẫn còn.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Tễu cử động miệng theo tiếng, chớp mắt, phe phẩy quạt. Hoa đào, hoa mai, lá tre, xác pháo, tiền xu | |
| 2. Giao diện và thao tác | Cảm ứng ở 390×844, 768×1024, 844×390, 320×568 | Điện thoại thật, Safari |
| 3. Cơ chế | Chuỗi chỉ để cổ vũ, không cộng thưởng | Quan sát trẻ chơi |
| 4. Nội dung | 50 câu thoại, có tục ngữ | Bố mẹ duyệt câu trêu trong `dist/teu-lines.js` |
| 5. Kiểm thử | 602/602, `tools/cheer-smoke.mjs`, trạm học và kéo co | |

Giọng chọn bằng máy nhận dạng tiếng nói. Chưa có người nghe.
