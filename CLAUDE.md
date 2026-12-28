# Làng Trạng

Mỗi phiên mới đọc [AGENTS.md](AGENTS.md) và [bàn giao](HANDOFF.md) trước khi chọn việc. Mọi bản nâng cấp sau 0.9.0 phải đạt ít nhất [chuẩn Hội đèn trăng](QUALITY_STANDARDS.md#chuan-hoi-den). Dùng cùng [phiếu duyệt](QUALITY_STANDARDS.md#phieu-duyet) khi bàn giao.

Mã nguồn chạy trực tiếp trong dist/. Chạy thử bằng python3 -m http.server 8000 --directory dist và chạy npm test trước khi gửi thay đổi. Dùng Node.js 22.
Sau khi sửa dist, chạy npm run index. GitHub Pages dùng bản gộp trong site do npm run build tạo, không sửa tay thư mục đó.
Mỗi tác vụ dùng một nhánh riêng từ main. Mở pull request ghi rõ phạm vi, cách thử, ảnh màn hình khi sửa giao diện. Người phụ trách duyệt và hợp nhất.
Giữ luật Toán → vàng, Tiếng Việt → năng lượng, Tiếng Anh → ngoại giao. Kho dùng chung giữa các hành tinh. Kiểm tra tương thích bản lưu cũ và tránh trao thưởng lặp.
Khi sửa bản đồ, kiểm tra cả chuột, bàn phím và cảm ứng, ở 390×844 và 768×1024. Ghi rõ môi trường chưa thử.
