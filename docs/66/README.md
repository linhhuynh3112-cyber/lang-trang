# Mục 66 · Chợ nổi · 0.12.0

Phiếu trước khi sửa ngày 16/12/2026, từ `147647f`. LT-031, đề xuất từ kết thúc Đầm sen của LT-030. Mực đưa thuyền hoa về bến qua lời kể. Trẻ chưa thể tự chở hàng, nghe theo lời nhờ bằng chữ tiếng Anh để xếp giỏ và giao đúng thuyền. Trong 60 giây đầu, mở Chợ nổi ở màn đầu hoặc sân, thấy thuyền chở hàng, chạm vật cho vào từng giỏ theo lời khách, đổi chỗ hai giỏ và thấy hàng đổi ngay.

1. Làm bốn bến với bốn câu chuyện, chuyển động sông, thuyền và hàng. Trên cùng cảnh 390 × 844 hạt 82 sáng nắng 106%, thêm 768 × 1024 hạt 83 ở 165%, so lối vào, xếp nhầm, sửa một giỏ hoặc đổi hai giỏ, giữ phần đúng.
2. Xếp hàng theo thứ tự, xử lý khách đổi ý, chọn thuyền bằng hai dấu hiệu. Thử lại có đổi cả thứ tự, mặt hàng và khách. Thử sức đọc quan hệ trước, sau, ở giữa và loại trừ, thay vì nhớ vị trí. Nhận cờ trên sông, có thể nhìn lại sau tải lại. So với Hội đèn 0.9.0 trên năm tiêu chí. Không thay kho, ví, chương trình, bản lưu làng hay mô hình 3D.
3. Đối chiếu thư viện, phân tách học liệu lớp 4. Thử chuột, phím, cảm ứng hai khổ dọc và kiểm tra ngang, tắt tiếng, giảm chuyển động, thoát, tải lại ngoại tuyến, làng cũ, hai thẻ, không nhận lặp. Kiểm tra Node 22, chỉ mục, nâng phiên bản và hồi quy Hội diều.

**Câu hỏi duyệt** · Trẻ có thể dùng lời tiếng Anh để sửa đúng phần hàng bị đổi và nhận ra thuyền mới dù vị trí thay đổi không?

## Kết quả 16/12/2026

