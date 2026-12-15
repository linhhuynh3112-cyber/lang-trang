# 60 · Đặt biển trên sa bàn 3D

Phiếu ngày 16/12/2026, sau 59, [LT-026](../../AUDIT_BACKLOG.md#lt-026), gốc `5bb4f48`. Trong Hai ngả đường làng, trẻ đọc đúng hai chi tiết nhưng hiện chỉ có thể chọn dòng chữ dưới sơ đồ cố định. Chưa thể thử lại cùng lời nhờ khi cả ngã rẽ và hai mái đổi chỗ.

## Tiêu chí trước khi sửa

1. Trong 60 giây đầu từ khi dẫn khách, chạm cây bàng hay ao sen, chọn trực tiếp mái nhà trên sa bàn và nhìn thấy biển cùng đường đã chọn. Chỉ hai lần chọn rồi Đi thử. Tên mốc và mái đọc được cả khi khó phân biệt màu.
2. Theo chân khách dừng ở ngã rẽ, tới cửa, chỉ trao vật khi đúng cả hai chi tiết. Sai một chặng sửa một lựa chọn, giữ phần đúng. Trở lại thấy đúng điểm dừng. Giảm chuyển động cho kết quả tĩnh.
3. Đổi cảnh sau khi thành công, cùng lời nhờ nhưng đổi bên cả mốc và mái. Thử lại hai vị trí cũ phải thất bại, tìm theo nghĩa phải thành công. So số bố cục cùng đề, thao tác, thời gian và ảnh với bản cũ. Thử Mực hạt 82 và Mây hạt 83, Người, thung lũng Trái Đất, sáng nắng.
4. Hai khổ 390 × 844 và 768 × 1024, chuột, phím, chạm, ngoại tuyến, bản lưu cũ, hai thẻ, dự phòng 2D và không thưởng lặp. So hiệu năng. Giữ tám lời nhờ, luật, kho và tiến độ. Không sửa sân chính hay chương trình.

**Câu hỏi duyệt** · Khi đảo cảnh, trẻ còn phải tìm lại cả hai mốc hay chỉ bấm đúng vị trí đã nhớ?

**Bổ sung khi xem lại khung đi đường** · Cả hai cặp mái trông như nút khi chỉ một cặp chọn được. Lúc Mực đi, vị trí nút đổi cảnh để trống, chưa đọc được lộ trình đang đi. Kiểm tra cặp mái được phép chọn có viền riêng sau khi đặt biển, tên lối và mái hiện khi đi, rồi mới hiện lời nhận sách và nút đổi cảnh. Giữ nguyên luật.

## Đối chiếu 0.8.8 và 0.8.9

Nhiệm vụ → Chuyến xe của Mầm → gắn biển tới lớp → Hai ngả đường làng. Bắt đầu so khi đã giao rau, chia bữa và gắn biển. Tạo hồ sơ thử từ 0.8.8. Mực cần trả sách qua ao sen tới nhà mái xanh. Thử qua ao nhưng chọn đỏ, thoát bằng Esc và tải lại, mở bảng, đổi sang xanh bằng phím rồi đi thử. Thử lại khi đổi cảnh, sau đó đón Mây.

| Mực, 390 × 844, sân 106% trước khi mở | Cùng lời nhờ sau khi mở sa bàn |
|---|---|
| ![Nút dưới sơ đồ](truoc.jpg) | ![Chọn mốc trực tiếp](sau.jpg) |

| Nhầm nhà | Sửa mái và dừng ở ngã rẽ | Trao sách |
|---|---|---|
| ![Đúng lối nhưng sai mái](nham.jpg) | ![Mực dừng bên sen](nga-re.jpg) | ![Trả sách và mượn truyện](tra-sach.jpg) |

| Đổi cảnh rồi dùng hai vị trí cũ | Tìm lại ao sen và mái xanh |
|---|---|
| ![Đến nhầm nhà mái đỏ bên cây bàng](vi-tri-cu.jpg) | ![Đọc mốc để đến đúng nhà](dao.jpg) |

| Mây, 768 × 1024, sân 165%, giảm chuyển động | Cùng lựa chọn qua bàng tới mái đỏ |
|---|---|
| ![Chọn qua bàng và mái đỏ trên sơ đồ](truoc-may.jpg) | ![Biển chỉ đường hiện trên sa bàn, viền hai mái khả dụng](sau-may.jpg) |

- **Trong phút đầu** · Từ khi chọn Dẫn khách, hai lần chọn và một lần Đi thử ở cả hai bản. Khi chọn sai mái, một lần đổi mái rồi một lần thử lại. Trên bản mới, ngay lần chọn đầu đã nhìn thấy biển, dấu đường và cặp mái của lối vừa chọn. Từ mở tới sửa xong, kể cả Esc và tải lại, hạt 82 ở 390 mất 1,97 → 10,27 giây và ở 768 mất 2,82 → 4,40 giây. Hạt 83 lần lượt 1,61 → 8,63 và 2,43 → 3,78 giây. Đây là thời gian kịch bản trình duyệt có chụp ảnh, tải đồng thời và đợi hoàn tất chuyển động mới. Không dùng để suy ra tốc độ đọc của trẻ.
- **Cách chơi** · Đạt. Mỗi lời nhờ từ một bố cục lên hai trong WebGL. Đã so tâm vùng chọn theo khung hình. Dùng lại vị trí cũ trên cảnh đảo làm sai cả hai chặng ở hai hạt và hai khổ. Đổi đúng một chặng vẫn giữ chặng kia, cả khi đổi khách. Bản 2D giữ sơ đồ cũ, có thể tiếp tục theo tên mốc nếu mất WebGL.
- **Mỹ thuật** · Đạt trong bảng nhiệm vụ. Mái ngói có bóng, ao sen và tầng lá có chiều sâu. Khách đi, dừng và trao vật. Đã dời biển tránh người nhận, thu viền tránh che đầu khách. Cảnh thu nhỏ cố định, chưa mô phỏng toàn bộ sân hay thay đổi thời tiết.
- **Giao diện** · Đạt. Ở hai khổ, vùng chọn mái lần lượt khoảng 76 × 50 và 122 × 79 px CSS. Mốc có chữ, dấu chọn, đường và tiêu điểm. Không tràn ngang khi mở. Sửa tình trạng báo đã nhận sách lúc đang đi. Giảm chuyển động hiển thị đích ngay.
- **Truyện** · Đạt. Mực trả sách, được mượn truyện, Mây tìm bạn thả diều. Lạc thì chưa trao. Hệ quả chỉ trong chuyến đi.
- **Học tập** · Đạt về cơ chế. Tám lời nhờ tự soạn trong [sign-lesson.js](../../dist/sign-lesson.js), liên hệ một phần với [Tiếng Việt 4 tập hai bài 3 trang 17](../47-52/52-bao-phu.md), tìm chi tiết, vi-reading mức 1. Mây dùng gợi ý màu lá thay cho từ xanh. Chưa chứng minh tương đương độ khó sách hay hiệu quả với trẻ.

**Trả lời câu hỏi duyệt** · Bấm lại đúng hai điểm cũ không thành công. Đọc mốc và màu để tìm lại đúng nhà có tác dụng. Vẫn có thể học mẹo đổi cả hai bên sau vài lượt. Nên thử tình huống cần tự chỉ ra chi tiết nào khiến lộ trình sai.

## Kiểm tra kỹ thuật

Chromium 131 Linux, SwiftShader, tắt tiếng, hồ sơ thử riêng. Đã thử chuột, chạm mô phỏng, Enter, Esc và tải lại ngoại tuyến ở cả hai khổ. Dùng Tab và Enter chọn lối, mái và đi cho 8 lời nhờ × 2 bố cục × 2 khổ khi giảm chuyển động. Mất WebGL sau chọn lối vẫn chọn tiếp mái trong 2D. Thoát và tải lại giữ bố cục qua cờ mirror tùy chọn. Bản lưu 0.8.8 không cần chuyển đổi. Thử hai thẻ ở 2D, nút thẻ sau đã bị thay khi thẻ trước ghi, chưa thử hai lần ghi đồng thời tuyệt đối. Ví, kho, số lượt và sổ giao giữ nguyên. Chỉ một dấu biển.

Node 22.16 đạt 365/365 trước và 367/367 sau. Đạt kiểm tra chỉ mục ngoại tuyến, offline-smoke và nâng phiên bản mô phỏng 0.8.8 → 0.8.9. Một lượt 2D lúc đang sửa mã vượt thời hạn 12 giây chờ sẵn sàng. Chạy lại cùng giới hạn trên mã cuối đạt cả hai khổ.

Trung vị mili giây ở sân 135%, [world-benchmark](../../tools/world-benchmark.mjs) đọc điểm ảnh đồng bộ, bỏ 4 lần đầu, lấy 9 mẫu mỗi ô. Đo lại tuần tự vì chạy đồng thời với thử giao diện gây dao động lớn.

| Khổ và CPU | Chi tiết trước → sau | Nhẹ trước → sau |
|---|---|---|
| 390 × 844 | 59,2 → 59,5 | 74,0 → 72,2 |
| 768 × 1024 | 102,3 → 97,2 | 126,9 → 134,6 |
| 390 × 844, chậm 4 lần | 89,9 → 76,3 | 92,2 → 91,7 |

Không đổi mã vẽ sân. Benchmark không mở sa bàn. Chênh lệch hai chiều có thể do tải máy và dựng hình phần mềm. Không suy ra FPS trong nhiệm vụ. Sa bàn dùng lại ngữ cảnh khi sửa biển và dừng vẽ sau hoạt ảnh. Chưa thử phần cứng thật, iOS, trình đọc màn hình hoặc quan sát trẻ.
