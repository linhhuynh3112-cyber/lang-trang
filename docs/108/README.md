# Mục 108 · Kéo co với Trạng Cóc · 2.3.0

Nhánh `claude/keo-co-trang-coc`, chồng lên Mục 107. Hợp nhất #199 rồi tới PR của Mục 107 trước.

![Lối vào, chọn cược, câu hỏi, câu lỡ quay lại, thắng khăn](keo-co.jpg)

Một cơ chế mới dùng chung cho bảy trạm: Bếp bánh phân số, Kho hàng mùa hội, Trạm thống kê, Đoàn tàu câu, Vườn khoa học, Xưởng khéo tay, Hành trình ba vùng.

## Luật

- Kéo đủ 4 bước về phía mình là thắng. Tối đa 12 lượt.
- Trước mỗi câu, bé chọn **Chắc tay** (phần đã có sao, 1 bước) hoặc **Liều một phen** (phần mới hoặc câu khó hơn, 2 bước).
- Chỉ đúng ngay lần đầu, không dùng gợi ý, mới được kéo. Sai hoặc dùng gợi ý thì Trạng Cóc kéo 1 bước.
- Câu lỡ quay lại sau hai lượt thành **Trả nợ**, đúng thì được 2 bước. Mỗi ván vì vậy là một lần ôn lại chỗ yếu.
- Năm bậc khăn: tre, gỗ, đồng, bạc, vàng. Bậc cao thì xuất phát lùi 1 tới 2 bước. Từ khăn bạc, liều mà sai mất 2 bước.
- Không tính giờ, không trừ sao, thua không mất khăn. Khăn không quy ra vàng hay năng lượng nên không ảnh hưởng kinh tế làng.

Kèm một sửa nhỏ cho mọi trạm: bấm Gợi ý ba lần thì xem được cách làm. Trước đây bé bí từ đầu và chưa chọn gì thì chỉ thấy mãi một gợi ý.

## Phiếu duyệt

| Tiêu chí | Kết quả | Còn lại |
|---|---|---|
| 1. Đồ họa | Sân kéo co, hai nhân vật cử động, Trạng Cóc nói 18 câu có giọng | Máy thật |
| 2. Giao diện và thao tác | Chơi bằng cảm ứng ở 390×844, 768×1024, 844×390, 320×568 | Trình đọc màn hình |
| 3. Cơ chế | Đặt cược, trả nợ, năm bậc khăn, mỗi ván bộ câu khác | Quan sát trẻ chơi để chỉnh số bước |
| 4. Nội dung | Dùng kho câu của bảy trạm, có xem lại câu lỡ | Chưa thêm bài mới |
| 5. Kiểm thử | 595/595. Sáu kiểm thử luật, gồm 200 ván mô phỏng. `duel` chơi một ván thua, một ván thắng ở bốn khổ. Bản lưu trạm cũ đọc được | |
