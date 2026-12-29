# Mục 115 · Làng khối 3D · 3.0.0

Chủ dự án muốn đổi công nghệ và đồ họa bản đồ sang kiểu khối 3D, giữ góc nhìn và giao diện cũ.

## Phạm vi

- `dist/world-toy.js`: bộ vẽ mới dùng Three.js. Nhận đúng dữ liệu, camera và ánh sáng của `world-gl.js`, nên chạm, xoay, thu phóng, đường đi và bản lưu không đổi.
- `dist/vendor/three.js`: Three.js 0.180.0 (giấy phép MIT), chỉ giữ phần dùng đến, 483 KB, khoảng 124 KB khi tải nén. Lấy từ npm, gói bằng esbuild.
- `riverside.js`, `world-land.js`, `world-geometry.js`, `world-actors.js`: cây, đá, tre, hoa, đường, bờ đất, đầu người thành khối; khối lớn có cạnh vát.
- Máy không có WebGL 2 dùng lại `world-gl.js`. Mất đồ họa giữa chừng thì về bản đồ vẽ phẳng như trước. Chế độ tiết kiệm không đổi.

- Giãn làng: công trình chiếm 74% bề ngang ô (vườn 84%), người bằng 74% cỡ cũ, quanh nhà có bãi cỏ và lối gạch dẫn tới tường. Vị trí ô, đường đi và bản lưu giữ nguyên. Hai số này ở `footprint` và `stature` trong `world-geometry.js`. Góc nhìn mở đầu gần hơn khoảng 10%.

- Đường làng: một mặt đường liền có gờ, góc bo tròn, phiến đá lớn; chạy vào tận sân và nhà, có bậc ở chỗ chênh cao. Thời đầu là đường đất.

- Quy hoạch đường: `roads` trong `residents.js` tính một mạng đường chung, trục chính qua sân và nhánh ngắn vào từng nhà, tránh khúc gãy và đường song song. Dân làng ưu tiên đi theo đường này; cỏ vẫn đi được nên luật nối đường không đổi. Mạng đường tính lại từ vị trí nhà, không ghi vào bản lưu.

Không đổi: giao diện, luật chơi, bài học, giá, bản lưu, các cảnh nhỏ (phòng, xe, bữa cơm, thư, biển chỉ đường).

## Đã thử

- `npm test`, `tools/khoi-smoke.mjs` (390×844 và 768×1024 cảm ứng, xoay, chạm, mất đồ họa, máy không có WebGL 2), `mam-smoke`, `que-smoke`.
- Đo cùng máy, cùng góc bằng bộ vẽ phần mềm: thời gian mỗi khung hình tương đương bản cũ (76 so với 79 ms ở 390×844, 140 so với 153 ms ở 768×1024).
- `world-smoke`, `lighting-smoke`, `riverside-smoke`, `camp-smoke` hỏng cả trên main 2.9.0 vì đã cũ, chưa sửa ở đây.

## Chưa thử

iPad và điện thoại thật, Safari, chip đồ họa thật.

![Trước và sau](truoc-sau.jpg)
![Các cảnh](cac-canh.jpg)
