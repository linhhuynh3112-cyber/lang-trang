# 70 · Đoàn rước trên sông · 0.16.0

## Phiếu trước khi sửa · 16/12/2026

Sau #123, [LT-034](../../AUDIT_BACKLOG.md#lt-034) được chơi lại ở Bến Trăng. Trên a4d7554, Vừng dẫn đoàn rước nhưng chỉ thấy một thuyền và bộ đếm đèn. Ôn tập có thanh chia thử tổng và hiệu. Trẻ chưa tự thắp đèn theo hai điều kiện, cũng chưa dự đoán được hiệu đổi thế nào khi chuyển một đèn. Chọn duy nhất [LT-035](../../AUDIT_BACKLOG.md#lt-035) sau 69.

1. Trong 60 giây đầu, từ Chợ nổi → Hoa tiêu tìm Đoàn rước, thấy hai thuyền trên sông đêm. Dành phần hơn cho đúng thuyền, ghép phần bằng nhau. Mỗi lần thử đổi kết quả trên vật thể. Đo số thao tác sửa riêng thuyền mà không mất phần đã chia đúng.
2. Lời nhờ mới thay đổi khoảng chênh khi tổng giữ nguyên. Chọn hướng và số đèn chuyển, xem trước, sửa từng phần. Chỉ cho khởi hành khi đúng. Bốn bến, hai lượt mỗi bến, đổi dữ kiện và vai, thuyền đã giúp xuất hiện lại trong hội. Đèn Hoa tiêu vẫn giữ riêng, không bắt buộc thắng trước.
3. Đối chiếu Toán 4 Kết nối tri thức với cuộc sống tập 1 bài 25 trang 86–87, m-sum-diff. Hai phần bằng nhau và phần hơn theo cách tìm số bé trước, sau đó vận dụng chuyển đèn. Không thay chương trình, kho, ví, dữ liệu lưu làng hay bản đồ 3D.
4. So ảnh cùng cảnh trước sau, hạt 82 ở 106% và 83 ở 165%. Thử chuột, phím, chạm, hai khổ dọc và ngang, ngoại tuyến, làng cũ, hai thẻ, chơi lại và không thưởng lặp. Kiểm tra Node 22, chỉ mục, cập nhật và hồi quy Hoa tiêu. So cả năm tiêu chí [Hội đèn](../63/README.md).

**Câu hỏi duyệt** · Khi đổi bên cần nhiều đèn hơn, trẻ có thể giữ nguyên phần đúng và thấy mỗi lần chuyển một đèn thì một bên bớt một, bên kia thêm một không?

## Tự duyệt ngày 17/12/2026

