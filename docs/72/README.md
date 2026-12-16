# Mục 72 · Ruộng cò bay · 0.18.0

## Phiếu trước khi sửa · 17/12/2026

Sau #127, chỉ làm LT-037. Trên 1bd6888, cò con gặp lại mẹ ở Vạt lúa. Trẻ đã tính riêng chu vi và diện tích từ số đo cho trước trong phần luyện. Chưa có chỗ dời bờ tre, thử hai hình có cùng chu vi rồi giữ diện tích khi bớt tre.

1. Trong 60 giây đầu, mở Chợ nổi từ màn đầu hoặc sân, theo cò về ruộng. Nhìn thấy các ô 1 m² và bờ tre. Dồn tre từ hai cạnh sang hai cạnh còn lại để tăng sức chứa. Đếm thao tác sửa một lần dời nhầm, so trực tiếp hình cũ với hình mới.
2. Khi nước lên, chỉ còn số mạ ban đầu. Tự đặt hai cạnh trên nền đất mới, vừa đủ số ô cũ và dùng ít tre hơn. Tính số mét tre dư để giúp xóm. Trả lời sai giữ hình, giải thích bằng phép tính. Chơi tiếp với kích thước khác, không thể chép lại đáp án. Bốn xóm có bốn nhu cầu và cảnh kết, lưu một dấu mỗi xóm.
3. [Thư viện lớp 4](../47-52/52-bao-phu.md) · Toán Kết nối tri thức với cuộc sống tập một bài 4 tr.16 và bài 36 tr.126. Chu vi và diện tích hình chữ nhật. Đổi hình dưới ràng buộc là vận dụng tự soạn. Tách dữ kiện lớp 4. Giữ kho, tệp làng, chương trình và kiến trúc.
4. So cùng làng 106% và 165%, Chợ nổi, ảnh chuyển động và cảnh kết. Thử bản cũ, lùi sau tải lại, hai thẻ, lặp, giảm chuyển động, chạm, chuột, phím 390 × 844, 768 × 1024 và màn ngang. Chạy Node 22, thử ngoại tuyến, hồi quy Đầm đom đóm. Đối chiếu đủ năm tiêu chí [Hội đèn](../63/README.md).

**Câu hỏi duyệt** · Trẻ có thể chứng minh bằng hai thửa ruộng rằng cùng vòng rào chưa chắc cùng số ô và cùng số ô chưa chắc cần cùng độ dài rào không?

## Kết quả chơi ngày 17/12/2026

