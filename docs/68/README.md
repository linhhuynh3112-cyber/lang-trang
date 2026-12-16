# 68 · Xưởng dệt cờ · 0.14.0

## Phiếu trước khi sửa · 16/12/2026

Sau #119, đã chơi lại Hội sen và Bếp nhà bè. [LT-033](../../AUDIT_BACKLOG.md#lt-033) tiếp nối [LT-032](../../AUDIT_BACKLOG.md#lt-032) và phần còn thiếu trong [bảng học liệu](../47-52/52-bao-phu.md). Trên 3a7eaf5 trẻ diễn xong chỉ nhận dấu, không thể tự thiết kế một phần sân khấu. Bài nhân phân số chưa cho trẻ tự tạo mô hình ô vuông. Mục tiêu là dệt cờ dùng ngay ở thủy đình, thử hai cách xếp khác nhau cho cùng phân số.

1. Trong 60 giây đầu từ Chợ nổi → Rối nước, tìm Dệt cờ, chọn sợi dọc và ngang, thấy hoa văn xuất hiện đúng giao điểm. Chọn thừa một sợi, bỏ bằng một chạm giữ mọi sợi khác. Đếm lần sửa, so ảnh cùng sân trước và sau.
2. Bốn bến, mỗi bến hai đơn. Từ phần hàng và cột tìm phần diện tích, rồi suy ngược số hàng từ số ô hoa. Nhập tử và mẫu theo lưới gốc. Đổi vị trí dải màu, giữ đúng số ô, treo mẫu tự dệt, xem lại trong bộ sưu tập. Không thưởng lặp. Không sửa chương trình, kinh tế, định dạng lưu làng hoặc cảnh 3D.
3. Thử lại ngoại tuyến, hai thẻ, mở làng cũ, cập nhật, cảm ứng, chuột, bàn phím, giảm chuyển động. Hai khổ dọc, hai khổ ngang. So sân 106% hạt 82 với biến thể 165% hạt 83. Chạy Node 22, kiểm thử, chỉ mục ngoại tuyến và hồi quy rối. Đánh giá theo năm tiêu chí [Hội đèn](../63/README.md).

**Câu hỏi duyệt** · Khi đổi kích thước khung, trẻ có thể dùng giao điểm của hai nhóm sợi để dệt đúng phần vải mà vẫn tự chọn được hình không?

## Thử nghiệm ngày 16/12/2026

