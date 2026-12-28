# Máy chủ gửi thông báo

Điện thoại chỉ hiện thông báo khi game đang đóng nếu có một máy chủ gõ cửa. Thư mục này là máy chủ đó, chạy trên Cloudflare Workers, gói miễn phí là đủ dùng lúc đầu.

## Bật lên, làm một lần

1. Tạo tài khoản Cloudflare tại cloudflare.com nếu chưa có.
2. Mở [trang cài đặt](https://deploy.workers.cloudflare.com/?url=https://github.com/linhhuynh3112-cyber/lang-trang/tree/main/may-chu), đăng nhập, cho phép GitHub, giữ nguyên các ô rồi bấm Deploy. Cách khác, trên máy tính có Node: `cd may-chu && npm install && npx wrangler deploy`.
3. Mở địa chỉ Cloudflare đưa, dạng `https://lang-trang-bao.TEN.workers.dev`. Thấy `"san_sang":true` là được.
4. Chép địa chỉ đó vào `sender` trong `dist/notify-config.js`, chạy `npm run index`, hợp nhất. Để trống thì game không nhắc gì tới thông báo.

Không phải tạo khóa bằng tay. Máy chủ tự tạo khóa ký ở lần mở đầu và giữ trong cơ sở dữ liệu của tài khoản. Xóa cơ sở dữ liệu thì mọi máy phải bật lại thông báo.

## Máy chủ giữ gì

- Địa chỉ nhận tin và hai khóa mã hóa do trình duyệt cấp cho từng máy.
- Tối đa sáu mốc giờ sắp tới, mỗi mốc kèm mã loại (`lang`, `hoc0` tới `hoc3`).

Không có tên, tuổi, bài làm, tên làng. Câu chữ nằm trên điện thoại. Tắt thông báo hoặc gỡ game thì dòng của máy đó bị xóa, trường hợp gỡ game là ở lần gửi kế tiếp.

## Giới hạn

- Mỗi phút gửi tối đa 35 tin, phần còn lại sang phút sau. Trễ quá hai giờ thì bỏ.
- Chỉ nhận đăng ký từ địa chỉ trong `GAME` ở `wrangler.jsonc`. Đổi tên miền thì sửa ở đó.
- Chỉ gõ cửa dịch vụ của Google, Apple, Mozilla và Microsoft.
