# Góc làng 3D (bản thử)

Trang riêng, không nối với game trong `dist/`. Dùng để xem một góc làng dựng bằng Three.js có đẹp và mượt trên iPad không, trước khi quyết định thay bản đồ làng.

- Chạy: `npm install`, rồi `python3 -m http.server 8000` trong thư mục này. Three.js lấy từ cdn.jsdelivr.net.
- Ảnh chụp các góc: `CHROMIUM=… node thu.mjs` (ảnh ở `/tmp/r`).
- Thử cảm ứng, phím, qua cầu, vào đình, trò chuyện ở 390×844 và 768×1024: `CHROMIUM=… node thu-di.mjs`.
- Chưa thử: iPad và điện thoại thật, Safari.

Mọi hình khối, vân ngói, vân đá đều tạo bằng mã trong `js/`, không dùng tệp hình của nơi khác.