[Nhật ký LT-033](../../AUDIT_BACKLOG.md#det-co-68) · [Tiến độ](../../PROGRESS.md#det-co-68)

| Cùng cảnh | 0.13.0 | 0.14.0 |
|---|---|---|
| Sân làng 106%, hạt 82, 390 × 844 | ![Sân trước](main68-390-yard.jpg) | ![Sân giữ nguyên](try68-390-yard.jpg) |
| Từ sân đó vào Chợ nổi rồi Rối nước | ![Trước](main68-390-theatre.jpg) | ![Có Dệt cờ](try68-390-theatre.jpg) |
| Từ làng cũ hạt 83, 165%, 768 × 1024 | ![Trước](main68-768-theatre.jpg) | ![Sau](try68-768-theatre.jpg) |
| Từ màn đầu, hồ sơ mới 768 × 1024 | ![Trước](main68stage.jpg) | ![Sau](try68stage.jpg) |

**Mỹ thuật** · Mở sân khấu trong Chợ nổi. Trong phút đầu chạm Dệt cờ, chọn một cột rồi một hàng để thấy con thoi chạy qua, hai dải chỉ giao nhau thành một bông sen. Hoa văn SVG tự vẽ theo từng ô, màu kèm hướng sọc. Dệt xong, cờ trên mái giữ đúng vị trí các sợi. Ba khung hình cách nhau khoảng một giây, 390 × 844. Khi giảm chuyển động vẫn nhìn thấy hoa văn. Đây là cảnh 2D riêng. Không tính sân 3D cũ vào phần nâng cấp.

| Cờ nghiêng | Qua giữa | Đổi chiều |
|---|---|---|
| ![Một](wind680.jpg) | ![Hai](wind681.jpg) | ![Ba](wind682.jpg) |

**Giao diện** · Hai lối từ màn đầu và sân cùng qua Chợ nổi → Rối nước → Dệt cờ. Nút dọc và ngang xếp đúng mép lưới, chọn thêm hay bỏ bằng cùng một nút. Trên [điện thoại ngang](try68844extra.jpg) đặt câu hỏi bên phải. [Máy tính](try681280win.jpg) hiện mẫu đã dệt. Kiểm tra tràn và vùng bấm từ 44 × 44 CSS px, thử chạm, chuột, Enter và Esc. Phải qua hai màn mới thấy nút. Chưa thử bàn phím ảo iOS.

**Cách chơi** · Tự chơi 768 × 1024 ngoại tuyến. Trước chỉ diễn và sưu tập dấu. Nay chọn cột 1, 2, 4 và hàng 2, 3. [Thừa một cột](try68wrong.jpg). Chạm cột 2 đúng một lần để bỏ, giữ bốn sợi còn lại. Trước không có thao tác tương đương. [Nhập 1/3](try68equal.jpg), game công nhận tương đương và yêu cầu đếm theo lưới. Điền 4/12, [xem cờ tại Hội sen](try68flag.jpg).

**Truyện và thưởng** · Mực cần thêm cờ dẫn lối ra đầm. Lần này chỉ biết hai cột và sáu ô hoa. Thử hai hàng, thoát về màn đầu, [tải lại vẫn có gợi ý](try68back.jpg). Thêm hàng thứ ba, nhập 6/20. [Đổi cột 4 sang 5](try68changed.jpg), số cờ vẫn 2/8, [hình cờ thay đổi](try68newflag.jpg). Từ Bộ cờ chọn Lửa bếp, làm 6/12, nút xem cờ mở [Bếp nhà bè](try68other.jpg). Tám đơn gắn với bốn bến, hai đơn mỗi bến. [Bộ cờ](try68390all.jpg) lưu mẫu mới nhất của từng đơn, mỗi sân treo mẫu vừa hoàn thành của bến ấy. Không thêm tài nguyên. Cờ lưu riêng trên trình duyệt như dấu rối, không đi theo tệp xuất làng.

**Học tập** · [Toán 4 tập 2, bài 63 trang 86](../47-52/52-bao-phu.md), m-fraction-multiply. Đơn đầu luyện nhân, đơn tìm hàng yêu cầu suy ngược qua số nhóm, là biến thể tự soạn. Nội dung trong loom-grade4.js. Chấm theo số ô, cho phép nhiều bố trí. Câu hỏi duyệt được kiểm chứng ở thao tác đổi lưới và đổi vị trí khi giữ nguyên diện tích. Trẻ vẫn có thể đếm từng ô. Chưa kết luận trẻ hiểu phép nhân nếu chưa nghe giải thích.

**Chất lượng** · Chromium 131 Linux mô phỏng, 390 × 844, 768 × 1024, 844 × 390 và 1280 × 720. Tự chơi như trên và chạy bổ sung tám đơn, tám hồi rối, hai thẻ cùng sửa, tải lại và đổi mẫu ở 8/8. Thử làng cũ với SwiftShader, [treo cờ giữa câu hỏi](try68-768-flags.jpg) vẫn giữ câu hỏi, ví, kho, tiến độ, đèn và tem. Cập nhật qua hai thẻ 0.13.0 → 0.14.0, 390 giữ câu số 2 với ví 40/20/8, 768 đã trả lời giữ 52/20/8. Node 22.16, npm test 388 → 390 đạt, node checks/offline.mjs --check và node tools/offline-smoke.mjs đạt.

**Hiệu năng** · Một lần đo riêng lúc chạy nhiều ca, 768 chi tiết lên 267,3 ms. Đo lại nối tiếp gốc → thử → thử → gốc, cùng sân hạt 82, 135%, không mở xưởng, trung vị 9 lần sau 4 lần làm nóng. Đơn vị ms, mỗi ô ghi hai lượt. Không đổi bộ vẽ sân. Ở 390 chi tiết bản thử chậm khoảng 3–4 ms, không lặp lại mức tăng lớn ở 768. Số đo phần mềm có dao động, chưa suy ra tốc độ trên máy thật.

| Khổ và CPU | Chi tiết gốc | Chi tiết thử | Tiết kiệm gốc | Tiết kiệm thử |
|---|---|---|---|---|
| 390 | 67,6 và 68,5 | 72 và 71,8 | 81,2 và 73,4 | 79,4 và 57,7 |
| 768 | 116,5 và 120,3 | 118,3 và 96,2 | 120,1 và 129,7 | 121,8 và 121,3 |
| 390 chậm 4 lần | 89,5 và 71,9 | 83,9 và 72,7 | 77,8 và 80,8 | 74,3 và 79 |

**Đối chiếu Hội đèn** · Đạt năm tiêu chí trong mô phỏng. Trẻ tự thiết kế, tính và dùng sản phẩm trong một hoạt động khác. So với đèn trong làng, cờ chỉ hiện ở thủy đình. Chưa kiểm tra thiết bị thật, trình đọc màn hình hay quan sát trẻ. Chờ xác minh LT-033 trên main.
