# Làng Trạng · Nhật ký chơi thử và ưu tiên nâng cấp

[Quy trình bàn giao](HANDOFF.md) · [Tiến độ](PROGRESS.md) · [Lộ trình](ROADMAP.md#ke-hoach-39-46)

## Việc còn mở

Ngày 14/12/2026, chưa phát hiện P0 trong tuyến đã chơi. Ưu tiên ở đây dùng để chọn ca kiểm tra trong từng phiếu. Mục kế tiếp vẫn theo lộ trình đã duyệt.

| Mức | Mã | Điều người chơi gặp | Trạng thái | Phiếu liên quan |
|---|---|---|---|---|
| P1 | [LT-001](#lt-001) | Hẹn với Mầm hoặc Vừng nhưng nút mục tiêu đưa về bến xe | Đã tái hiện | [45](docs/39-46/45.md) |
| P1 | [LT-002](#lt-002) | Mất tiêu điểm bàn phím sau khi đặt giỏ | Đã tái hiện | [44](docs/39-46/44.md) |
| P2 | [LT-003](#lt-003) | Kéo nhanh bằng cảm ứng không đặt được giỏ | Cần thử máy thật | [44](docs/39-46/44.md) |
| P2 | [LT-004](#lt-004) | Nhớ vị trí là đủ để cân bộ giỏ mới | Đã có trong kế hoạch | [46](docs/39-46/46.md) |
| P3 | [LT-005](#lt-005) | Mô tả hình báo xe đang đi ngay khi còn xếp hàng | Đã xác minh nhãn | [44](docs/39-46/44.md) |

P0 là sai kiến thức nghiêm trọng, mất dữ liệu, sai thưởng nghiêm trọng hoặc kẹt luồng chính. P1 gây trở ngại lớn cho mục tiêu hoặc phương thức điều khiển. P2 làm giảm trải nghiệm nhưng còn cách thay thế. P3 là điểm cần làm rõ với tác động hiện biết nhỏ. Giữ nguyên mã qua các phiên, xếp theo mức rồi theo ảnh hưởng. Khi sửa, ghi PR và chuyển sang chờ kiểm tra. Chỉ đưa vào lịch sử đã xử lý khi có SHA trên main và kết quả thử lại.

## Bằng chứng và cách nghiệm thu

LT-001 đến LT-005 phát hiện ngày 14/12/2026 trên `ce63acf` theo [nhật ký đầu](#lan-dau). LT-003 đến LT-005 kiểm tra gần nhất ở lượt đầu. LT-001 và LT-002 tái hiện trên `d714d11` và bản thử #49 ngày 14/12/2026. Xem thêm [LT-006 đã giải quyết](#lt-006). LT-004 là đề xuất sư phạm. Các mục khác là lỗi hoặc nghi vấn cần kiểm tra. Mỗi mục phụ thuộc vào phiếu liên kết trong bảng và các mục trước phiếu đó. Ảnh chụp từ main, đọc từ trái sang phải.

### LT-001

**768 × 1024 và 390 × 844.** Giao rau, chọn Súp nắng đầu mùa, hẹn sửa giỏ với Mầm. Chọn “Xếp lại xe với giỏ mới”, đóng bảng, tải lại ngoại tuyến và nhấn “Mầm đợi bên chiếc giỏ”.

- Lời hẹn vẫn lưu nhưng bảng mở ở bộ 4, 6, 10 kg. Nút “Đan quai vào đáy giỏ” chỉ xuất hiện lại khi về sân chung. Người chơi phải đi thêm một chuyến để làm việc được nhắc.
- Đối chiếu mục tiêu trong [app.js](dist/app.js) với các bước trong [cart-view.js](dist/cart-view.js). Cho phép trở về lời hẹn mà vẫn giữ cách xếp dở, hoặc chỉ dẫn rõ bước cần hoàn thành trước.
- Kiểm tra cả hẹn làm bàn với Vừng, trước và sau tải lại. Nút phải dẫn đúng việc được ghi, kỷ vật chỉ nhận một lần và kiện rau không tăng.

![Nút đan quai ở sân chung, lời nhắc trên bản đồ và màn xếp xe sau khi nhấn lời nhắc](docs/audit/2026-12-14/loi-hen.jpg)

### LT-002

**Cả hai kích thước.** Đưa tiêu điểm tới giỏ 1 kg, nhấn Enter, đưa tiêu điểm tới “Trái · 0 kg”, nhấn Enter. Giỏ sang trái nhưng `document.activeElement.tagName` đổi từ `BUTTON` sang `BODY` ở cả hai lượt. Người chơi mất dấu vị trí điều khiển mỗi lần đặt.

- Kiểm tra cách [app.js](dist/app.js) dựng lại hộp thoại khi số phiên bản thay đổi. Khôi phục tiêu điểm theo vị trí điều khiển ổn định.
- Dùng Tab, Shift+Tab và Enter xếp đủ ba giỏ, sửa một giỏ và thử cho xe lăn. Sau mỗi lần đặt phải thấy viền tiêu điểm ở nút hợp lệ trong bảng. Escape vẫn đóng được bảng.

### LT-003

**390 × 844.** Từ giữa giỏ 1 kg, kéo ngay tới giữa nút Trái bằng 10 bước cảm ứng cách nhau khoảng 40 ms rồi thả. Cả ba giỏ vẫn dưới đất, `slots=[0,0,0]`. Chọn giỏ rồi chọn bên xe hoạt động được. Hướng dẫn hiện mời kéo thả nhưng không nói cần giữ lâu hay dùng chuột.

- Thử kéo ngay và nhấn giữ trên Safari iOS và Chrome Android. Đối chiếu xử lý kéo trong [app.js](dist/app.js). Nếu cần, hỗ trợ cử chỉ trực tiếp và hướng dẫn phù hợp thiết bị.
- Thả đúng đích phải chuyển một giỏ đúng một lần. Hủy, cuộn hoặc thả ngoài phải giữ nguyên. Kiểm tra lại thao tác hai chạm và kéo chuột.

![Sau kéo nhanh, sau đặt bằng bàn phím, xe lệch 1 và 5 kg, xe cân 3 và 3 kg](docs/audit/2026-12-14/xep-xe.jpg)

### LT-004

**Cả hai kích thước.** Đặt hai giỏ đầu bên trái, giỏ cuối bên phải. Lượt đầu 1 + 2 = 3, lượt chơi lại 4 + 6 = 10. Cả hai đều qua với cùng chuỗi vị trí. Hàm `weights` trong [cart-journey.js](dist/cart-journey.js) luôn trả về hai số rồi đến tổng. Kết quả đúng chưa đủ để kết luận trẻ biết so sánh khối lượng.

- Sau Mục 45, dùng phiếu 46 để đổi thứ tự và lưu dự đoán trước khi thử. Giữ tương thích với vị trí giỏ đã lưu giữa lượt.
- Thử nhiều bộ có giỏ lớn ở từng vị trí. Lặp nguyên chuỗi thao tác không được luôn đúng. Cả hai cách xếp đối xứng vẫn hợp lệ, có phân biệt tự làm và dùng gợi ý.

### LT-005

**Màn xếp xe ở cả hai kích thước, kiểm tra bổ sung bằng mã nguồn.** So cảnh 1 kg đối diện 5 kg với cảnh 3 kg mỗi bên. [cart-art.js](dist/cart-art.js) đặt cùng nhãn “Xe chở rau trên đường, ở cột 0 trên 3” cho hình ở cả hai trạng thái. Các nút vẫn ghi tổng từng bên nên còn cách đọc số.

- Tách mô tả bến xe, đường đi và sân chung. Tại bến, nêu bên nặng hoặc xe đã cân, phân biệt còn giỏ dưới đất.
- Kiểm tra tên truy cập của `.cart-scene` ở ba bước rồi nghe lại bằng trình đọc màn hình. Không đọc cột đường khi xe chưa xuất phát.

## Đã giải quyết

### LT-006

**Phát hiện ngày 14/12/2026 trên d714d11.** Tạo làng mẫu 82, chưa nhận chuyến, trời nắng ở 106%, Chromium WebGL 390 × 844. Lọc nhân vật hiện trên màn hình theo `p.id === 0 || p.cartIcon`. Có hai đối tượng, người làm vườn và người mang dấu chuyến xe. Khó biết nên chọn ai, dù nút mục tiêu vẫn hoạt động.

- Dùng lại đúng cư dân Mầm cho cảnh rơi cà rốt. Kiểm tra một đối tượng duy nhất ở sáu tư thế, bốn hướng, khi tải lại và khi hẹn sửa giỏ. Không để Mầm thay Vừng ở lời hẹn làm bàn.
- **Xác minh ngày 14/12/2026** · [Mục 42, PR #49](https://github.com/linhhuynh3112-cyber/lang-trang/pull/49) đã hợp nhất. Trên [main dea861f](https://github.com/linhhuynh3112-cyber/lang-trang/commit/dea861fc83bc98f7397f164065fd11f8960269ac), cùng hồ sơ và môi trường, `tools/mam-smoke.mjs` xác nhận chỉ một đối tượng trong [sáu tư thế](docs/39-46/mam/dien.jpg) và [bốn hướng](docs/39-46/mam/xoay.jpg). `tools/mam-visit.mjs` kiểm tra hai thẻ, tải lại và chạm Mầm. Bản lưu giữ nguyên. Kiểm thử hàm phân biệt hai lời hẹn. Mở lại cùng mã nếu xuất hiện hai Mầm.

<a id="lan-dau"></a>
## Nhật ký ngày 14/12/2026

- **Bản chạy** · [main ce63acf](https://github.com/linhhuynh3112-cyber/lang-trang/commit/ce63acf507346a6f679cf9440a45e599b648fa5d), sau #45. Đã đối chiếu riêng hành trình trên [#46 tại ae09828](https://github.com/linhhuynh3112-cyber/lang-trang/pull/46/commits/ae098287aa5946c6eb81140c906869adb5a2a344). PR này đã đóng, chưa hợp nhất. Không dùng bản đó để xác nhận Mục 42.
- **Thiết lập** · Node 22, máy chủ tĩnh theo HANDOFF, Chromium 158 trên Linux qua Playwright, WebGL phần mềm, 390 × 844 cảm ứng và 768 × 1024 chuột với giảm chuyển động. Dùng hồ sơ mới riêng `newGame('earth','valley','human','female',82)`, chờ sẵn sàng, ngắt mạng rồi tải lại. Thao tác qua giao diện và đọc bản lưu để kiểm chứng.
- **Đã chơi** · Thử xe trống, xếp lệch, xin Mầm gợi ý, đóng và tải lại, sửa cân rồi đi men bờ suối một chặng và chuyển qua cầu. Đặt tên món, hẹn sửa giỏ, chơi lại, đi cùng Mầm và đan quai. Sau hai lượt, sổ vẫn ghi một kiện rau, ví vàng, năng lượng và ngoại giao lần lượt là 28, 20 và 8.
- **Kiểm tra thêm** · Ở 390 × 844, mở van một lần, thử sai rồi sửa đủ 2 và 3 gáo. Bản lưu ghi hoàn thành tưới nước. Một số lần thao tác nhanh chưa ghi nhận nút chơi lại hoặc xác nhận tưới. Khi cuộn nút vào giữa và chờ giữa các bước thì hoàn thành được. Cần tách độ trễ mô phỏng khỏi lỗi nhập liệu trước khi lập mã mới.
- **Kiểm thử** · `npm test` đạt 275/275 và `node checks/offline.mjs --check` đạt. Chưa thử máy thật, âm thanh, trình đọc màn hình, học sinh, bản lưu cũ hoặc toàn bộ hành tinh. Đây là một tuyến chơi, chưa đủ để kết luận về cả game.
- **Lần tới** · Kiểm tra trạng thái Mục 42 và khả năng tìm thấy Mầm ở góc mặc định. Thử lại LT-002 bằng bàn phím từ lúc mở bảng, rồi đổi sang tuyến Vừng và nhiệm vụ chỉ đường. Ghi SHA, môi trường, kết quả, giới hạn và bước tiếp theo cho từng lần thử.

### 09 giờ 31 · 14/12/2026 · Giờ Việt Nam

- Sau [#47](https://github.com/linhhuynh3112-cyber/lang-trang/pull/47), main `d714d11` đạt 275/275. Chromium 158, Linux, WebGL phần mềm, 768 × 1024 giảm chuyển động, chuột và phím, hồ sơ 82 ngoại tuyến. LT-002 còn xảy ra khi chọn giỏ 1 kg, Tab ba lần và Enter đặt trái. Tiêu điểm về BODY.
- Thử lệch, tải lại, sửa cân và giao rau. LT-001 tái hiện với Vừng sau khi hẹn làm bàn và xếp lại xe. Mục tiêu ghi “Vừng đợi bên bàn ăn” nhưng mở bước xếp 4, 6, 10 kg. Hoàn thành chuyến thứ hai, lắp bàn, thử đường bờ ao rồi thay bằng cây bàng. Giao thư thành công, một kiện rau, ví 28/20/8. Phản hồi sai chỉ rõ mốc cần thay, chưa quan sát trẻ.
- Thêm LT-006. Kiểm tra tiếp nhận diện và thao tác chạm khi xoay, rồi chuyển sang tuyến chêm kệ. Không mở rộng Mục 42 sang lỗi xếp xe. Chưa thử máy thật.

### 09 giờ 43 · 14/12/2026 · Giờ Việt Nam

- Trên main `dea861f`, Chromium 158 mô phỏng 390 × 844, cảm ứng, WebGL, hồ sơ 82 riêng, âm thanh tắt. Đã thử xe trống, lệch, xin gợi ý, tải lại ngoại tuyến, sửa cân và giao rau. Ở kệ của Mực, miếng 1 cm khiến kệ vẫn nghiêng. Thay bằng 3 cm theo thước, kệ đứng thẳng và bản lưu ghi `done=["shelf"]`. Một kiện rau, ví 28/20/8.
- Đã xác minh LT-006 trên main. Không phát hiện lỗi mới ở tuyến này. Chưa thử máy thật hoặc với trẻ. Phiên sau ưu tiên camera và điều khiển ở Mục 43, đổi tuyến sang biển chỉ đường.
