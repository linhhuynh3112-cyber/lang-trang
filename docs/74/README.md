# Mục 74 · Chợ Mây · 0.20.0

## Phiếu trước khi sửa · 17/12/2026

Từ 96ccec2 sau #131. Mục 73 đã cho bó đèn, sửa từng hàng và giao lại. Ở LT4-083 và LT4-084 trong Sổ khám phá, trẻ có thể chọn một trong ba số mà chưa phải cân vật hay loại khối lượng sọt. Chọn LT-041 vì phép đổi cùng đơn vị có thể giúp trẻ tự lập và thử một phương án vận chuyển. Chỉ làm trải nghiệm này, chưa chuyển mục.

1. Trong 60 giây đầu ở Luyện tập, thấy lối Chợ Mây. Mở cảnh ruộng bậc thang, đặt quả cân, nhìn đòn cân nghiêng và nghe hoặc đọc phía nặng. Giữ nguyên lối về và bài đang làm.
2. Cân cả sọt, tự nhập số kg hàng không kể sọt, xếp thêm kiện vừa đơn hàng rồi kéo cáp sang bản. Giữ quả cân và kiện đúng khi sửa. Đo số bước sửa thừa một quả, một kiện. Không đưa ba đáp án số để đoán. Đổi số, vị trí và khối lượng sọt khi chơi lại.
3. Bốn điểm nhận có nhu cầu và kết quả riêng, tám chuyến. Mỗi điểm có một cờ lưu tại máy như Phố đèn. Không đổi tệp làng, kinh tế, chương trình, cách chấm hay kiến trúc. [Toán 4 Kết nối tập một](../47-52/52-bao-phu.md), B17 tr.56 m-unit và B2 tr.9 m-add, m-subtract. Phép đổi cơ bản, tình huống phối hợp tự soạn.
4. So cùng Luyện tập trước và sau, thêm biến thể. Chụp cân lệch, cân bằng và chuyển động cáp. Kiểm chuột, chạm, phím, dọc và ngang, giảm chuyển động, hai thẻ, ngoại tuyến, làng cũ, thoát và mở lại. Kiểm từng cờ và ví. Đối chiếu năm tiêu chí Hội đèn, nêu phần chưa thử.

## Tự duyệt · 17/12/2026

Nhánh codex/can-may-74, gốc 96ccec2, cập nhật 0202928 sau [#137](https://github.com/linhhuynh3112-cyber/lang-trang/pull/137). [LT-041](../../AUDIT_BACKLOG.md#lt-041). So với Hội đèn trăng, mức thay đổi đạt trong phạm vi mô phỏng nhờ một cảnh riêng, ba bước buộc dùng kết quả trước, hai cách ghép đúng và bốn đích có thể chơi lại. Lối vào nằm trong Luyện tập, không hiện ở màn chào. Không tính thành tích Phố đèn cho mục này.

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Cân nghiêng, ngang và trừ bì](can.jpg), [cáp qua núi, bạn đón cờ](cap.jpg). Tranh SVG và chuyển động tự tạo cho hoạt động 2D | Các bản dùng chung phong cảnh, khác hàng, áo và lời nhờ |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Trước và sau](vao.jpg), [màn ngang](ngang.jpg). Bốn khổ không tràn, nút từ 44 px, thoát về đúng lối vào | Thử đọc màn hình thật |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | [Đổi chuyến](doi.jpg). Thay khối lượng, số kiện, thứ tự và đơn vị. Đổi một hoặc nhiều kiện, không mất hàng còn đúng | Quan sát cách trẻ tính nhẩm |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | Bốn bản, tám đơn. Giúp Vy làm si rô, bà sao chè, Mầm nướng ngô, Mây nấu xôi. Chỉ một cờ mỗi bản, xem lại ở Các bản | Chưa có nhánh truyện sau giao hàng |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | Dùng dữ liệu tạo từ 0.19.0, có cả mẫu bỏ history, hai thẻ, tải lại ngoại tuyến, nguyên chuỗi lưu làng, 414/414 | Chưa thử iOS thật |
| LT-041 | Đạt | Đổi yến, trừ bì, thử hai cách giao 60 kg, một đơn 1 tạ. Không đưa sẵn đáp án khối lượng hàng | Xác minh lại trên main |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | Dữ kiện lớp 4 tách khỏi cân, dùng preferences như Phố đèn | Cờ và đơn chỉ ở trình duyệt này, không theo tệp làng |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [Cùng làng và Luyện tập](lang.jpg) · Người, Trái Đất, thung lũng, hạt 82, sáng nắng, WebGL phần mềm 390 × 844, không thêm nút che sân | Không thay mô hình 3D |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Chạm, chuột và phím. 390 × 844, 768 × 1024, 844 × 390, 1280 × 800, giảm chuyển động ở 768 | Chưa thử đa điểm trên máy thật |
| Bản lưu, thưởng và ngoại tuyến | Đạt | Bản Đào 1/4 sau hai chuyến, 4/4 khi xong tám chuyến, ví 28/20/8. Dữ liệu đổi ở thẻ khác được đọc lại trước thao tác | Chưa thử hai thiết bị |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt cục bộ | Node 22.16, Chromium 131 Linux, chỉ mục và offline-smoke hai khổ qua. Đo bên dưới | Xem Actions tại SHA đầu PR, máy thật chưa thử |

