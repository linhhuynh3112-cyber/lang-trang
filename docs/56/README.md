# 56 · Soạn túi theo lời khách

**Phiếu trước khi sửa · 15/12/2026** · Sau [53–55](../../PROGRESS.md#sau-55), chỉ sửa việc chuẩn bị túi ở sân chung. [LT-009](../../AUDIT_BACKLOG.md#lt-009) và [LT-010](../../AUDIT_BACKLOG.md#lt-010). Không đổi yêu cầu tiếng Anh, dữ liệu lưu, kinh tế hay bản đồ.

Trên main `1e39853` (0.8.4), đặt nhỏ – lớn – nhỏ cho “three small cups”, hoặc lớn – nhỏ cho “two small cups”. Thử xem báo đã lấy cốc lớn ra dù nó vẫn trong túi. Trẻ phải bỏ hai cốc rồi thêm hai cốc. Không có vật để đếm khi xin giúp. Đếm từ lúc nhận phản hồi đến khi túi đúng, không tính lần gửi lại.

Trong 60 giây đầu ở quầy, trẻ đọc hoặc nghe lời khách, nhìn hai cỡ cốc và tự xếp. Khi yêu cầu, khách cho xem mẫu để đếm. Trẻ có thể đổi hoặc bỏ riêng từng chiếc trước khi giao. **Câu hỏi duyệt** · Đổi thứ tự nút và số cốc, trẻ có còn cách tự so, tự sửa mà không dỡ phần đúng?

1. Đối chiếu cùng bản lưu Người 82, thung lũng, sáng nắng, Vừng đã nhận rau và có bàn. So hai lượt trên 390 × 844 và 768 × 1024. Thử chuột, phím, cảm ứng, giảm chuyển động, tắt tiếng, đọc nhãn và kiểm tra tiêu điểm.
2. Mỗi cốc có cỡ và vị trí. Cốc lớn ở đầu, giữa hoặc cuối đổi trong một thao tác. Lấy riêng một cốc thừa, không làm xáo trộn phần còn lại. Lời khách phải khớp túi khi sai cỡ, thừa, thiếu và khi đủ.
3. Trước khi xin giúp chỉ có lời đặt, không tự điền. Khi xin có đúng hai hoặc ba mẫu đếm được, kèm chữ tương đương. Đổi vị trí hai cỡ giữa hai đơn. Lặp vị trí cũ không được tính đúng.
4. Thoát bằng nút đóng, mở lại ngoại tuyến, sửa rồi giao. Thử bản cũ, hai thẻ, thao tác cũ, chơi lại. Giữ ví, kho, sổ giao, ghi hoàn thành một lần. Kiểm thử Node 22, chỉ mục và cập nhật ngoại tuyến, CI trên đầu PR.

## Kết quả chơi trên codex/tui-56 · 0.8.5

Từ Nhiệm vụ → Chuyến xe của Mầm → Chuẩn bị túi cho khách. Hai hồ sơ riêng bắt đầu ở sân sau giao rau, vòng 1 và 0 trong bản lưu. Chromium Linux, Canvas dự phòng, 1 pixel thiết bị cho mỗi pixel CSS, tắt tiếng, ngoại tuyến. Cùng góc mặc định của từng khổ, 106% ở điện thoại và 165% ở máy tính bảng. Giảm chuyển động ở khổ lớn. Không thay đổi cảnh 3D.

| Cùng bước | Trước | Sau |
|---|---|---|
| 390 × 844 · Thử xem khi cốc giữa sai | [Lời kể và túi mâu thuẫn](base-390-wrong.jpg) | [Cốc 2 được chỉ rõ](feat-390-wrong.jpg) → [sửa tại chỗ](feat-390-fix.jpg) → [khách nhận](feat-390-win.jpg) |
| 768 × 1024 · Nhờ một tay, túi trống | [Hình xe](base-768-hint.jpg) | [Hai cốc mẫu](feat-768-hint.jpg) · [đổi đơn sang ba cốc](feat-390-hint.jpg) |

**Trong phút đầu** thấy câu khách hỏi, hai cỡ cốc hoa sen và số cốc đã xếp. Thêm sai, bấm Thử xem, nhìn số thứ tự và dấu ! ngay trên cốc. Sau khi thoát bằng Escape và tải lại, dùng Tab đến cốc đó rồi Enter. Những cốc bên cạnh giữ nguyên. Trẻ vẫn quyết định khi nào giao.

| Tiêu chí | Kết quả và bằng chứng |
|---|---|
| 1 · UI và điều khiển | Đạt trong mô phỏng. Chạm 390, chuột 768, phím cả hai. Nút tối thiểu đo được 73 × 44 px ở cảnh sai. Không tràn ngang. Tiêu điểm theo cốc sau khi đổi và về cốc cạnh đó khi lấy ra. |
| 2 · Tự sửa | Đạt. 4 → 1 thao tác thay cốc giữa trong đơn ba và cốc đầu trong đơn hai. Không tính di chuyển tiêu điểm hay gửi. Thử thêm cốc lớn cuối, đổi cỡ, nhận lời nhắc thừa, lấy riêng cốc 2. Thử thiếu ở đơn hai. |
| 3 · Vận dụng | Đạt về cơ chế. Mẫu chỉ hiện khi xin và còn khi thêm cốc. Bấm nút đầu tiên cho cốc nhỏ ở đơn hai nhưng cốc lớn ở đơn ba. Khách từ chối cỡ sai. Không tự sửa hộ. |
| 4 · Dữ liệu | Đạt. Bản lưu tạo bằng 0.8.4. Chơi lại, hai thẻ, tải lại. Sau khi giao ở thẻ đầu, nút cũ ở thẻ kia đã rời trang. Một dấu order, ví 28/20/8, kho 1/0/0, số lần luyện không đổi. [Kiểm thử](../../checks/cups.test.js) còn gửi lại lệnh cũ và đọc lời nhắc cũ. Không mô phỏng hai giao dịch cùng một thời điểm tuyệt đối. |

- **Mỹ thuật** · Hai hình cốc cùng họa tiết, khác chiều cao và đường viền. Quầy là giao diện 2D, chưa có động tác nhận hàng trong sân 3D.
- **UI** · Đọc được lời và đếm bằng hình khi tắt tiếng. Chưa nghe giọng tổng hợp hoặc thử trình đọc màn hình.
- **Cách chơi** · Người chơi quyết định thay cỡ hay lấy ra, có thể đổi ngược trước khi giao. Đóng bảng giữ túi, cất cốc về sân thì dọn túi.
- **Truyện** · Khách chỉ cốc cần sửa rồi cảm ơn khi giao đúng. Không đổi lời hẹn hay mở nhánh truyện.
- **Học** · Tiếng Anh lớp 4, mức nhận biết số lượng và cỡ trong lời đề nghị. Thư viện có small ở [so sánh hơn mức 1](../../dist/questions.js), khác kỹ năng của đơn này. Chưa gán được bài SGK, mức Movers hay Flyers. Vẫn có thể thử dần. Chưa có quan sát học sinh.

Node 22.16.0, npm test từ 349/349 lên 353/353. Đạt kiểm tra chỉ mục, tools/offline-smoke.mjs và thay bản 0.8.4 bằng 0.8.5 với hai thẻ ở cả hai khổ. Không đo pin, hiệu năng máy thật hay thời gian suy nghĩ của trẻ.
