# Mục 95 · Đại hội làng · 1.0.0

Nhánh `claude/lang-trang-1-0` từ 0f13b89 (0.40.0).

## Vì sao là 1.0

Bản 0.40 có 31 trò nhưng nhiều trò nằm sâu tới ba lớp. Sao của các trò không làm làng thay đổi, trừ đèn của Hội đèn. Bản này gom mọi trò về một nơi, để thành quả hiện trong làng và cho trẻ tự tổ chức hội từ những gì đã giành được.

**60 giây đầu.** Chạm **Đại hội** ở màn hình đầu hoặc trong làng. Thấy ba trò gợi ý, nhận quà nếu đã có sao, rồi làm trưởng ban hội.

| Trước và sau, 390 × 844 |
|---|
| ![Màn hình đầu và làng ở 0.40 rồi 1.0](truoc-sau.jpg) |

## Điều mới

1. **Bản đồ Đại hội.** 31 trò, chia theo môn, có tranh và số sao. Ba gợi ý mỗi ngày, mỗi môn một trò, ưu tiên trò chưa đủ sao.
2. **Đêm rước làng mình.** Bốn đêm. Chọn đoàn vừa đúng số phút (có đêm tính cả giờ nghỉ), tính giờ kết hội, chia đèn có dư. Sai thì báo thừa hay thiếu bao nhiêu, không cho đáp án. Đề mới đổi đoàn, giờ và số đèn.
3. **Đoàn rước 3D.** 11 dáng, 37 đoàn, đi quanh sân làng của trẻ. Máy quay theo từng đoàn rồi lùi lại cho pháo hoa. Sau đó các đoàn dạo quanh sân mỗi tối.
4. **Cây nêu.** Mỗi trò có sao treo thêm một đèn, đủ sáu trò thì có dây cờ. Mỗi đêm hội thêm một đèn lớn trên ngọn.
5. **Giao diện.** Vàng bay vào túi khi trả lời đúng. Hỏi bật tiếng một lần, không chặn chơi. Bỏ banner giữa bài Toán. Sổ thị trưởng dùng cùng nền sáng. Đổi hơn 30 chỗ còn dùng font Georgia. Ô che mưa gọn lại để thấy mặt cư dân.
6. **Tải và vẽ.** Bản phát hành gộp file bằng `npm run build`, trò chỉ tải khi mở Đại hội. Làng giảm còn tối đa 24 hình/giây sau 12 giây không chạm. Bóng vẽ lại cách khung khi máy quay đứng yên.

![Đại hội, xếp đoàn, giờ kết hội, đoàn rước, pháo hoa](dai-hoi.jpg)

![Các dáng đoàn rước](cac-doan.jpg)

![Màn hình ngang 844 × 390](ngang.jpg)

![Sổ thị trưởng, Luyện tập, vàng bay vào túi](giao-dien.jpg)

## Cần người phụ trách duyệt riêng

- **Kinh tế.** Quà lần đầu của mỗi trò là 4, đủ sao thêm 8, theo đúng môn (Toán → vàng, Tiếng Việt → năng lượng, Tiếng Anh → ngoại giao). Mỗi đêm hội lần đầu thêm 15 vàng. Tối đa cả game: 348 vàng, 72 năng lượng, 12 điểm ngoại giao.
- **Bản lưu.** Thêm trường tùy chọn `fest` (quà đã nhận, đêm đã rước, đội hình). Giữ schema 1. Tệp cũ mở bình thường.
- **Triển khai.** Pages chuyển từ `dist` sang `site` do Actions tạo. `dist` vẫn là mã nguồn và vẫn chạy trực tiếp. Thêm esbuild làm gói phát triển, không có gói nào chạy trong game.

## Đo

| Phép đo | 0.40.0 | 1.0.0 |
|---|---|---|
| Hiện hình đầu tiên, trung vị ba lượt | 6,0 giây | 2,5 giây |
| Số tệp tải lúc mở | 250 | 7 |
| Đỉnh xử lý mỗi khung, cùng một làng Dân Rừng | khoảng 254 nghìn | khoảng 191 nghìn |
| Nhịp vẽ tối đa khi không chạm | 40 hình/giây | 24 hình/giây |

Tải đo ở 390 × 844, mạng 1,6 Mb/s, trễ 150 ms, CPU chậm bốn lần, HTTP/2 có gzip, máy chủ tại chỗ. Số đỉnh của 1.0.0 ước từ số lượt vẽ, bằng WebGL phần mềm. Đây không phải số đo trên điện thoại.

## Phiếu duyệt

| Tiêu chí | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt mô phỏng | Đoàn rước, cây nêu, pháo hoa, ảnh trên | Xem độ mượt trên máy thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt mô phỏng | Bốn khổ, nút từ 44 px, không tràn ngang, bàn phím | Trình đọc màn hình |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | 1.440 đề sinh thử đều giải được, đề liền nhau khác nhau | Quan sát trẻ |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | Cộng, đổi phút ra giờ, chia có dư, quà lần đầu | Giáo viên xem độ khó |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | `npm test` 515/515, `tools/fest-smoke.mjs` trên cả dist và site | iOS thật |
| Bản lưu, thưởng và ngoại tuyến | Đạt | Tệp 0.40 có sao cũ, tải lại, hai thẻ, ngắt mạng ở 390 | Cập nhật từ bản đã cài trên máy thật |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt mô phỏng | Bảng đo | FPS, pin, nhiệt trên máy thật |

Đã chạy lại 19 kịch bản cũ qua lối vào mới và đạt: Nhạc trưởng, Rước rồng, Hải đồ, Bưu ảnh, Tàu tre, Cầu tre, Múa lân, Đèn biển, Cứu hộ, Cống nước, Máng tre, Xe hàng, Đèn kéo quân, Tranh làng, Đò hẹn, Đội cứu hội, Cánh Lạc, Đôi thuyền, Sân gạch. `navigation-smoke` cũng đạt.

`hud-smoke` và `world-smoke` dừng vì chờ tải ngoại tuyến quá 30 giây. `glow-smoke` dừng ở phép kiểm dấu ★. Cả ba dừng cùng chỗ trên 0.40.0 trong môi trường này nên chưa dùng làm bằng chứng.

**Chưa thử.** Điện thoại thật, Safari, trình đọc màn hình, làng Mặt Trăng và Sao Hỏa (đoàn rước chỉ có ở làng đầu tiên), học sinh thật. Tiếng Anh mới có một trò, đây là khoảng trống nội dung lớn nhất.
