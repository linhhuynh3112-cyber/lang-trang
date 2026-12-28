# Mục 97 · Làng có việc · 1.2.0

Nhánh `claude/lang-co-viec` từ 59a7665 (1.1.0). Theo nhận xét của người phụ trách ngày 28/12: cư dân đứng chen chúc, không có hoạt động cụ thể.

**60 giây đầu.** Mở làng đông. Thấy người cuốc đất, tưới rau, ngồi học trên chiếu, gánh hàng qua đường. Trưa có mâm cơm chung ở sân. Tối còn vài người uống trà bên bếp lửa.

![Cùng một làng 35 cư dân, trước bên trái, sau bên phải](truoc-sau.jpg)

![Mười hai trong số các động tác](hoat-dong.gif)

![Ba trợ lý ở ba góc làng, 390 × 844](ba-goc.jpg)

## Nguyên nhân

1. Đồ vật và động tác của hơn 30 hoạt động chỉ được vẽ ở bản đồ tiết kiệm. Trên bản đồ 3D mọi người đứng ôm giỏ hoặc sách.
2. 35 người chia cho 6 nơi làm, đứng tại cửa gần như suốt buổi.
3. Trời mưa ai cũng đứng ngoài che ô.

## Điều mới

- **16 nhóm động tác 3D** cho mọi hoạt động ở cả tám thời kỳ, có dụng cụ riêng và cử động theo giờ (`dist/work-mesh.js`).
- **Ca ra ngoài** (`dist/village-shifts.js`). Làng trên 8 người chỉ hiện 16 người khi trời đẹp, 9 người khi mưa, tuyết hoặc bụi, 4 người buổi tối. Cứ 75 giây đổi tối đa bốn người. Mỗi nơi làm tối đa ba người, sân chung hai.
- **Gánh hàng.** Khoảng một phần tư số người ngoài trời đi giữa nơi làm và nơi khác, dừng xếp hàng rồi quay về.
- **Quây nhóm.** Đá cầu quay mặt vào nhau, cầu bay qua lại. Ăn trưa và uống trà quanh một mâm.
- **Ba góc làng.** Bác đầu bếp khuấy nồi bên xửng bánh, người đưa thư đứng cạnh hòm thư, nhạc công ngồi chiếu gảy đàn. Mỗi người cách sân chung từ hai ô, cách nhau từ ba ô, tránh ruộng, nước và cửa nhà. Hết đất trống thì đứng ở đường như cũ. Bấm vào vẫn mở chuyện của từng người.
- **Thị trưởng** đi con đường dài nhất ngoài sân chung.
- **Mưa.** Người đang làm đội nón, chỉ người đi đường che ô.
- **Tối.** Người ngủ vào trong nhà, không còn nằm chiếu trước cửa.

## Đo

Mô phỏng 270 giây mỗi buổi, làng 35 cư dân, chỉ tính người đang hiện.

| | 1.1.0 | 1.2.0 |
|---|---|---|
| Số người ngoài trời ban ngày | 35 | khoảng 17 |
| Tỉ lệ đang đi | 16% | 24 đến 28% |
| Đứng cách người khác dưới 0,8 ô | 70 đến 73% | 50 đến 58%, gồm cả nhóm cố ý ngồi chung |
| Số người trong vòng 1,6 ô quanh bếp lửa, làng 31 người, tính cả trợ lý và thị trưởng | 16 đến 19 | 8 đến 9 |
| Số đỉnh dựng cư dân lớn nhất mỗi khung, làng 31 người | 34.719 | 25.683 |
| Tính và dựng cư dân mỗi khung, Node trên máy chủ | 0,77 ms | 0,64 ms |

## Giữ nguyên

Dân số, nơi làm, sản lượng, giá, thưởng và bản lưu. Ca ra ngoài chỉ quyết định bản đồ vẽ ai, tính từ giờ làng nên tải lại vẫn như cũ.

## Phiếu duyệt

| Tiêu chí | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa | Đạt mô phỏng | Ảnh trước, sau và ảnh động | Xem độ mượt trên máy thật |
| 2. Giao diện và thao tác | Đạt mô phỏng | 390×844, 768×1024, 844×390, 1280×800, bản đồ 3D, bản đồ tiết kiệm, giảm chuyển động | Trình đọc màn hình |
| 3. Cơ chế | Không đổi trò chơi | Mục này sửa sức sống của làng | |
| 4. Nội dung | Đạt | Bảng cư dân nói đúng việc đang làm hoặc đang ở trong nhà | Quan sát trẻ |
| 5. Kiểm thử | Đạt | `npm test` 538/538, chín bài mới, `fest-smoke`, `navigation-smoke` | |

**Còn lại.** Nhà xây sát nhau vẫn che khuất người đứng sau. Chưa thử điện thoại thật.
