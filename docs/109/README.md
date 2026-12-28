# Mục 109 · Tranh mực trọn bộ · 2.4.0

Nhánh `claude/tranh-muc-tron-bo`, từ main 2.3.0. Làm nốt phần tranh bóng còn sót từ [Mục 104](../104/README.md).

![Sổ thị trưởng, bếp, vườn, Sổ làng, ca làm việc, bản đồ nhẹ](tranh-muc.jpg)

| Phần | Trước | Sau |
|---|---|---|
| Chín tranh thư nhờ việc, bếp, vườn, nền thung lũng, Mặt Trăng, Sao Hỏa | Tranh bóng, ảnh chụp chất liệu | Nét mực, vẽ từ `tools/scene-art.mjs`. Hai luống, mương và lối đi trong vườn giữ nguyên chỗ để nhãn khớp hình |
| Hình nhà trong Sổ làng, Sinh hoạt, Xe bánh, Phát triển làng, Diều, Ghe bánh | Mười mấy ảnh nhà lạ, không giống nhà trên bản đồ | Dựng từ chính mô hình 3D của làng, đúng thời kỳ, hành tinh |
| Đá, ruộng, thuyền, trâu ở bản đồ nhẹ | Lẫn tranh bóng và khối vuông | Nét mực |
| Tệp ảnh thừa | 140 tệp, 4,4 MB | Đã bỏ |

Cảnh truyện: người đang nghe đứng yên. Máy vẽ chậm hơn khoảng 17 khung hình mỗi giây thì tự tắt mây, khói, tàn lửa, giữ người nói cử động.

## Độ mượt đo được

Đo bằng Chrome trên máy thử, khổ 390×844, mật độ 2: cảnh truyện dùng 76 tới 123 ms luồng chính mỗi giây, tức 8 tới 12%. Điện thoại chậm hơn nhiều lần nên số này chỉ để so giữa các bản. Trên máy thật, xem số hình mỗi giây ở Cài đặt.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Xem mười bảng và bản đồ nhẹ ở 390×844, không ảnh nào thiếu | Máy thật |
| 2. Giao diện và thao tác | Không đổi | |
| 3. Cơ chế | Không đổi | |
| 4. Nội dung | Không đổi | |
| 5. Kiểm thử | `story` ở bốn khổ, `navigation` ở 768 | Đo trên điện thoại rẻ |

Chân dung người dẫn đường và thị trưởng (khối vuông) giữ nguyên vì trùng với nhân vật trên bản đồ 3D.