Nền `c83ac9f` sau [#124](https://github.com/linhhuynh3112-cyber/lang-trang/pull/124), nhánh `codex/ruoc-70`, cây dist `3e674fd`. Đã so cây dist của nền với `a4d7554` dùng làm đối chứng. Hai bản giống nhau. [Nhật ký LT-035](../../AUDIT_BACKLOG.md#lt-035) ghi cả lỗi trên bản thử trước khi chỉnh cảnh ngang. Chờ xác minh trên main.

**Trong phút đầu** · Từ màn đầu hoặc sân làng, chọn Chợ nổi → Đoàn rước. Có thể đi từ Hoa tiêu. Ở Bến Trăng, Vừng nhờ chia 19 đèn, Sao hơn 5. Chọn thuyền, chọn số đôi. Hai hàng đèn sáng ngay, phần hơn có dấu cộng. Đếm cả hai hàng và so thuyền với lời nhờ trước khi thắp. Đây là quan sát khi tự chơi.

**Câu trả lời** · Có. Trên 0.15.0 chưa có thao tác chia trên hai thuyền. Trên 0.16.0 chọn nhầm Sen thì chạm Sao một lần, giữ 7 đôi, thay vì chọn lại cả hai phần. Một lần chuyển làm bên gửi bớt một, bên nhận thêm một. Nhìn từ Sen, 9 so với 10 là ít hơn một, 10 so với 9 là nhiều hơn một. Khoảng cách tuyệt đối vẫn là một. Chuyển bốn đèn mới đủ 11 và 8. Gợi ý đã sửa và có kiểm thử riêng cho chỗ dễ nhầm này.

### Cùng cảnh trước và sau

Mỗi ảnh đọc theo hàng từ trái sang phải, trên là 0.15.0, dưới là 0.16.0. Sân làng nắng, Chợ nổi, Hoa tiêu ở cùng Bến Sen. Tranh mới là lớp trò chơi riêng. Không tính cảnh làng 3D hay Hoa tiêu cũ vào mức nâng cấp.

![Điện thoại hạt 82 ở 106%, thấy lối vào cạnh thuyền và trên đầu Hoa tiêu](phone.jpg)

![Máy tính bảng hạt 83 ở 165%, cùng ba cảnh](tablet.jpg)

### So với Hội đèn trăng

| Tiêu chí | Kết quả tự duyệt trong mô phỏng | Căn cứ |
|---|---|---|
| Mỹ thuật và chuyển động | Đạt | Cảnh sông đêm, mái phố theo bến, người đội nón cầm chèo, hai thuyền đèn tròn và quả trám. Mặt nước phản sáng, đoàn thuyền lớn dần, thuyền đi ngược chiều nhau. Đã sửa cảnh mất thuyền ở màn ngang và tách mặt nước khỏi mái nhà. |
| Giao diện | Đạt | Từ Chợ nổi chỉ một lần chọn, đi từ Hoa tiêu cũng được. Dọc xếp tầng, ngang đặt sân cạnh bảng. Có tên, số, dấu cộng, tiêu điểm phím và chế độ giảm chuyển động. |
| Cách chơi và chơi lại | Đạt | Chia rồi điều chuyển, thay riêng hướng hoặc số. Đêm một đổi thuyền dẫn, đêm hai giữ thuyền dẫn nhưng đổi khoảng cách. Đổi đề thay cả tổng và bên nhận phần hơn. |
| Nhiệm vụ và hệ quả | Đạt | Tám lời nhờ tại bốn bến. Vừng đưa đội trống sang thuyền khác, khi về làng đoàn múa lân cần cách chia khác. Mỗi chuyến góp một thuyền vào hội, một sao và đèn trên lối vào chợ. |
| Tiến trình và hồi quy | Đạt | Làng cũ giữ nguyên, không ghi vào kho hay điểm học. Tải lại tiếp tục đúng chuyến, mỗi chuyến chỉ có một sao, bản đồ Hoa tiêu vẫn 1/8 sau khi đoàn rước đạt 2/8. |

Đánh giá ngang mức thay đổi của [Hội đèn trăng](../63/README.md) theo năm tiêu chí. Sức chơi lại nằm ở hai quyết định liên tiếp trên cùng vật thể và hai loại biến thể. Cốt truyện hiện mới thể hiện qua lời nhờ ngắn và đoàn thuyền. Trẻ vẫn có thể thử dần. Chưa có bằng chứng về mức hiểu bài của học sinh hay độ mượt trên máy thật.

**Học liệu** · Đã đối chiếu Toán 4 Kết nối tri thức với cuộc sống, tập một, bài 25, trang 86–87, [m-sum-diff](../47-52/52-bao-phu.md). Số nhỏ giúp đếm được. Tách phần hơn và chia đôi số còn lại thuộc bài tìm hai số khi biết tổng và hiệu. Đổi đội hình là vận dụng nâng cao tự soạn, chưa có chuẩn độ khó thực nghiệm. Dữ kiện và cách kiểm tra ở parade-grade4.js, tách khỏi điều khiển và tranh. Không đổi tiến độ lớp 4.

![Chọn nhầm và sửa thuyền, chuyển thiếu, thử 2, 3 rồi 4 đèn](chia.jpg)

![Hai khung khi thuyền chạy, đổi đề tổng 14 giữ một sao, đêm hai sửa hướng rồi mở lại ngoại tuyến](hoi.jpg)

![Đọc từ trái sang phải từng hàng. Ba khung đầu 844 × 390, ba khung sau 1280 × 720. Mỗi khổ có cảnh sai, kết quả và danh sách hội](ngang.jpg)

### Kiểm tra

- Chromium 131 Linux, hồ sơ riêng. Chơi chạm mô phỏng 390 × 844 ngoại tuyến. Ở Cồn Mây, chọn nhầm phao A, thoát và tải lại, sửa C giữ lý do góc tù, chọn A nhọn ở cửa sau, nhận nồi canh và một đèn. Chuyển sang Bến Trăng. Đêm đầu sửa thuyền, chuyển thiếu, thoát, tải lại giữ lựa chọn rồi sửa thành 4. Đổi đề tổng 14, chia 6 đôi, chuyển 2 sang Sao, vẫn một sao. Đêm hai tổng 19, sửa hướng giữ số 1 được 8 và 11, tải lại 2/8.
- Hồi quy bổ sung 8 chuyến trên từng khổ 390 × 844, 768 × 1024 giảm chuyển động, 844 × 390 và 1280 × 720. Chạm, chuột, Enter và Escape, sai thuyền và hướng, sửa, đủ 8/8 sau tải lại. Không gặp lỗi trang, tràn khung hay đoàn phụ đè thuyền ở các trạng thái đo. Nút trong trò chơi tối thiểu 44 px. Hai thẻ thử cùng chuyến trên điện thoại, thẻ cũ báo thay đổi.
- Bản lưu mô phỏng có 3 sách, 2 đồ thủ công, 4 thức ăn, bản máy tính bảng bỏ trường history. Mở hội qua Hoa tiêu rồi thoát, hai chuỗi lưu làng y nguyên. Sao lưu riêng trong trình duyệt, không đi theo tệp làng. Chưa thử iOS thật, trình đọc màn hình và học sinh.
- Node 22, `node checks/offline.mjs --check`, `npm test` qua 395 kiểm thử, kể cả vét cạn lựa chọn trên 8 × 24 đề. `node tools/offline-smoke.mjs` qua hai khổ dọc.
- Đo riêng sân 3D hạt 82, nắng, 135%, SwiftShader. Trung vị 9 lượt vẽ sau 4 lượt đầu, đồng bộ đọc điểm ảnh, mili giây chi tiết và tiết kiệm. So a4d7554 với bản thử trước chỉnh nền nước, cùng mã sân làng. 390 × 844 từ 67,4 và 63,1 sang 61,3 và 80,2. 768 × 1024 từ 102,5 và 134,2 sang 100,5 và 129,4. CPU chậm 4 lần ở điện thoại từ 90,9 và 90,3 sang 73,3 và 99,4. Mẫu tiết kiệm trên điện thoại chậm hơn, cần đo thêm trên thiết bị. Không suy ra FPS hay tốc độ trò chơi từ phép đo này.
- Đo lại cùng cách trên dist cuối 3e674fd. Điện thoại từ 68,9 và 78,2 sang 62,2 và 75,9. Máy tính bảng từ 113,3 và 150,2 sang 105,2 và 120,3. Điện thoại giảm tốc CPU từ 76,7 và 91,2 sang 81,8 và 72,6. Mức chậm của chế độ tiết kiệm không lặp lại. Kết quả dao động, chưa kết luận thay đổi tốc độ.
