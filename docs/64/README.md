# Mục 64 · Bưu trạm Cánh Én

Phiếu trước khi sửa · 16/12/2026 · sau Hội đèn #109 · main `a1f382b` · [LT-029](../../AUDIT_BACKLOG.md#lt-029). Bến Cánh én đã nói về thư nhưng trẻ chưa thể gửi lời chỉ đường và thấy bạn làm theo. Từ Mục 62 trẻ mới được hỏi và loại nhà theo lời có sẵn.

Đối chiếu lại trước khi tiếp tục trên main `82f573f` (#110). So với bốn bến và đua thuyền, trẻ có bốn miền, ba vai và tiếp sức. Én bay theo lời trẻ, tem mở diều. Chơi lại phải đọc mốc khi nhà đổi chỗ. Kiểm tra năm tiêu chí Hội đèn cả trên máy tính và di động.

1. Từ màn đầu và sân, vào ngay hành trình riêng. Trong 60 giây đầu nhìn thấy nhà cần đến, ghép cụm, gửi thử và thấy Én Nhỏ phân vân giữa hai nhà hoặc bay theo chính lời đã ghép. So cùng màn đầu, sân Người Trái Đất thung lũng sáng nắng hạt 82 ở 106% và hạt 83 ở 165%.
2. Bốn miền có cảnh, mốc và kết quả riêng. Từng miền chuyển vai qua ba chặng soạn thư, đọc lời để tự giao, sửa bản nháp bị gió làm sai. Thêm chuyến tiếp sức dùng dữ kiện mới qua nhiều miền. Đếm số đích phù hợp, số cụm phải sửa, đổi vị trí với cùng đích rồi đổi cả đích, không thể thắng bằng bấm một vị trí.
3. Thử lời thiếu, mâu thuẫn, đủ nhưng sai và đủ đúng. Chỉ lời chính xác đưa bạn tới đúng nhà. Cho sửa riêng cụm sai, giữ phần đúng khi thoát và tải lại. Có phản hồi trên cảnh, dấu hiệu ngoài màu, cách trở về. Thu tem, xem lại, kết thúc cả hành trình. Giữ làng, đèn, sổ học, kho và thưởng. Lưu riêng như Hội đèn, không đổi cấu trúc làng, chương trình hay kinh tế.
4. Chơi 390 × 844, 768 × 1024 và ngang, chuột, phím, chạm, giảm chuyển động, tắt âm, ngoại tuyến, hai thẻ, thử làng cũ và mới. Chạy Node 22, chỉ mục, thử cập nhật và đo sân. Không sửa trình dựng bản đồ 3D. Ghi giới hạn riêng.

**Câu hỏi duyệt** · Khi Én Nhỏ hiểu khác ý, trẻ có thể nhìn đường bay, tìm cụm gây nhầm, thay đúng phần đó rồi vận dụng khi đổi địa danh và vai không?

## Đối chiếu 0.9.0 và 0.10.0

Ảnh từ Chromium 131 trên Linux, cùng cấu hình 390 × 844. Sân 3D chạy WebGL SwiftShader với cùng làng và một đèn. Màn đầu dùng hồ sơ mới.

| Cảnh | main 82f573f | Bưu trạm |
|---|---|---|
| Vào game | ![Trước](m64-390-home.jpg) | ![Sau](en64-390-home.jpg) |
| Sân 106% | ![Trước](m64-390-yard.jpg) | ![Sau](en64-390-yard.jpg) |

**Trong phút đầu** · Trên main, Sen hồng cho đổi 9 + 3 thành 8 + 3, đo 9 − 5 rồi tìm bằng chứng Mầm cuộn chiếu trước mưa. Không có lựa chọn tự viết lời chỉ đường. Nay bấm Én một lần từ màn đầu hoặc sân, chọn “nhà ngói” và gửi. Hai nhà cùng sáng. Thêm “bụi tre”, Én bay sai theo lời đã gửi. Gỡ tre, chọn phượng, gửi lại. Ba thao tác sửa và kiểm tra, không chọn lại mái. Kịch bản trình duyệt đi qua cả mâu thuẫn và tải lại tới kết quả đầu trong dưới 6 giây ở cả hai khổ dọc. Đây là thời gian thao tác bằng công cụ, chưa đo tốc độ đọc của trẻ.

| Thiếu mốc | Đang bay | Sai mốc | Sau sửa |
|---|---|---|---|
| ![Hai đích](en64-390-two.jpg) | ![Bay](en64mid.jpg) | ![Nhầm](en64-390-miss.jpg) | ![Đến nơi](en64-390-win.jpg) |

1. **Mỹ thuật · Đạt.** So với Trâu Trắng và đèn, có Én Nhỏ vỗ cánh, đường bay theo câu, cụm đảo ghép từ tài sản sẵn có và diều sáo mới. Én và diều vẽ bằng SVG trong mã. Bưu trạm là trò 2D riêng, giữ nguyên hoạt cảnh sân 3D. Đồ họa cũ của màn đầu không tính là phần mới.
2. **Giao diện · Đạt.** [Ngang 844 × 390](en64-390-wide844.jpg) đặt bàn soạn cạnh bản đồ, [dọc 768 × 1024](en64-768-read.jpg) đặt dưới. Thử thêm 1280 × 720. Nút trong các cảnh đo được cao tối thiểu 44 px. Chạm, chuột, Enter, mũi tên, Esc, mở lại, đổi âm và giảm chuyển động. Đã dời lối vào cạnh Hội đèn ở điện thoại để chừa phong thư trên sân.
3. **Cách chơi · Đạt.** Thay vì gom và đo, trẻ điều khiển đường bay bằng lời. Một mái cho hai đích, hai mái cho không đích. [Đổi chỗ](en64-390-swap.jpg) giữ đích, sau đó đổi cả đích. Khi tự giao và [sửa thư](en64-390-wind2.jpg) không đánh dấu đáp án. [Tiếp sức](en64-390-race.jpg) đổi làn theo tám lời, có thể bật gió 10 giây và dừng. Thử sai lượt đầu, sửa và đúng ngay bảy lượt sau, kết quả 7/8. Kiểm tra cả ba làn có thể đúng với mỗi thư sau khi sửa lỗi xếp làn trong bản thử.
4. **Truyện và thưởng · Đạt.** Mây cần nan, Mực cần giấy, Mầm se dây, Vừng chọn sáo. Từ bốn bến thắp đèn chuyển sang bốn miền góp vật liệu. Đủ ba vai mỗi miền mới có tem, đủ bốn tem [thả diều](en64-390-album.jpg). [Quay lại](en64-390-final.jpg) thấy diều và 4/4. Thưởng riêng trên trình duyệt, chưa đưa tem vào tệp xuất làng. Không nhận tiền, không tăng điểm học.
5. **Chất lượng · Đạt trong mô phỏng.** Node 22.16, npm test 376/376 → 379/379, node checks/offline.mjs --check. Chromium hồ sơ riêng, hai khổ dọc, ngoại tuyến, hai thẻ. Thử mở làng 0.9.0 với một đèn, vào trạm rồi thoát, so ví, vật tư, số lượng, luyện tập, thế giới và đèn. Tải lại giữa lời sai giữ mái. Thẻ cũ nhận lại bản nháp đã đổi. Chơi lại vẫn chỉ 12 dấu hoàn thành. Đã chỉnh máy chủ thử trong tools/offline-smoke.mjs để phục vụ cả phông và văn bản, mở bảng trạng thái trước khi đọc. Thử chuyển thực từ 0.9.0 sang 0.10.0 trên máy chủ cục bộ, giữ câu dở ở 390 và trả lời xong ở 768. Ví tương ứng 40/20/8 và 52/20/8 sau cập nhật đúng như trước khi chuyển.

**Hiệu quả học và câu hỏi duyệt** · Có thể nhận ra phần sai và đổi riêng. Tự chơi ngoại tuyến ở Đồi Phượng phải giữ mái ngói, thay cây phượng bằng bụi tre vì lời dặn “tránh cây phượng”. Tới Đầm Sen phải giữ cầu gỗ, đổi nhà ngói thành nhà lá. Đọc phủ định và kết hợp hai chi tiết, đối chiếu [Tiếng Việt 4, tập 2 bài 3 trang 17](../47-52/52-bao-phu.md), vi-reading mức cơ bản, chỉ khớp một phần. Lời tự soạn trong post-lessons.js và mẫu câu ở post-route.js. Không coi ghép hai cụm là bằng chứng viết tự do hoặc đã học xong bài. Cần quan sát học sinh tự giải thích, nhất là vì lượt đầu có thể chép nhãn.

**Kết luận** · Đạt mức thay đổi Hội đèn trong phạm vi thử nhờ cả hành trình đổi vai, phản hồi theo nghĩa, tiếp sức và vật thưởng nhìn thấy lúc trở về. Chưa thử trình đọc màn hình, iOS và Android thật, nhiệt, pin hay học sinh. Tiếp tục [quy trình thiết bị 10 phút](../../QUALITY_STANDARDS.md#thiet-bi).

Sân 135%, trung vị 9 lần sau 4 lần làm nóng trên cùng máy theo world-benchmark, chi tiết/tiết kiệm (ms). 390 × 844 từ 60,4/71,4 sang 60,5/69,4. 768 × 1024 từ 116,7/167,2 sang 102,7/123,3. 390 giảm CPU 4 lần từ 92,8/98,1 sang 71,8/83,3. Kịch bản chỉ đo lớp vẽ sân, không đo giao diện trạm. Trình dựng không đổi, không quy chênh lệch giữa hai lượt cho bản nâng cấp hay suy ra FPS máy thật.