### Tự chơi và cách thử lại

- Trong 60 giây đầu của Luyện tập thấy giỏ mận cạnh Chợ Mây. Trước chỉ chọn số ở LT4-083 và LT4-084. Nay mở Bản Đào, thêm hai quả 1 yến, một quả 5 kg và một quả 1 kg. Đĩa phải trĩu xuống. Bỏ đúng 1 kg bằng một chạm. Kiểm 25 kg bị nhắc trừ sọt, gỡ 5 và nhập 3.
- Thêm 2 yến và 15 kg, thử kéo thấy thiếu 2 kg. Thoát, tải lại vẫn giữ A và F. Gỡ F rồi chọn C trong hai chạm, giữ A, nhận cờ. Cũng nhận 60 kg bằng 23 + 7 + 30. Đổi chuyến, 37 − 3 = 34, ghép 20 và 16 hoặc 12 và 24. Vẫn một cờ. Trước đây chưa có cân để so số bước sửa. Qua Đỉnh Gió, dùng 41 + 17 + 20 + 22 = 100 kg.
- Học tập · Đã xem trang in 56 và 9 tập một. Tự phân biệt khối lượng hàng và sọt, đổi đơn vị, bù phần thiếu. Trẻ vẫn có thể thử dần. Chưa kết luận khả năng chuyển giao ở học sinh. Phản hồi giải thích khi tính cả sọt và phân biệt khi không thể sửa bằng một lần đổi.
- Kiểm thêm bằng trình duyệt 2D, đi tám đơn mỗi khổ, giữa lượt thoát và tải lại, kiểm tiêu điểm và bản lưu. Không thấy lỗi console. Kịch bản ban đầu chọn cùng lúc hai nút mở danh sách bản, chạy lại với nút Xem cờ. Chín kiểm thử mới duyệt tổ hợp kiện và chặn dữ liệu dở dang sai.

### Thời gian vẽ sân làng

world-benchmark.mjs, SwiftShader 135%, nắng hạt 82, 13 khung mỗi lần. Ba lần trên mỗi bản, trung vị của ba số đo, ms. Không chạy Chợ Mây trong phép đo sân.

| Khổ và CPU | Chi tiết trước → sau | Tiết kiệm trước → sau |
|---|---|---|
| 390 × 844 | 75,3 → 74,4 | 63,3 → 61,1 |
| 768 × 1024 | 122,9 → 120,9 | 141,2 → 125,5 |
| 390 × 844 chậm 4 lần | 86,2 → 84,0 | 85,5 → 102,2 |

Ở 768 tiết kiệm, nhánh đo 191,0 / 125,5 / 117,8. Ở 390 tiết kiệm chậm, 111,2 / 102,2 / 71,2. Không đổi mã vẽ sân. Chưa tách được ảnh hưởng tải máy. Không suy ra FPS hay pin. Chưa thử 10 phút trên iPhone và Android. Lặp quy trình kéo, xoay, thu phóng và theo Mầm ở [tiêu chuẩn](../../QUALITY_STANDARDS.md#thiet-bi).
