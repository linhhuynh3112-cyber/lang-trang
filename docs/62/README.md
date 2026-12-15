# 62 · Hỏi khách trước khi dẫn đường

Phiếu trước khi sửa · 16/12/2026 · sau 61 · [LT-028](../../AUDIT_BACKLOG.md#lt-028) · gốc `4175edc`. Hiện cả tám lời nhờ cho đủ hai chi tiết. Trẻ chưa thể hỏi khách hay chỉ ra nhiều nhà cùng phù hợp. Thêm lượt tự chọn sau khi dẫn khách, giữ lượt kiểm biển và luật cũ. Không đổi kinh tế, chương trình, sổ học hay cấu trúc lưu chung.

1. Trong 60 giây đầu sau khi dẫn khách, nhìn thấy lối vào, đọc lời mới, đánh dấu trực tiếp tất cả nhà có thể đúng và chọn câu hỏi hoặc xác nhận đã đủ. So trước/sau cùng điểm đến Mực 82, Người ở thung lũng Trái Đất sáng nắng 106%, thêm Mây 83 ở 165%.
2. Đo số đích hợp lệ trước và sau trả lời. Thiếu lối, thiếu mái phải từ hai còn một. Đủ dữ kiện giữ một. Hỏi lại điều đã biết, bỏ sót nhà, chọn sai nhà hoặc đoán đi sớm có phản hồi và tự sửa, không thưởng. Đếm thao tác, thử cả tám ca, đổi bố cục, một câu cố định không vượt mọi lượt.
3. Chơi đến trao vật, thoát và trở lại lúc đang hỏi, giữ dấu và lời đáp, đổi khách áp dụng cách đọc ở ca khác. Không lộ đích trước khi hỏi. Giữ chuyến cũ, ví, kho, lượt, bản nháp 0.8.10 và tránh thưởng lặp.
4. Thử WebGL, 2D, ngoại tuyến, hai thẻ, giảm chuyển động, phím, chuột, chạm ở 390 × 844 và 768 × 1024. So thời gian dựng sân và kiểm tra chỉ mục. Phân biệt mô phỏng và quan sát trẻ.

**Câu hỏi duyệt** · Khi biết mái nhưng chưa biết lối, trẻ có thể chỉ ra cả hai nhà, hỏi đúng điều còn thiếu rồi loại đúng một nhà mà giữ nguyên nhà kia không?

## Kết quả 0.8.11 · codex/hoi-khach-62

Mở Nhiệm vụ, vào chuyến xe đã giao có biển, chọn Dẫn khách. Dẫn Mực trả sách qua ao sen tới mái xanh hoặc Mây mang diều qua cây bàng tới mái xanh. Chọn **Hỏi khách trước khi dẫn đường** ngay tại kết quả. Có thể tiếp tục kiểm biển như cũ.

| Cùng đích trước và sau | 0.8.10 | 0.8.11 |
|---|---|---|
| Mực · hạt 82 · 390 × 844 | ![Trả sách](end61-390-right3.jpg) | ![Có thể hỏi khách](hoi62-390-right3.jpg) |
| Mây · hạt 83 · 768 × 1024 | ![Trao diều](end61-768-right4.jpg) | ![Chọn lượt mới](hoi62-768-right4.jpg) |

1. **Đạt · 60 giây đầu**. Đã thấy nút ở cả hai cảnh. Mây chỉ nói đi qua cây bàng. Đánh dấu hai mái bên bàng làm hai đường hiện cùng lúc. Hỏi lại lối được nhắc vì sao thừa. Hỏi màu nhận ví dụ lá cây. Lượt đầu kể từ bấm hỏi đến trao vật, gồm thử sai và tải lại, mất 9,0 giây ở 390 và 4,7 giây ở 768 trong lượt chạy kịch bản WebGL. Đây là thời gian mô phỏng thao tác, chưa đo tốc độ đọc của trẻ.
2. **Đạt · lựa chọn**. Lượt thường có một đích, chọn lối, mái, đi, tổng 3 thao tác. Lượt mới có ba ca thiếu mái và ba ca thiếu lối. Hai dấu, một câu hỏi, bỏ một dấu, đi, tổng 5 thao tác khi đúng ngay. Hai ca đã đủ chỉ cần đánh dấu, xác nhận, đi. Không tính nút mở lượt. Một câu hỏi cố định chỉ đúng tối đa 3/8 dù đã đánh dấu đúng. Thử bỏ sót nhà, đánh dấu khác lời, hỏi thừa, đi khi còn hai dấu và đến sai cửa, đều có thể sửa. Thử hai vòng đổi vị trí bằng kiểm thử logic.
3. **Đạt · trả lời câu hỏi duyệt**. Có. Mực trả vở chỉ biết mái đỏ. Giữ cả hai nhà đỏ, hỏi lối, đọc lời dặn tránh ao sen rồi chỉ bỏ nhà đỏ bên ao. Đến nhà bên bàng. Đổi sang Mây vá diều ở nhà mái đỏ bên ao, chọn Đã đủ. Đã chơi trực tiếp trên bản 2D ngoại tuyến, thử hai thẻ đi cùng chuyến, chỉ một lần có hiệu lực. Esc, tải lại và mở chuyến giữ cả dấu và câu trả lời. Đối chiếu ví, kho, số lượt và số chuyến trước/sau tám ca, không đổi.
4. **Đạt · môi trường mô phỏng**. Chromium 131 trên Linux, WebGL SwiftShader và tắt WebGL, cả hai khổ trên, chạm mô phỏng, chuột, Enter, 768 giảm chuyển động. Hồ sơ riêng với chuyến 0.8.10 dựng sẵn, chơi qua giao diện ngoại tuyến. Thử lại kiểm biển cũ. Node 22 đạt 370/370, kiểm tra chỉ mục ngoại tuyến, thử tải lại mất mạng và nâng từ 0.8.10 ở cả hai khổ. Chưa thử máy thật, trình đọc màn hình hoặc học sinh.

| Hỏi lại điều đã biết | Nghe câu trả lời | Bỏ nhầm nhà | Sửa và trao diều |
|---|---|---|---|
| ![Lối đã biết](hoi62-390-again.jpg) | ![Cả hai dấu còn nguyên](hoi62-390-answer.jpg) | ![Đến nhầm mái đỏ](hoi62-390-miss.jpg) | ![Đến mái xanh](hoi62-390-arrive.jpg) |

[Biến thể Mực cần hỏi lối thay vì màu mái](hoi62-768-answer.jpg)

## Đánh giá ở tầm chơi

- **Mỹ thuật** · Đường chấm tách nhánh theo hai mái đã chọn, thu về một khi bỏ dấu. Ao sen và cây bàng làm mốc. Hai nhân vật ở sát nhau lúc trao vật, chưa có động tác trao tay riêng.
- **Giao diện** · Dấu chọn có chữ và viền, tên màu đọc được trên mái. Không tràn ngang ở hai màn hỏi và đáp đã đo, nút cao từ 44 px. Lối vào cần hoàn thành một lần dẫn khách.
- **Gameplay** · Đánh dấu hai khả năng rồi tự loại một nhà. Sau khi nghe đáp vẫn có thể thử từng cửa, chưa đo được trẻ có suy luận độc lập.
- **Truyện** · Khách cần trả vở hoặc mang diều cho bạn. Nhầm cửa thì khách dừng, đến đúng mới có lời kết. Không làm thay đổi quan hệ lâu dài.
- **Học** · [Tiếng Việt 4, tập hai bài 3, tr.17](../47-52/52-bao-phu.md), tìm chi tiết mức 1, khớp một phần. Tám lời tự viết trong sign-lesson.js. Nhận ra dữ kiện thiếu, suy màu lá và đọc phủ định là vận dụng thêm, chưa có căn cứ quy đổi thành mức đạt bài học. Không ghi điểm thành thạo.

Đo sân chính hạt 82, nắng 135%, trung vị 9 mẫu sau 4 lần làm nóng, đồng bộ hai lớp, đơn vị ms trước → sau. 390 chi tiết 57,4 → 59,4 và tiết kiệm 86,4 → 90,1. 768 tương ứng 103,6 → 102,1 và 124,8 → 135,9. 390 giảm tốc CPU bốn lần 69,7 → 70,5 và 89,7 → 86,7. Mẫu tiết kiệm 768 chậm hơn, cần đo lại trên máy thật. Phép đo này không đại diện tốc độ khung hình trong hội thoại.