[Lý do chọn LT-031](../../AUDIT_BACKLOG.md#lt-031) · [Đối chiếu Hội đèn trăng](../63/README.md) · [Tiến độ](../../PROGRESS.md#cho-noi-66)

| Cùng cảnh | Trước · 0.11.0 | Sau · 0.12.0 |
|---|---|---|
| Mở game 390 × 844 | ![Màn đầu có Hội diều](start66-390-home.jpg) | ![Nút thuyền cạnh Hội đèn](market66-390-home.jpg) |
| Sân sáng nắng 106% | ![Hạt 82 trước](start66-390-yard.jpg) | ![Hạt 82 thêm lối xuống chợ](market66-390-yard.jpg) |
| Sân 768 × 1024, 165% | ![Hạt 83 trước](start66-768-yard.jpg) | ![Hạt 83 sau](market66-768-yard.jpg) |

**Mỹ thuật** · [Trước, Mực chỉ kể về thuyền hoa](start66win.jpg). Trong phút đầu, một lần chạm mở cảnh sông riêng với nhà sàn, đèn, người chèo xuồng, ba giỏ trống. Hàng lên giỏ theo tay người chơi. Bến Trăng lên đèn trên nền nước tối. So với sông đêm Hội đèn, ở đây thuyền là nơi thao tác từ xếp hàng đến nhận cờ. Sân 3D giữ địa hình và chuyển động cũ. Cảnh mới vẽ bằng SVG 2D.

| Mái chèo và xuồng qua sông | Khung kế | Khung kế |
|---|---|---|
| ![Xuồng vào](market66-390-ma.jpg) | ![Đổi góc mái chèo](market66-390-mb.jpg) | ![Qua bến](market66-390-mc.jpg) |

**Giao diện** · Từ màn đầu hoặc từ sân đều vào thẳng đơn đang làm. Trên dọc, đọc yêu cầu phía trên giỏ và chọn bên dưới. Khổ [844 × 390](market66-844-mhard.jpg) và [1280 × 720](market66-1280-mhard.jpg) đặt thuyền cạnh đơn, giữ tay khỏi che giỏ. Dùng hình kèm chữ cho hàng và dấu hiệu thuyền. Chạm giỏ rồi chạm hàng, không bắt buộc kéo. Thử chuột, chạm mô phỏng, Enter và Esc. Kiểm nút chợ tối thiểu 44 × 44 CSS px, tắt tiếng và giảm chuyển động. Chưa thử trình đọc màn hình.

| Chơi Bến Sen | Sai thứ tự | Khách đổi ý |
|---|---|---|
| ![Xếp xoài trước](market66-390-mintro.jpg) | ![Chỉ giỏ một và hai có dấu hỏi](market66-390-mwrong.jpg) | ![Thay táo bằng cam](market66-390-mchange.jpg) |
| ![Đúng màu nhưng sai số đèn](market66-390-mfleet.jpg) | ![Nhận cờ](market66-390-mgold.jpg) | ![Mở lại chợ](market66-390-mback.jpg) |

**Cách chơi** · Trước đây không có bước giao hàng. Tự chơi cảm ứng 390 × 844 ngoại tuyến. Chọn táo, xoài, chuối rồi kiểm. Chọn giỏ 1 và xoài trong hai chạm đổi đúng hai món, giữ nguyên chuối. Sau khi kiểm lại, thoát và tải lại vẫn ở bước đổi hàng. Chọn giỏ 2, chọn cam, đúng hai chạm, không phải xếp lại ba món. Kiểm hàng, thử thuyền đỏ hai đèn, được nhắc đếm lại. Chọn đỏ một đèn, nhận cờ. Tương tự việc phải thử lại với tổng mới ở Hội đèn, mỗi lần chơi đơn mới phải đọc lại dữ kiện. Mỗi bến và mức có chu kỳ 24 hoán vị của bốn món, gồm ba món lên thuyền và một món thay thế.

**Câu chuyện và thưởng** · Mực mời bạn trái cây, Mầm đưa quà đến lớp, Mây lo bữa tối và Vừng đón đoàn rước trăng. Mỗi yêu cầu làm thay đổi món cần giao. Hai mức cho bốn bến tạo [tám cờ](market66-768-mall.jpg) có thể xem lại. So với đèn treo ở sân của Mục 63, cờ hiện trên thuyền và bảng các bến. Hệ quả với người nhận còn qua lời kể. Không cấp tài nguyên, không đổi quan hệ làng.

**Học tập** · Có thể giải đơn khác bằng cùng cách đọc. Bến Trăng thử sức, bánh nằm giữa diều và hoa, diều sau hoa nên xếp hoa, bánh, diều. Giữ bánh và diều, thay hoa bằng táo. Một đèn đúng nhưng cờ vàng sai. Chọn cờ đỏ một đèn do câu phủ định hai đèn. [Đơn sau](market66hard2.jpg) cho bánh sau hoa, diều trước hoa, phải đảo thành diều, hoa, bánh. Giữ diều và hoa nên thay bánh. Thuyền xanh lam một đèn nay đứng đầu. Tải lại vẫn 2/8. Có thể dò đáp án qua phản hồi, chưa đo việc trẻ tự giải thích.

Đối chiếu [thư viện lớp 4](../47-52/52-bao-phu.md) · Tiếng Anh, bài đọc chỉ dẫn ngắn, en-before-after, en-how-many và en-meaning. Mức đầu đọc trình tự và đếm. Thử sức kết hợp hai quan hệ, giữ hai món và loại trừ bằng phủ định. Nội dung tự viết, tham khảo dạng đọc của [Cambridge A1 Movers](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/movers/format/) và [A2 Flyers](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/flyers/format/). Chưa có căn cứ gán trang SGK tiếng Anh hay chuẩn hóa trình độ. Học liệu riêng trong market-grade4.js, không mở lớp 5 hoặc đổi tiến độ lớp 4.

**Chất lượng** · Node 22.16, npm test 382 → 385 đạt, node checks/offline.mjs --check và node tools/offline-smoke.mjs đạt. Chromium 131 trên Linux mô phỏng, hồ sơ riêng. Qua hai thẻ, cập nhật 0.11.0 → 0.12.0 giữ lượt dở số 2 với ví 40/20/8 và hồ sơ đã hoàn thành 52/20/8. Giữ kho và tiến độ làng cũ, thử mất mạng, tải lại, hai thẻ cùng đơn, chơi lại không nhân cờ. Hồi quy Hội diều đủ bốn diều, bốn sao. Tám tuyến chợ ở cả bốn khổ. So với Hội đèn, tiến độ bộ sưu tập vẫn độc lập với làng.

Trung vị chín mẫu vẽ sân 135% sau bốn lần làm nóng, theo thứ tự chi tiết và tiết kiệm, ms. 390 × 844 từ 70,5 và 72,4 thành 81,1 và 77,4. 768 × 1024 từ 100,9 và 146,0 thành 107,5 và 130,8. Giảm tốc CPU bốn lần ở 390 từ 79,3 và 75,3 thành 76,7 và 87,8. Một cặp chạy nối tiếp bằng phần mềm, chưa thể quy chênh lệch cho Chợ nổi hoặc suy ra tốc độ trên điện thoại thật.

**Kết luận** · Đạt năm tiêu chí Hội đèn trong môi trường mô phỏng theo các bằng chứng trên. Điểm mới rõ nhất là trẻ có thể tự sửa và đổi đơn ngay trên thuyền, phải đọc lại khi khách đổi ý. Chưa thử iOS thật, chưa quan sát học sinh và chưa kết luận đạt AAA.
