# Mục 100 · Một con đường · 1.5.0

Nhánh `claude/mot-con-duong` nối tiếp `claude/giu-tien-trinh` (#192). Người phụ trách duyệt hướng ngày 28/12: ba màn hình chỉ cùng một việc, sao mới tính vào kỳ thi, một danh hiệu.

![Bản đồ, Sổ thị trưởng, Luyện tập, Đại hội, việc đang dở](mot-con-duong.jpg)

| Màn hình | 1.4.1 | 1.5.0 |
|---|---|---|
| Bản đồ | Chặng Trạng nhường chỗ khi có việc khác | Luôn là chặng Trạng ở làng đầu tiên. Việc đang dở thành nút nhỏ |
| Sổ thị trưởng | Bếp bánh của bác Bột | Chặng Trạng trước, bếp bánh ghi là việc phụ |
| Luyện tập | Ba môn và bốn trò | Chặng Trạng, số bài còn thiếu từng môn, trò của môn còn thiếu lên trước |
| Đại hội | “★ 0/240” | Số sao tới lần mở trò kế tiếp, số bài còn thiếu cho kỳ thi |
| Danh hiệu | Hai bộ danh hiệu | Chỉ còn Học trò, Ông Cống, Người trúng cách, Trạng nguyên |

## Luật sao và kỳ thi

- Mỗi sao mới ở trò Toán, Tiếng Việt, Tiếng Anh tính là một bài khi xét điều kiện đi thi.
- Lần đầu mở, game chỉ ghi mốc sao đang có. Sao có trước đó không tính, chơi lại sao cũ không tính.
- Chỉ dùng cho điều kiện thi. Số bài của làng, thời kỳ, vàng, năng lượng, ngoại giao không đổi.
- Gộp sao từ máy khác chỉ dời mốc, không cộng bài.

## Cần duyệt riêng

1. **Trường lưu mới** `starred`, không bắt buộc. Bản lưu cũ mở bình thường.
2. **Bỏ** bốn danh hiệu “Người mới đến”, “Bạn của xóm”, “Người giữ chuyện”, “Tri kỷ của làng”. Kỷ vật vẫn giữ.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Không đổi cảnh. Dùng lại Trạng Cóc | Không ngang mức Hội đèn trăng |
| 2. Giao diện và thao tác | Đạt mô phỏng ở 390×844, 768×1024, 320×568, 844×390 | Máy thật, trình đọc màn hình |
| 3. Cơ chế | Sao và kỳ thi nối với nhau | Quan sát trẻ |
| 4. Nội dung | Không thêm câu hỏi | |
| 5. Kiểm thử | `npm test` 569/569, `one-road-smoke`, `progress-smoke`, `road-smoke` ở 390 và 768, `fest-smoke`, `navigation-smoke` | |

Bản này nhằm làm gọn theo yêu cầu, **không đạt mức đồ họa và cơ chế mới của chuẩn Hội đèn trăng**. Người phụ trách cân nhắc khi duyệt.

**Chưa làm:** mở dần việc phụ trước khi đỗ thi Hương. Nên quyết định sau khi trẻ chơi thử.
