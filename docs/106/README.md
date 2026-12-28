# Mục 106 · Làng có tiếng nói · 2.1.0

Nhánh `claude/lang-co-tieng`, từ main 2.0.0. Bước đầu của việc nâng game lên mức trau chuốt cao nhất: tiếng, nhạc và nhân vật cử động cho cả 14 chương.

![Tám cảnh truyện mới](lang-co-tieng.jpg)

| Phần | Trước | Sau |
|---|---|---|
| Lời truyện | Chữ, không tiếng | 143 câu có giọng, chín người nói, chữ sáng dần theo lời |
| Nhân vật | Hình tĩnh | Chín nhân vật chớp mắt, gật đầu, vung tay, đổi nét mặt, mấp máy theo độ to của giọng |
| Cảnh truyện | 15 tranh tĩnh | 15 cảnh nhiều lớp, có mở đầu và kết riêng, máy quay nghiêng nhẹ theo câu, tàn lửa, đom đóm, giấy bay |
| Nhạc | Nốt đơn do trình duyệt tạo | Tám bản, khoảng 7 phút, dựng bằng đàn tranh, đàn bầu, sáo trúc, t'rưng, trống, chiêng |
| Tiếng động | Nốt đơn | 19 tiếng: trống đồng, gõ gỗ, tiếng reo, Trạng Cóc, Ba sừng |

Nhạc chạy tiếp khi mở bảng, nhỏ lại khi có người nói, tắt khi bé nghe tiếng Anh. Bé mới bấm **Bắt đầu xây làng** thì âm thanh bật. Ai đã chọn trước đó thì giữ nguyên lựa chọn. Màn truyện có nút loa riêng.

## Nguồn

- **Giọng:** VieNeu-TTS v3 Turbo, chạy trên máy Mac của người phụ trách. README của VieNeu ghi giấy phép Apache 2.0. Giọng em và Mầm là giọng người lớn có sẵn, nâng cao độ, không sao giọng trẻ em. Trong Cài đặt, mục Học liệu có ghi rõ đây là giọng máy.
- **Nhạc và tiếng động:** soạn mới, dựng bằng toán trong `tools/am`, không dùng bản thu hay mẫu tiếng của ai.
- **Thu lại khi sửa lời:** `node tools/giong/loi.mjs > loi.json`, `tools/giong/thu.py`, rồi `tools/giong/chon.py`. Kiểm thử báo lỗi khi lời và bản thu khác nhau.

## Dung lượng và ngoại tuyến

Nhạc và giọng thêm khoảng 8 MB. Game cài xong trước, phần này tải sau ở nền. Khi lên bản mới, tệp không đổi được giữ lại, không tải lại.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | 15 cảnh sống, 9 nhân vật cử động. Xem ở 390×844, 844×390, 768×1024, 320×568 | Máy thật |
| 2. Giao diện và thao tác | Chạm để qua câu, nút loa, nút Nghe trong Nhiệm vụ | Trình đọc màn hình |
| 3. Cơ chế | Không đổi | Xem Mục sau |
| 4. Nội dung | Lời giữ nguyên | |
| 5. Kiểm thử | 589/589. Máy nhận dạng tiếng Việt nghe lại cả 143 câu: 134 câu sai không quá 12% số chữ, 9 câu lệch một vài chữ | Người nghe duyệt giọng và nhạc |

Chưa ai nghe bằng tai. Nhạc mới kiểm cao độ, độ dài và độ to bằng máy.
