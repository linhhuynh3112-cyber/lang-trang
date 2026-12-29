# Mục 116 · Xe cộ qua các thời kỳ · 3.1.0

Chủ dự án muốn có phương tiện giao thông hợp với từng thời kỳ và hành tinh.

## Xe theo thời kỳ và hành tinh

| Nơi | Trên đường | Dưới nước |
|---|---|---|
| Thời kỳ 1 | Cáng kéo | Thuyền độc mộc |
| Thời kỳ 2 | Xe quệt trâu kéo, cáng kéo | Thuyền độc mộc |
| Thời kỳ 3 | Xe bò bánh gỗ đặc, xe quệt | Thuyền chèo |
| Thời kỳ 4 | Xe ngựa bánh nan hoa, xe bò | Thuyền buồm |
| Thời kỳ 5 | Xe ngựa có mui, xe cút kít | Thuyền buồm |
| Thời kỳ 6 | Xe hơi đời đầu, xe đạp | Tàu hơi nước |
| Thời kỳ 7 | Xe buýt điện, xe máy, xe hơi, xe đạp | Ca nô |
| Thời kỳ 8 | Xe tự lái, xe đạp, máy bay giao hàng | Thuyền điện mặt trời |
| Mặt Trăng | Xe Mặt Trăng, khoang nhảy | Thuyền điện mặt trời |
| Sao Hỏa | Xe khoang kín, rô-bốt sáu bánh, trực thăng nhỏ | Thuyền điện mặt trời |

## Phạm vi

- `dist/vehicles.js`: danh sách xe, câu kiến thức, lối chạy. Xe đi trên mạng đường của `roads`, bên phải, phanh khi có người phía trước; thuyền chỉ đi trên nước.
- `dist/vehicle-mesh.js`: hình khối cho bản đồ 3D. Chế độ tiết kiệm dùng ảnh của cùng hình khối.
- Chạm vào xe: thẻ có tên, thời kỳ, một câu kiến thức, nút Đi một vòng. Thị trưởng ngồi trên xe và bản đồ đi theo; kéo bản đồ hoặc bấm Xuống xe thì dừng.
- Trang thời kỳ có thêm dòng Đi lại.

Xe chỉ để ngắm và học: không thưởng, không tốn vàng hay năng lượng, không ghi vào bản lưu. Khoang nhảy được ghi rõ là xe tưởng tượng.

## Đã thử

- `npm test` 639/639, có `checks/vehicles.test.js`.
- `tools/xe-smoke.mjs`: 390×844 và 768×1024 cảm ứng, thêm chế độ tiết kiệm ở 390×844. Chạm xe, đọc thẻ, đi, kéo bản đồ để dừng, so bản lưu trước và sau.
- `khoi-smoke`, `mam-smoke`, `que-smoke`.

## Chưa thử, còn thiếu

- iPad và điện thoại thật, Safari, chip đồ họa thật.
- Bàn phím chưa chọn được xe, chỉ chuột và cảm ứng.
- Câu kiến thức cần người lớn đọc duyệt.

![Bộ xe](bo-xe.jpg)
![Trên bản đồ](tren-ban-do.jpg)
