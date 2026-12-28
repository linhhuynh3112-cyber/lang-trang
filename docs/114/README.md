# Mục 114 · Chuyện quê · 2.9.0

Nhánh `claude/dam-chat-viet`, chồng lên Mục 113. Hợp nhất PR của Mục 111, 112, 113 trước.

![Lịch âm, tục ngữ, Sổ quê, dàn nhạc, sân làng ngày Tết, sân làng Trung thu](chuyen-que.jpg)

- **Lịch âm.** Mỗi ngày có ngày âm và tên năm. Chín ngày hội: Tết, Rằm tháng Giêng, Hàn thực, Giỗ Tổ, 1/6, Đoan Ngọ, 2/9, Trung thu, 20/11. Gần tới hội, làng tự trang trí và có quà một lần.
- **Sân làng ngày hội trên bản đồ 3D.** Tết có cây đào, quất, bánh chưng, câu đối trước cửa mỗi nhà. Trung thu có đèn ông sao. Có nút ngắm trước, không phải đợi tới ngày.
- **Cảnh quê quanh năm:** cổng làng, giếng, đống rơm, hàng cau với chum nước, cò trắng.
- **Tục ngữ thiếu chữ.** 40 câu, mỗi ngày ba câu, có giải nghĩa. Mỗi câu đúng mở một tranh.
- **Sổ quê.** 36 tranh nét mực: trò chơi, món ngon, nhạc cụ, lễ hội, nghề, cảnh quê.
- **Dàn nhạc làng.** Sáu nhạc cụ chơi được ngay bằng tay, thang năm cung. Trò nhắc lại nốt từ 3 tới 8 nốt.
- **Hai bản nhạc mới** soạn cho game: ngày Tết và đồng dao buổi chiều.
- Làng đồng bằng, thung lũng, ven biển không còn tuyết. Mùa đông có mưa phùn. Làng cao nguyên vẫn có tuyết.

## Kiểm nội dung

Lịch âm đối chiếu với các mốc đã công bố: Tết 2024, 2025, 2026, 2027, tháng 6 nhuận năm 2025, Trung thu 2025, Tết 1985, và chạy thử 30 năm liền.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | 36 tranh, sáu vật và bốn kiểu trang trí 3D | Bản đồ nhẹ cho máy rất cũ chưa có các vật này |
| 2. Giao diện và thao tác | Cảm ứng và vuốt phím ở 390×844, 768×1024, 844×390, 320×568 | Điện thoại thật |
| 3. Cơ chế | Ba câu mỗi ngày, hết 40 câu mới lặp | Quan sát trẻ chơi |
| 4. Nội dung | Lời ghi chú viết từ kiến thức phổ thông | Giáo viên hoặc bố mẹ đọc lại `dist/que-cards.js` |
| 5. Kiểm thử | 626/626, `tools/que-smoke.mjs`, chạy lại truyện, trạm, Kéo co, một con đường, khay xây | |

`touch-smoke`, `hud-smoke` và `audio-smoke` đã hỏng sẵn trên `main` từ trước, chưa sửa ở đây.
