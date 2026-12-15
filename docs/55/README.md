# Mục 55 · Nêu căn cứ khi học

Ngày 15/12/2026, sau [HL4](../../PROGRESS.md#hl4) tại `5d67f75`, xử lý [LT-024](../../AUDIT_BACKLOG.md#lt-024). Chỉ sửa hai nhóm Đọc và tìm bằng chứng, So sánh phân số trong Sổ khám phá. Giữ nguyên bài chính, ví, kho, dấu đã có và dữ liệu xuất làng.

## Phiếu trước khi sửa

1. Hiện chọn lần lượt hết đáp án vẫn nhận dấu. Trong 60 giây đầu từ câu đầu, trẻ sẽ xem cách giải rồi mở cảnh khác, chỉ vào chi tiết hoặc dải chia phần và ghép với một lý do. So số cặp căn cứ và lý do bắt buộc trước và sau, thử lặp vị trí đầu.
2. Đọc ý định từ hành động hoặc lời nói. Dùng phân số cùng mẫu trên các vật bằng nhau, đổi tử và mẫu giữa hai cảnh. Thử ít nhất hai biến thể mỗi môn, đảo vị trí lý do, đối chiếu nguồn, đơn vị. Phân biệt dấu hoàn thành với kết quả tự làm, sau gợi ý và lượt cũ.
3. Sai một phần phải sửa riêng phần đó được. Đóng và mở lại ngoại tuyến, kiểm tra lưu dở, lệnh lặp ở hai thẻ, ôn câu sai và chơi lại. Thử cả chuột, chạm, phím ở 390 × 844 và 768 × 1024. So cùng hồ sơ Người 82, Trái Đất, thung lũng.

## Trước và sau trên cùng câu

| Màn hình và tình huống | 0.8.3 | 0.8.4 | Bước vận dụng |
|---|---|---|---|
| 390 × 844 · Mầm cuộn chiếu | ![Đi tiếp](390-truoc-1.jpg) | ![Mở cảnh mới](390-sau-1.jpg) | ![Vừng cất thóc](390-cap-1-0.jpg) |
| 768 × 1024 · Bể nước | ![Đi tiếp](768-truoc-0.jpg) | ![Mở cảnh mới](768-sau-0.jpg) | ![Luống rau](768-cap-0-0.jpg) |

### Kết quả phiếu

- **Giao diện.** Trong phút đầu của câu LT4-039 hoặc LT4-092, sau khi chọn đúng, nút chuyển câu đổi thành “Thử cảnh mới · Tìm căn cứ”. Hai bước có tên và dấu chọn. Dùng Tab và Enter hoặc chạm, bấm chuột để chọn một dòng mỗi bước rồi kiểm tra. Không tràn ngang, nút bài mới cao từ 44 px ở hai khổ thử. Giảm chuyển động ở khổ lớn.
- **Cách chơi.** Trên gốc, luôn bấm phương án trên cùng còn lại qua sáu câu đọc vẫn được dấu, đúng ngay 1/6 và 2/6 ở hai khổ. Bản mới tăng từ 0 lên 6 cặp bắt buộc ở nhóm đọc và từ 0 lên 3 cặp ở nhóm phân số. Với LT4-039, lặp hai lần cặp đầu vẫn [dừng tại câu 1](390-chan.jpg). Đổi căn cứ hoặc lý do sai, [giữ phần đúng](768-sai-0.jpg). Không loại lựa chọn sau khi sai. Dấu chỉ ghi hoàn thành. [Bảng cuối](390-ket-1.jpg) tách kết quả ở cảnh mới. Mỗi khổ cố ý làm sai hai cảnh mỗi nhóm, ghi nhận 4 tự làm và 2 sau gợi ý ở đọc, 1 và 2 ở Toán. Ôn lại đúng hai câu mỗi nhóm.
- **Mỹ thuật.** Dải chia ô bằng nhau có phần gạch chéo và phân số chữ. Giữ bảng giấy hiện có. Không đổi cảnh 3D hay chuyển động. Ảnh trong hộp thoại trên nền Canvas dự phòng.
- **Truyện.** Mầm cuộn chiếu trước mưa, rồi Vừng cất thóc trước mưa. Ở biến thể khác, từ dấu hiệu gió trở lại chuyển sang chong chóng đứng yên. Lời giải cho biết quan hệ giữa hành động và kết luận. Không đổi tuyến truyện chính.
- **Học tập.** [Bài gốc](../../dist/extra-grade4.js) và [cảnh mới](../../dist/evidence-grade4.js) nối theo mã. Tiếng Việt 4 tập 1 bài 1 trang 8–9 theo thư viện, LT4-039–044 luyện tìm chi tiết và suy luận trên đoạn tự soạn. LT4-092–094 theo [Toán 4 tập 2 bài 58 trang 64](../47-52/52-bao-phu.md), so sánh phần cùng mẫu trong từng hình. Từ 3/8 và 5/8 bể sang độ dài gieo 4/6, 2/6 và 3/6 trên luống dài bằng nhau. Thử thêm chọn phần ngắn nhất và [lượng nước giữa hai mốc](768-cap-0-2.jpg). Mức vận dụng do game đặt. Có thể đoán trúng một cặp, đặc biệt khi chơi lại. Số đúng ngay chỉ mô tả lượt đó. Chưa đo năng lực học sinh.

### Bảo toàn và giới hạn

Node 22.16.0 đạt 346/346 → 349/349. Kiểm tra cả 81 tổ hợp, lệnh cũ, dữ liệu dở và đã xong. Chạy kiểm tra chỉ mục, tools/offline-smoke.mjs và mô phỏng cập nhật 0.8.3 → 0.8.4 qua máy chủ cục bộ. Chromium Linux, hồ sơ riêng. Mở Luyện tập → Sổ khám phá, thử cả chín cảnh ở hai khổ, đóng và tải lại ngoại tuyến sau khi sai, giữ cặp đã chọn và thứ tự. Hai thẻ cùng kiểm tra, bấm tiếp, chỉ lên 2/6. Dấu cũ, ví và bài chính 25 + 28 giữ nguyên. Không đổi khuôn bản lưu chính. Chưa thử máy thật, trình đọc màn hình, học sinh hoặc đo pin. LT-016 vẫn cần iOS.