Nền b54ad54 sau [#128](https://github.com/linhhuynh3112-cyber/lang-trang/pull/128). Thư mục dist ở cây Git `1fcee6fd94b30408e734d322203d7196226d4036`. Chromium 131 Linux, hồ sơ thử riêng, ngoại tuyến sau khi hiện Sẵn sàng.

**Trả lời câu hỏi duyệt** · Có trong mô phỏng. Trong phút đầu, từ Chợ nổi chọn Ruộng giữa Đoàn rước và Đom đóm. Bờ cũ viền trắng đứt nét. Chạm bớt ngang hai lần để chuyển 6 × 2 thành 4 × 4. Cùng 16 m tre, trồng được thêm 4 ô. Thử 5 × 3 còn thiếu 1 ô. Nếu đi quá thành 3 × 5, thoát, tải lại, chạm Lùi đúng một lần để về 4 × 4. Trên bản trước chưa có thao tác này.

**Nước lên** · Từ 4 × 4 bớt ngang một lần thành 3 × 4. Bằng 12 m² ban đầu nhưng chỉ cần 14 m tre. Đáp 4 m, game chỉ lại phép trừ 16 − 14 và giữ thửa ruộng. Chọn 2 m, cò qua cầu, lúa chín và Bờ Suối nhận một dấu.

![Bờ Suối, thiếu ô, tải lại, lùi, tính sai và ba khung cò về nhà](doi-bo.jpg)

**Đổi mùa** · Bờ Suối lần hai có 20 m tre, phải quây 25 m². Giảm ngang ba lần. Từ 5 × 5 giảm dọc còn 5 × 4, dư 4 ô. Giảm ngang một lần giữ cạnh dọc đúng, 4 × 4 cần 16 m tre. Dư 4 m, vẫn 1/4 dấu. Đồi Gió từ 8 × 3 sang 6 × 5 rồi 6 × 4. Dư 2 m, có chòi trú mưa. Sau tải lại và chơi Vạt lúa, 2/4 dấu và 1/4 hoa riêng.

![Mùa sau, sửa cạnh, kết quả, chòi và vườn sen](doi-mua.jpg)

**Học liệu** · Đã xem hai trang sách nêu trong phiếu. Bài 4 cho công thức chu vi và bài 36 yêu cầu tính diện tích đất. Tìm cặp cạnh thỏa hai điều kiện là bước vận dụng khó hơn. Phần dữ kiện và quy tắc lớp 4 nằm trong paddy-grade4.js. Trẻ có thể thử dần. Cần nghe trẻ giải thích vì sao cùng 12 ô có thể tiết kiệm 2 m tre.

### Đối chứng cùng cảnh

Mỗi ảnh có hàng trên 0.17.0 và hàng dưới 0.18.0. Cùng làng, góc nắng và bến. Giữ nguyên sân 3D. Hoạt động mới dùng hình vẽ 2D, mở từ chợ ở màn đầu và trong làng.

![Điện thoại 390 × 844, hạt 82, 106%](390.jpg)

![Máy tính bảng 768 × 1024, hạt 83, 165%](768.jpg)

![Màn ngang 844 × 390 khi nước lên và 1280 × 720 sau khi giúp cả bốn xóm](ngang.jpg)

### So với bước tiến của [Hội đèn trăng](../63/README.md)

| Tiêu chí | Tự duyệt | Bằng chứng |
|---|---|---|
| Mỹ thuật | Đạt | Cò đội nón, sông, mái ngói, lưới mạ, nước dâng, bốn vật xây từ tre và chuyển động qua cầu. |
| Giao diện | Đạt | Mở bằng hai lần chạm, có bờ cũ để so, Lùi và về chợ. Màn ngang đặt điều khiển bên cạnh. |
| Cách chơi | Đạt | Chuyển từ giữ chu vi sang giữ diện tích. Bốn cỡ ruộng luân phiên ở từng xóm. Không thể lấy đáp án 2 m của mùa đầu cho mùa sau. |
| Câu chuyện, học tập và thưởng | Đạt | Cứu mạ khi nước lên. Tre dành cho cầu, bè, chòi hoặc diều, mỗi nơi có kết cục riêng. |
| Chất lượng và tiến trình | Đạt trong mô phỏng | Lùi sau tải lại, hai thẻ, làng cũ, giữ kho và không nhân dấu. Dấu lưu tại trình duyệt, không đi theo tệp làng. |

So với ba hoạt động Hội đèn, ở đây một thửa đất nối ba quyết định, có thể đổi cách xếp, xem lại bờ cũ và kiểm chứng trên mùa khác. Hệ quả chỉ trong ruộng và chợ. Câu chuyện còn ngắn. Chưa đủ bằng chứng về hiệu quả học thực tế hoặc độ hoàn thiện AAA.

### Kiểm thử và giới hạn

- Chơi trực tiếp 390 × 844 chạm mô phỏng, Escape, tải lại, không WebGL. Hồi quy bổ sung bằng chuột, chạm và Enter ở 390 × 844, 768 × 1024 giảm chuyển động, 844 × 390 và 1280 × 720. Mỗi khổ qua bốn xóm, giải lại xóm cuối, tải lại 4/4, Escape trả tiêu điểm về Ruộng. Hai thẻ ở 390, thẻ cũ nhận lại ruộng mới. Hồi quy Đầm đom đóm qua bốn góc và đổi đàn.
- Đã sửa đề chưa đổi theo mùa và khung tràn 13 px ở 768. Đo lại không tràn hộp thoại, nút nhỏ nhất 44 px, không ghi nhận lỗi trang hay console trong các ca trên. Hai bản lưu WebGL có 3 sách, 2 vật dụng và 4 thức ăn, bản 768 bỏ trường history. Hoàn thành Bờ Suối, ghé Hoa tiêu và Đầm. Chuỗi lưu làng trước và sau giống hệt nhau.
- Node 22.16.0, npm test 400/400, chỉ mục và git diff --check qua. Công cụ offline-smoke.mjs nguyên bản qua cả hai khổ dọc trên 0.17.0 và 0.18.0 với Open Sans đi kèm Chromium (`FONTCONFIG_FILE=/tmp/fonts/fonts.conf`). Thử sai, sửa, tải lại khi đang học, nhiều thẻ, cập nhật và so bản lưu. Ví cuối 40/20/8 và 52/20/8.
- **Giới hạn môi trường cần theo dõi** · Ở cấu hình mặc định của máy ảo, cả bản nền và nhánh hết 15 giây chờ phản hồi Toán 390 × 844. Ô nhập trống khi nhấn Enter, không có sự kiện input. Thử riêng với system-ui ánh xạ OpenAI Sans tái hiện, Open Sans và DejaVu Sans nhận được số. Chưa xác định nguyên nhân ở trình duyệt hay tệp phông. Không sửa màn học, không thay điều kiện bài thử. Cần thử nhập số trên thiết bị thật.
- Đo sân 135% bằng world-benchmark, hạt 82, nắng, SwiftShader. Bỏ bốn lượt đầu, trung vị chín lần đọc điểm ảnh, cặp chi tiết và tiết kiệm tính bằng ms. 390 × 844 từ 66,5 và 61,8 sang 58,7 và 60,3. 768 × 1024 từ 120,3 và 134,8 sang 100,9 và 119,3. CPU chậm bốn lần ở 390 từ 79,4 và 87,2 sang 77,8 và 71,2. Khi chạy trùng hai bài ngoại tuyến, có mẫu trung vị tới 344,6 ms nên đã đo riêng. Mã vẽ làng không đổi. Không kết luận game nhanh hơn từ chênh lệch máy ảo.
- Máy thật, trình đọc màn hình và học sinh · Chưa thử. Theo [quy trình](../../QUALITY_STANDARDS.md#thiet-bi), đo 10 phút trên iPhone và Android tầm trung khi kéo, xoay, theo chân Mầm, vào và rời ruộng. Ghi nhiệt và tỷ lệ khoảng khung hình không quá 33 ms.
