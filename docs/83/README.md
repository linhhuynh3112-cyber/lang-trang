# Mục 83 · Đêm múa lân · 0.29.0

## Phiếu trước khi sửa · 20/12/2026

Sau [#157](https://github.com/linhhuynh3112-cyber/lang-trang/pull/157), main 5347570, nhánh codex/lan-83. [LT-050](../../AUDIT_BACKLOG.md#lt-050) là đề xuất tiếp sau Xe hàng. Trẻ mang trà và bánh về nhưng chưa góp được tiết mục. Trong phút đầu từ sân, mở Chợ nổi → Hải đồ, thấy lối vào có số đèn, chọn phố, thấy lân và trống, xếp ba động tác rồi nghe và xem thử. Từ quà giao hàng cũng có thể vào ngay đúng phố.

1. Bốn phố mời diễn, mỗi phố bốn bài. Gật 2, Nhảy 3, Lắc 4 nhịp. Đạt khi mỗi bài có ít nhất hai cách xếp đúng số nhịp và đúng lời mời. Đo số lần chọn, thử thiếu, thừa và đúng tổng nhưng sai động tác. Sửa một ô không mất hai ô kia.
2. Tính số nhịp khi đội lân lặp a lần và đánh kết một lần. Đổi a để thử chuyển cách làm. Dùng Toán 4 Kết nối tập một Bài 4 tr.14–16, thay chữ bằng số, nhân trước cộng sau. Tách dữ liệu bài. Xem lân múa theo đúng lựa chọn, đếm nhịp kết, đổi bài và về phố. Mỗi phố chỉ thắp một đèn trên trình duyệt, không đổi kho, tệp làng hay luật học.
3. So cùng sân 106%, Hải đồ và Ngõ Trà trước và sau. Thử tải lại, hai thẻ, ngoại tuyến, chuột, chạm, phím, hai khổ dọc và hai khổ ngang. Đối chiếu [Hội đèn trăng](../63/README.md). Trẻ có phải tính lại khi thay số lần diễn và có thấy điệu mình chọn không?

## Chơi lại ngày 20/12 · Chromium 131, Linux, ngoại tuyến

**Trong phút đầu** · Sân cũ giữ nguyên. Chợ nổi → Hải đồ → Đêm múa lân → chọn phố, bốn lần chọn để bắt đầu xếp. Trước đây năm lần chọn mới vào giao hàng và kể cả giao xong vẫn chưa thể diễn. Nay chỉ một chạm từ quà vào đúng phố. Đây là số thao tác theo đường đã biết, chưa đo thời gian trẻ tự tìm.

![Sân 106% và Hải đồ, trái trước và phải sau](san.jpg)

**Ngõ Trà, 390 × 844** · Hạt 158, hai gạo. Lặp lại sai dãy, sai bước, giao 48, 49, 50 rồi sửa 56 và 59 sau tải lại như [nhật ký](../../AUDIT_BACKLOG.md#tra-028). Từ quà mở lân xanh. Nhảy, Gật, Lắc đủ 9 nhưng sai lời mời. Chọn ô 2 và đổi sang Nhảy thì thừa 1. Chọn ô 1 và Gật, giữ nguyên Lắc. Mỗi lần sửa hai thao tác, trước đó chưa có cách biên điệu. Nhập 22, biết đã lặp cả kết. Gỡ 2 cuối, Escape, mở từ quà vẫn giữ hàng chục. Thêm 0, Enter. Diễn 9 × 2 + 2. Xem lại, dừng, ghé Bến Đò. Đổi sang 8 × 4 + 2 = 34, hai đèn, ví vẫn 28/20/8.

![Quà trước và sau, lời mời và ba tình huống sai](tra.jpg)
![Quay lại, lắc ở lượt hai và thắp đèn Bến Đò](den.jpg)

**Phố Cốm, 768 × 1024** · Gật, Nhảy, Gật thiếu một. Bấm Nhảy thay ô 3 đang chọn trong một lần. Nhập 16, nhận nhắc còn 3 tiếng. Gỡ 6, tải lại, vào từ Hải đồ, thêm 9. Lượt hai bắt đầu từ nhịp 9, ba tiếng cuối riêng. Xem lại rồi đổi bài, được 29 và 33. Bài thứ tư cùng điệu đầu, 19 bị từ chối, sửa thành 8 × 3 + 4 = 28. Trở về Hải đồ vẫn một đèn, ví 28/20/8.

![Thiếu nhịp, quên phần kết, tải lại, bài đầu và đổi lượt](sua.jpg)
![Gật, nhảy, lặp từ đầu rồi đánh kết](mua.jpg)
![Điện thoại ngang và máy tính](ngang.jpg)

## Đánh giá

- **Mỹ thuật** · Sân trăng có mái ngói, đầu lân, thân, trống và dãy đèn. Gật cúi đầu, Nhảy rời bóng, Lắc nghiêng đầu. Mỗi phố có màu lân riêng. Cùng dùng một phông sân 2D, chưa có đoàn người diễn trong làng 3D.
- **Giao diện** · Dọc đặt bàn điều khiển dưới sân, ngang đặt bên cạnh. Ô có số, động tác có tên và số nhịp. Khi giảm chuyển động, vẫn theo dõi được nhịp và lượt bằng chữ và ô sáng. Hai nút về danh sách từng trùng nhau, đã thay nút cuối bằng đường đi thẳng tới phố kế.
- **Cách chơi** · Tự phối điệu, xem thử, đổi một ô, tính số nhịp rồi xem lân múa theo thứ tự đã chọn. Mỗi bài có ít nhất hai điệu hợp lệ. Có thể dò động tác nhờ tổng hiện sẵn. Đổi số lượt và phần kết buộc tính lại nếu muốn giải ngay.
- **Câu chuyện** · Lời mời gắn với quà của bốn phố. Đánh đủ trống thì thắp đèn, có thể tới phố bên. Nhân vật mới chỉ giao việc bằng lời ngắn.
- **Học tập** · Bài tự soạn mức vận dụng cơ bản, Toán 4 Kết nối tập một Bài 4, tr.14–16, đối chiếu dạng 35 + 5 × a tr.15. Trẻ thay a rồi phân biệt phần lặp với phần chỉ cộng một lần. Chưa có bằng chứng trẻ giải thích được hoặc ghi nhớ lâu dài.

## Tự duyệt theo chuẩn Hội đèn trăng

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | Đạt | [Sân](san.jpg), [lân diễn](mua.jpg), đèn sáng | Xem trên máy thật |
| 2. Giao diện và thao tác trên máy tính và di động | Đạt | [Hai lối vào](tra.jpg), [ngang](ngang.jpg), dọc, xoay lúc nhập | Kiểm tra trình đọc màn hình |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | Đạt | 16 bài, kiểm tra 27 điệu mỗi bài, xem thử và đổi lượt | Quan sát trẻ tự tìm điệu khác |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | Đạt | Từ lời mời đến biểu thức và [đèn](den.jpg) | Hỏi trẻ vì sao chỉ cộng kết một lần |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | Đạt | 437/437, hai thẻ, làng thiếu history, so chuỗi lưu | Thử lại trên main |
| Tiêu chí riêng của mục | Đạt | Sai ô dù đúng tổng, thiếu, thừa, đúng điệu khác số lượt | Theo dõi LT-050 |
| Đúng phạm vi, tài liệu và giới hạn | Đạt | Tách dữ liệu lớp 4, giữ chương trình, ví và tệp làng | Đèn và bài dở chỉ có trên trình duyệt |
| Khác biệt ở tầm chơi, kể cả 106% | Đạt | [So hai bản](san.jpg), thêm lối ở Hải đồ, không đổi sân 3D | Thử trẻ tìm lối |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | Đạt | Chạm mô phỏng, chuột, phím số, Backspace, Enter, Escape | Thử phần cứng |
| Bản lưu, thưởng và ngoại tuyến | Đạt | [Tải lại](sua.jpg), không lặp đèn hay tăng ví | LT-016 còn chờ iOS |
| Hiệu năng, thiết bị, kiểm thử và CI | Đạt | Mô phỏng bên dưới, CI xét riêng tại SHA cuối PR | Chưa đo nhiệt, pin, màn hình thật |

So [0.9.0](../63/README.md), đợt này có sân hội và nhân vật mới, hai lối vào, bốn phố, tự phối rồi diễn nhiều phương án và bộ đèn riêng. Đạt năm tiêu chí trong mô phỏng. Phạm vi môn học hẹp hơn Hội đèn trăng. Không kết luận đạt AAA.

## Cách kiểm tra

Node 22.16.0, node checks/offline.mjs --check, npm test (435 trước, 437 sau), git diff --check và git diff --cached --check. Phục vụ dist qua HTTP, đặt CHROMIUM, chạy node tools/lion-smoke.mjs, courier-smoke.mjs và chart-smoke.mjs trong tools. Kiểm tra 390 × 844, 768 × 1024, 844 × 390 và 1280 × 800. Lân dùng 2D, tắt âm trong kiểm thử tự động, giảm chuyển động ở 768, kiểm tra nút tối thiểu 44, tiêu điểm, tràn, xoay, hai thẻ ở 390 và dữ liệu làng không đổi. Thử cập nhật bằng node tools/offline-smoke.mjs.

### Sân 3D

Chromium 131 SwiftShader, Trái Đất, thung lũng, Người, hạt 82, sáng nắng, nhịp vẽ 1200. So ở 52%, 106%, 144%, 270% không thấy mất vật thể hoặc đổi bố cục. Đo theo world-benchmark ở 135% có đọc điểm ảnh, bỏ bốn mẫu đầu, lấy trung vị chín mẫu rồi trung vị ba lượt xen kẽ. Đơn vị ms trước → sau.

| Khổ | Chi tiết | Tiết kiệm |
|---|---|---|
| 390 × 844 | 94,0 → 75,0 | 72,8 → 63,4 |
| 768 × 1024 | 162,8 → 127,2 | 156,2 → 140,1 |
| 390 × 844 CPU chậm bốn lần | 90,6 → 101,8 | 89,5 → 85,4 |

Lượt đầu trùng thời điểm kiểm thử trình duyệt khác. Riêng ô chi tiết chậm bốn lần dao động 83,8–125,8 và 81,0–109,0. Phép đo chỉ dựng sân cũ, không mở hội. Không suy ra tăng tốc hay tốc độ múa. iPhone và Android tầm trung **Chưa thử**. Dùng [quy trình 10 phút](../../QUALITY_STANDARDS.md), thử thêm chuyển phố khi diễn, nghe tiếng trống trên loa và đọc bằng trình đọc màn hình. Chưa quan sát học sinh.
