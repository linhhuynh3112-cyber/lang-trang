# Làng Trạng

## Chuẩn bắt buộc cho mọi bản nâng cấp sau 0.9.0

Mỗi phiên bản nâng cấp phải tạo thay đổi **ít nhất ngang Làng Trạng 0.9.0 · Hội đèn trăng** ([Mục 63, PR #109](https://github.com/linhhuynh3112-cyber/lang-trang/pull/109)). Áp dụng ngay cả khi người phụ trách chỉ nhắn “Làm tiếp”. Trước khi chọn việc, đọc [năm tiêu chí bắt buộc](QUALITY_STANDARDS.md#chuan-hoi-den) và xem [ảnh cùng kết quả chơi thử](docs/63/README.md).

- Lập một phiếu cho cả trải nghiệm mới. Ghi rõ trẻ thấy gì ngay khi mở game, làm được gì mới, học gì và vì sao muốn chơi lại. Phiếu phải bao quát đồ họa, giao diện trên máy tính và di động, cơ chế chơi, nội dung và phần thưởng, chất lượng và bảo toàn tiến trình.
- Gom các cải tiến nhỏ liên quan vào cùng mục nâng cấp. Nếu phạm vi còn hẹp, tiếp tục hoàn thiện trước khi đề nghị phát hành. Sửa lỗi, bảo trì và tài liệu có thể làm riêng, không tính là bản nâng cấp.
- Khi bàn giao, đối chiếu thay đổi so với `main` và mức tác động của Hội đèn trăng bằng [phiếu duyệt](QUALITY_STANDARDS.md#phieu-duyet). Nếu chưa đủ, ghi phần thiếu trong PROGRESS.md để phiên sau tiếp tục cùng mục. Không báo hoàn tất chỉ vì kiểm thử tự động đã đạt.

Mã nguồn chạy trực tiếp trong dist/. Chạy thử bằng python3 -m http.server 8000 --directory dist và chạy npm test trước khi gửi thay đổi. Dùng Node.js 22.
Sau khi sửa dist, chạy npm run index. GitHub Pages dùng bản gộp trong site do npm run build tạo, không sửa tay thư mục đó.
Mỗi tác vụ dùng một nhánh riêng từ main. Mở pull request ghi rõ phạm vi, cách thử, ảnh màn hình khi sửa giao diện. Người phụ trách duyệt và hợp nhất.
Giữ luật Toán → vàng, Tiếng Việt → năng lượng, Tiếng Anh → ngoại giao. Kho dùng chung giữa các hành tinh. Kiểm tra tương thích bản lưu cũ và tránh trao thưởng lặp.
Khi sửa bản đồ, kiểm tra cả chuột, bàn phím và cảm ứng, ở 390×844 và 768×1024. Ghi rõ môi trường chưa thử.

## Tiếp tục dự án qua nhiều phiên

Đọc [Bàn giao](HANDOFF.md), [Tiến độ](PROGRESS.md), [Lộ trình](ROADMAP.md) và [Thiết kế game](GAME_DESIGN.md) trước khi sửa. Đối chiếu với nhánh `main` và các PR đang mở trên GitHub.

Đọc [nhật ký audit](AUDIT_BACKLOG.md) cả trên nhánh PR audit đang mở, [tiêu chuẩn trải nghiệm](QUALITY_STANDARDS.md#trai-nghiem) và phiếu của mục đang làm trong [lộ trình](ROADMAP.md). Dùng [tiến độ hiện hành](PROGRESS.md#tien-do-47-52). Khi hết lộ trình, tổng kết và đề xuất đợt tiếp theo để duyệt, tiếp tục audit.

Với [Mục 39–46](ROADMAP.md#ke-hoach-39-46), đọc thêm [tiêu chuẩn chất lượng](QUALITY_STANDARDS.md), xem [tranh định hướng và ảnh game](GAME_DESIGN.md#san-lang) và mở phiếu của đúng mục trong bảng lộ trình. Phiên mới phải có thể làm việc chỉ từ kho mã.

- Chọn mục đầu tiên chưa hợp nhất theo [bảng tiến độ](PROGRESS.md#tien-do-47-52) sau khi xác minh GitHub. Nếu đã có PR đang mở cho mục đó, xem phản hồi và CI, tiếp tục trong cùng PR khi cần sửa. Không nhảy sang mục kế tiếp khi đang chờ duyệt.
- So sánh cùng cảnh trước và sau, tự duyệt từng tiêu chí bằng [phiếu nghiệm thu](QUALITY_STANDARDS.md#phieu-duyet). Sửa lỗi trong phạm vi và kiểm thử lại. Không hạ tiêu chí, dùng tranh ý tưởng làm bằng chứng chạy game hoặc ghi nhận thử nghiệm chưa diễn ra.

- Khi người phụ trách nhắn “Làm tiếp”, thực hiện một mục kế tiếp theo thứ tự lộ trình. Mỗi mục có một PR riêng để người phụ trách duyệt và tự hợp nhất. Dừng sau khi báo kết quả PR. Sau mục cuối, tổng kết và chờ kế hoạch mới.
- Dùng tiêu đề “Mục N · Tên thay đổi”. Số PR do GitHub cấp độc lập với số mục. PR bảo trì hoặc tài liệu không làm tăng số mục.
- Cập nhật [PROGRESS.md](PROGRESS.md) trong cùng PR, ghi phạm vi, kiểm thử, hạn chế và việc kế tiếp. Chỉ ghi đã hợp nhất khi GitHub xác nhận.
- Khi thay đổi nội dung chạy trong `dist/`, đồng bộ danh sách ngoại tuyến theo [hướng dẫn kiểm thử](HANDOFF.md#kiem-thu).
