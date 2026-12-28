# Mục 113 · Tám làng ven sông · 2.8.0

Nhánh `claude/cac-lang-ganh-dua`, chồng lên Mục 112. Hợp nhất PR của Mục 111 và 112 trước.

![Bản đồ vùng, tin trên sông, thăm làng bạn, đua thuyền, hết phiên hội tuần, lời thách](tam-lang.jpg)

- **Bảy làng do máy tự vận hành:** Đồi Mực, Bến Quýt, Cánh Đèn (đã có từ trước), thêm Gốm Nâu, Lụa Tằm, Chài Sóng, Rừng Thông. Mỗi làng có thị trưởng, nghề, tính cách và sức riêng.
- **Thế giới tiếp tục sống khi bé nghỉ.** Các làng vẫn xây nhà, mở hội, có tin mới, lên cấp theo ngày. Vào thăm sẽ thấy nhà cửa mọc thêm trên bản đồ 3D.
- **Cuộc đua theo nhịp của bé.** Các làng chỉ ghi điểm đủ sức vào ngày bé có chơi. Ngày nghỉ họ gần như đứng yên.
- **Phiên hội tuần.** Điểm kinh nghiệm bé kiếm trong tuần là điểm của làng. Hạng nhất, nhì, ba nhận cờ và quà. Lá cờ trên bản đồ luôn ghi hạng hiện tại.
- **Tin trên sông.** Ai vừa vượt ai, ai xây nhà, ai mở hội. Trên bản đồ, vài phút có một mẩu giấy bay tới.
- **Đua thuyền.** Sáu câu lớp 4 là sáu nhịp chèo. Câu dài thì thuyền bạn cũng chèo chậm hơn. Thua thì lần sau đội bạn chậm lại một chút, thắng thì nhanh lên.
- **Đua thong thả** cho bé không thích bị giục.

## Cân bằng

Sức của các làng dựa trên hai điều của chính bé: mỗi tuần thường kiếm bao nhiêu điểm, và thường chơi mấy ngày.

- Ngày nghỉ, các làng chỉ ghi khoảng 5% sức một ngày. Sáu ngày nghỉ chưa bằng nửa ngày chơi.
- Chơi ít ngày hơn thường lệ thì các làng cũng làm ít ngày hơn. Chơi thêm ngày thì phần thêm là của riêng bé.
- Ở nửa dưới bảng có gió xuôi: điểm kinh nghiệm tính gấp rưỡi cho tới giữa bảng.
- Nghỉ bao nhiêu tuần thì sức các làng giảm một nửa bấy nhiêu lần.
- Không có thông báo bị vượt. Bé trở lại thì được chào và thấy một mục tiêu gần.

Mô phỏng 60 thế giới cho mỗi lịch: năm buổi chiều, chỉ cuối tuần, ba buổi tối đều thường kết tuần ở khoảng giữa bảng. Nghỉ từ thứ Hai tới thứ Sáu rồi chơi một buổi như thường lệ là lên nửa trên. Mỗi buổi thêm hai bài hoặc thêm hai buổi thì thường đứng nhất.

Tuần nghỉ không bị trừ gì. Lùi đồng hồ máy không mở lại quà.

Các làng là máy mô phỏng trên thiết bị của bé, không kết nối với người lạ nào.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Bản đồ vùng có ngày đêm và thuyền chạy, thuyền đua đầu Ba sừng | |
| 2. Giao diện và thao tác | Cảm ứng ở 390×844, 768×1024, 844×390, 320×568 | Điện thoại thật |
| 3. Cơ chế | Tối đa ba trận đua có điểm mỗi ngày | Quan sát trẻ có thấy áp lực không |
| 4. Nội dung | 12 kiểu tin, 7 thị trưởng | Tin mới theo mùa ở mục sau |
| 5. Kiểm thử | 623/623, `tools/region-smoke.mjs` | |

Với bé mới, vùng này mở ở chương 3.
