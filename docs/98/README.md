# Mục 98 · Làng có nghề, có nét · 1.3.0

Nhánh `claude/kien-truc` từ ae9ba45 (1.2.0). Bốn yêu cầu của người phụ trách ngày 28/12: công trình có bản sắc, giao diện bớt rập khuôn, trò chơi cuốn trẻ vào việc học, kinh tế tập cho trẻ nguyên tắc tài chính.

**60 giây đầu.** Mở Làng em, đi theo con đường tới Cư dân, chọn một người và bấm Phụ một tay. Xong ba câu, nhận 6 xu, bỏ vào hũ rồi mở phiên chợ đầu tiên.

![Sáu ngôi làng ở các thời kỳ và hành tinh khác nhau](sau-thoi-ky.jpg)

![Năm bảng chính, 390 × 844](nam-bang.jpg)

![Phụ việc và sạp hàng, 390 × 844](phu-viec-va-sap-hang.jpg)

## Công trình

- 13 loại công trình có mô hình riêng cho từng thời kỳ mà loại đó xuất hiện, từ làng nông nghiệp trở đi, thêm bộ riêng cho Mặt Trăng và Sao Hỏa (`dist/heritage.js`). Lều trú, bãi hái quả và lều kể chuyện thời săn bắt giữ dáng cũ.
- Sáu dân tộc có màu mái và dấu hiệu riêng. Công trình cấp 2 trở lên có dây cờ.
- Bản đồ 3D, bản đồ tiết kiệm, sa bàn và bảng Xây dựng dùng chung một mô hình.
- Bài kiểm thử so dáng từng cặp: cùng thời kỳ thì mỗi loại một dáng, cùng loại thì mỗi thời kỳ một dáng.

## Giao diện

Năm màu và nét viền đậm lấy cảm hứng từ tranh khắc gỗ dân gian, hình vẽ mới hoàn toàn. Mỗi bảng là một vật: con đường làng, bản vẽ thợ mộc trên vải chàm, vở ô li dán tem, bảng tre ghim giấy, mặt trống đồng.

## Phụ một tay

Tám nghề, mỗi nghề ba việc: một câu Toán, một câu Tiếng Việt, một câu Tiếng Anh theo phạm vi học kì 2. Hình việc làm đổi sau mỗi câu đúng. Chỗ đã giúp có hai chậu hoa trước cửa trong ngày.

## Sạp hàng

Bốn mặt hàng có cách bán khác nhau. Trẻ xem khả năng nắng mưa, nhập hàng, đặt giá, tự tính lãi hoặc lỗ, rồi chia tiền vào ba hũ. Mười hai ý được đóng dấu khi trẻ đã tự trải qua: tiền công, vốn, lãi, lỗ, chia rủi ro, giá và khách, để dành, tiền lãi gửi góp, cần và muốn, vay và trả, quỹ dự phòng, sẻ chia.

## Cần duyệt riêng

1. **Trường lưu mới** `helps` và `stall`, đều không bắt buộc. Bản lưu cũ mở bình thường. Bản 1.2.0 bỏ qua hai trường này.
2. **Phần thưởng phụ việc.** Đúng ngay được 3, đúng sau khi thử lại hoặc xem gợi ý được 1, cộng tỉ lệ thưởng của làng. Toán ra vàng, Tiếng Việt ra năng lượng, Tiếng Anh ra ngoại giao. Tối đa ba việc mỗi ngày, mỗi chỗ một lần, lùi đồng hồ không nhận thêm.
3. **Đồng xu** chỉ dùng ở sạp, không đổi qua lại với vàng, năng lượng, ngoại giao hay kho chung.
4. **Phiên chợ.** Có sẵn hai phiên. Sau đó ba câu luyện tập đúng hoặc một lần phụ việc mở một phiên.
5. **Lãi gửi 1 xu cho mỗi 10 xu mỗi phiên, tối đa 10 xu. Vay 10 trả 11, vay 20 trả 22.** Trò chơi nói rõ tiền lãi gửi lớn hơn ngoài đời nhiều.

## Đo

| Số đỉnh mỗi công trình cấp 3 | 1.2.0 trung bình | 1.3.0 trung bình | 1.3.0 lớn nhất |
|---|---|---|---|
| Trung đại | 926 | 2.392 | 3.102 |
| Công nghiệp | 988 | 1.692 | 2.562 |
| Thông tin | 720 | 1.815 | 2.994 |
| Liên hành tinh, Trái Đất | 785 | 1.815 | 3.879 |

Công trình nặng hơn khoảng 1,7 đến 2,8 lần. Bản đồ dựng một lần rồi dùng lại nên không tính lại ở từng khung. Cần xem trên điện thoại yếu với làng đông nhà.

## Phiếu duyệt

| Tiêu chí | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa | Đạt mô phỏng | Ảnh sáu làng, bài so dáng | Độ mượt trên máy thật |
| 2. Giao diện và thao tác | Đạt mô phỏng | 390×844, 768×1024, chạm và bàn phím, nút từ 44 px ở các màn đã đi qua | Trình đọc màn hình |
| 3. Cơ chế | Đạt mô phỏng | Chơi trọn một lần phụ việc và một phiên chợ bằng trình duyệt | Quan sát trẻ |
| 4. Nội dung | Cần rà | Kiểm thử 48 mẫu câu, mỗi mẫu 150 lần | Giáo viên đọc lại câu chữ |
| 5. Kiểm thử | Đạt | `npm test` 550/550, `fest-smoke`, `station-smoke` ở 390, `navigation-smoke`, `offline-smoke` | |

**Còn lại.** Chưa thử điện thoại thật. Các bài `hud-smoke`, `model-smoke`, `camp-smoke`, `promise-smoke` dừng ở dòng trạng thái ngoại tuyến bị ẩn. Đã chạy lại `camp-smoke` trên main và thấy cùng lỗi.
