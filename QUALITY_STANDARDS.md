# Tiêu chuẩn chất lượng Làng Trạng

[Chọn mục](ROADMAP.md#ke-hoach-47-52) · [Hình ảnh định hướng](GAME_DESIGN.md#san-lang) · [Tiến độ](PROGRESS.md#tien-do-47-52) · [Lệnh kiểm thử](HANDOFF.md#kiem-thu) · [Phiếu duyệt](#phieu-duyet)

Mục tiêu là độ chỉn chu của một game giáo dục Nintendo với mỹ thuật Việt nguyên bản. Đây là tiêu chí riêng của Làng Trạng. Trẻ lớp 4 cần nhìn ra ai đang cần giúp, biết thử cách khác khi sai và thấy việc mình làm thay đổi ngôi làng ra sao.

<a id="chuan-hoi-den"></a>
## Mức thay đổi tối thiểu từ sau Hội đèn trăng

Theo yêu cầu ngày 16/12/2026, mỗi bản nâng cấp phải tạo ra trải nghiệm mới cho học sinh tiểu học ít nhất ngang **0.9.0 · Hội đèn trăng** ([PR #109](https://github.com/linhhuynh3112-cyber/lang-trang/pull/109), [ảnh và kết quả](docs/63/README.md)). So bản đang làm với `main` ngay trước khi sửa để thấy phần thực sự mới. Sau đó đối chiếu mức thay đổi đó với bước tiến của Hội đèn trăng. Các tính năng đã có sẵn không được tính lại.

| Tiêu chí bắt buộc | Mốc đối chiếu ở 0.9.0 | Bằng chứng cần có cho bản mới |
|---|---|---|
| Đồ họa | Trâu Trắng, tranh mở đầu, sông đêm và đèn sáng ở sân | Đặt ảnh trước và sau cạnh nhau. Chỉ ra cảnh, nhân vật hoặc vật thể mới cùng chuyển động hay hiệu ứng mà trẻ thấy ngay trong game. |
| Giao diện và thao tác | Lối vào hội từ màn đầu và từ làng, bố cục riêng cho màn hình dọc và ngang | Cho thấy thao tác được cải thiện rõ rệt khi tìm hoạt động, bắt đầu, sửa sai và quay về trên máy tính, điện thoại và máy tính bảng. Ghi khổ màn hình, chiều xoay và cách điều khiển đã thử. |
| Cách chơi và khả năng chơi lại | Gom sen đúng tổng, dịch thước, đua thuyền theo bảng chia | Chơi trọn một cơ chế mới. Mô tả lựa chọn của trẻ, phản hồi, cách tự sửa và điều phải suy nghĩ khác khi chơi lại với dữ kiện mới. |
| Nội dung, học tập và phần thưởng | Bốn bến với các thử thách nối tiếp, đèn thắp sáng trong làng | Nêu nhiệm vụ và thử thách mới, kỹ năng trẻ dùng để giải quyết, phần thưởng nhận được và thay đổi nhìn thấy khi trở lại. |
| Chất lượng và tiến trình | Tiếp tục làng cũ, nhận đèn riêng, giữ nguyên kho chung | Ghi kết quả kiểm thử, ảnh hoặc clip từ game chạy thật, thử mở bản lưu cũ, thoát rồi vào lại, kiểm tra không mất tiến độ hoặc nhận thưởng lặp. Nêu rõ phần chưa thử. |

**Cách kết luận.** Mỗi tiêu chí cần có bằng chứng riêng. Trong 60 giây đầu, người chơi nhận ra điều gì mới và bắt đầu khám phá bằng cách nào? Sau một lượt, điều gì khiến lượt sau đáng chơi? Đánh giá cả hành trình. Số tệp, dòng mã, số màn và số bài kiểm thử không quyết định mức thay đổi. Có thể chọn chủ đề và cơ chế hoàn toàn khác bốn bến của Hội đèn trăng.

Nếu chỉ đổi màu, thêm vài câu hỏi hoặc sửa một thao tác, hãy gộp các phần liên quan thành một trải nghiệm đủ lớn. Ví dụ, một câu thoại chỉ đường mới có thể là một phần của nhiệm vụ trẻ tự đặt biển, quan sát bạn đi nhầm, sửa lời chỉ dẫn và thử lại khi đường làng đổi. Vẫn cần đối chiếu đủ năm tiêu chí trước khi đề nghị phát hành.

<a id="trai-nghiem"></a>
## Nghiệm thu trải nghiệm từ Mục 47

- Đọc phiếu tương ứng trong [lộ trình](ROADMAP.md). Đặt ảnh hoặc clip từ hai bản chạy thật cạnh nhau theo cùng điều kiện ở phần 2. Ghi việc người chơi có thể nhận ra trong 60 giây đầu của tình huống, kèm thao tác và kết quả quan sát được. Không suy đoán hành vi của trẻ từ mô phỏng.
- Chấm riêng mỹ thuật, giao diện, cách chơi, cốt truyện và hiệu quả học tập trong phiếu PR. Với phần không thay đổi, nêu phạm vi và rủi ro hồi quy. Đưa khoảng cách còn lại vào nhật ký theo mã, không nhân đôi việc đã có. CI xanh không thay thế chơi thử.
- Đối chiếu lớp, môn, bài, kỹ năng, độ khó với thư viện. Ghi rõ khi chưa có căn cứ đối chiếu sách. Thử dữ kiện khác để phân biệt vận dụng với nhớ vị trí. Giữ dữ liệu học tách khỏi cơ chế chơi và bảo toàn tiến độ lớp 4.

## 1. Chốt phạm vi trước khi sửa

1. Theo [AGENTS.md](AGENTS.md) và [HANDOFF.md](HANDOFF.md), xác nhận commit gốc, PR liên quan và đúng một phiếu trong lộ trình. Số mục độc lập với số PR. Không chồng công việc lên mục chưa được duyệt.
2. Đọc cả phiếu, mã và kiểm thử hiện hành. Chạy bản gốc và `npm test` với Node.js 22. Lưu kết quả, ảnh gốc và lỗi có sẵn. Dùng hồ sơ thử tách biệt. Không ghi đè dữ liệu người chơi.
3. Mô tả tình huống trẻ sẽ thấy, hành động, phản hồi mong đợi và cách kiểm tra lại. Giữ nguyên tiêu chí khi gặp khó. Chưa giải quyết xong thì tiếp tục sửa trong phạm vi hoặc ghi rõ trở ngại nếu thực sự bị chặn.

## 2. Dựng cảnh và kiểm tra ở tầm chơi

Dùng làng **Người · Trái Đất · thung lũng · hạt giống 82 · sáng nắng**. Xem cách tạo hồ sơ trong [kịch bản 3D](tools/world-smoke.mjs). Dùng cùng bản lưu thử, góc, giờ, trạng thái nhiệm vụ, kích thước màn hình, mật độ điểm ảnh và trình duyệt để so sánh trước và sau. Kiểm tra thêm một cấu hình khác. Ghi lại khác biệt có chủ đích.

| Mức xem | Quan sát trên cảnh chạy được |
|---|---|
| 52% · Toàn cảnh | Cụm cây, đường bờ và khoảng trống tạo bố cục rõ. Nhìn ra đường về sân khi ẩn nhãn. |
| 106% · Tầm chơi đầu | Nhận ra bếp, nhân vật cần giúp và chỗ có thể chạm. Tránh để bảng nút che vật quan trọng. |
| 144% · Tương tác | Đọc được hướng mặt, bàn tay, vật đang cầm, cửa và đường đi. Không nhầm mục tiêu khi nhiều người đứng gần. |
| 270% · Cận cảnh | Không hở nền, nhấp nháy bề mặt, trượt chân hoặc xuyên vật. Mắt, tay, chất liệu và đường viền rõ. |

- Giữ không gian đầu game rộng và hợp thời kỳ. Chú trọng dáng lớn, độ dày, tiếp xúc với mặt đất, chất liệu và sắc độ trước khi thêm chi tiết. Vật trẻ sắp chạm nổi bật hơn cảnh phụ.
- Dựng vật thể và chuyển động 3D ngay trong cảnh. Không thay mô hình bằng tranh phẳng, đổi màu đơn thuần hoặc dùng ảnh ý tưởng làm bằng chứng. Dùng tài sản nguyên bản hoặc có quyền sử dụng, ghi nguồn khi cần.
- Thử cả bốn hướng xoay khi sửa bản đồ. Quan sát trong lúc kéo, thay đổi mức chi tiết và khi dừng. Kiểm tra bóng, lớp trước sau, ánh sáng dưới nón, hướng mắt và chuyển động có điểm dừng.
- Dùng lời Việt ngắn, có động từ và mục tiêu cụ thể. Mỗi thao tác phải có phản hồi, có cách thử lại hoặc trở về. Đừng để việc hiểu trò chơi phụ thuộc riêng vào màu, âm thanh hay chữ dài. Dành hướng dẫn từng bước cho lúc cần.

## 3. Chơi thử và bảo toàn dữ liệu

<a id="trinh-duyet"></a>
### Cách chạy kịch bản trình duyệt

Làm theo [lệnh chung](HANDOFF.md#kiem-thu) từ gốc kho. Chuẩn bị `playwright-core` và Chromium tương thích trong môi trường thử. Đặt biến `CHROMIUM` trỏ tới tệp thực thi của trình duyệt. Không đưa gói cài tạm vào PR. Kiểm tra hướng dẫn đầu mỗi tệp trong [tools](tools/).

Ví dụ cho Mục 39, chạy máy chủ trong cửa sổ riêng.

```sh
python3 -m http.server 8000 --directory dist
```

Trong cửa sổ thứ hai, dùng đường dẫn Chromium thực tế của máy thay cho đường dẫn ví dụ.

```sh
export CHROMIUM=/duong/dan/den/chromium
node tools/world-smoke.mjs
node tools/world-benchmark.mjs
```

| Phần kiểm tra | Cách thử và điều cần ghi |
|---|---|
| Điều khiển | Thử chuột, bàn phím và cảm ứng ở 390 × 844 và 768 × 1024. Chọn, kéo, chụm, xoay, hủy, thoát, quay lại, đổi hướng. Kiểm tra tiếng Việt có dấu, tiêu điểm và vùng chạm. Nhắm tới 44 × 44 px CSS cho nút chính. Xem lỗi console. |
| Khả năng tiếp cận | Tắt tiếng, giảm chuyển động, thử 2D dự phòng khi WebGL không khả dụng. Vẫn thao tác, đọc được trạng thái và thoát an toàn. |
| Bản lưu và thưởng | Thử làng cũ và mới, thoát giữa lượt, tải lại, khôi phục, hai thẻ và nhấn lặp. Kiểm tra trước và sau với đúng ví, kho, sổ giao, lượt, trạng thái nhiệm vụ. Hoạt ảnh và xem lại không phát thưởng. |
| Luật chung | Toán → vàng, Tiếng Việt → năng lượng, Tiếng Anh → điểm ngoại giao. Bảo toàn ví và kho dùng chung, lối vào, vị trí xây, lịch ôn và tiến độ. Đối chiếu [thiết kế](GAME_DESIGN.md). |
| Ngoại tuyến | Nếu thay `dist/`, chạy `node checks/offline.mjs` rồi `node checks/offline.mjs --check`. Chờ sẵn sàng, ngắt mạng và mở lại, thử cập nhật khi có liên quan. |
| Hồi quy | Chạy các lệnh của phiếu, thêm kiểm thử cho hành vi mới, chạy lại `npm test`, `git diff --check`, `git diff --cached --check` và `git status --short`. Kiểm tra CI đúng commit. Loại tệp tạm, bản lưu và dữ liệu cá nhân. |

Tách rõ phần đã thử bằng hàm, trình duyệt mô phỏng, máy thật và quan sát người chơi. Xem ảnh, đọc mã hoặc CI xanh riêng lẻ chưa đủ để đánh giá chất lượng khi chơi.

<a id="thiet-bi"></a>
## 4. Hiệu năng và mốc sau Mục 43

Khi sửa phần vẽ, chạy [world-benchmark](tools/world-benchmark.mjs) trước và sau trên cùng máy. Ghi cấu hình, số lần đo, thời gian vẽ trung vị theo chế độ, mức phóng và nguyên nhân chênh lệch. Kịch bản dùng zoom 135%, đồng bộ đọc điểm ảnh. Không suy ra FPS, nhiệt hoặc pin điện thoại từ số đo này.

Sau Mục 43, thử **10 phút** trên một iPhone và một máy Android tầm trung nếu có thiết bị. Lặp lại kéo, xoay, thu phóng, chọn Mầm, trở lại và theo chân. Đo khoảng thời gian giữa các khung hình khi đang thao tác. Mục tiêu đề xuất là ít nhất 95% số khoảng đo không quá 33 ms. Ghi cách lấy mẫu, giật hình, lỗi chạm, nhiệt nếu đo được và tình huống tái hiện. Nếu thiếu máy hoặc chưa đo, ghi “Chưa thử” và cung cấp quy trình.

| Máy và hệ điều hành | Trình duyệt, commit | Cảnh, thời lượng, số mẫu | Tỷ lệ ≤ 33 ms | Khựng, lỗi và giới hạn |
|---|---|---|---|---|
| iPhone | | | | |
| Android | | | | |

<a id="quan-sat"></a>
## 5. Quan sát sau Mục 46

**Phiếu trống dành cho sáu học sinh lớp 4.** Đợt này kiểm tra tự cân xe với bộ giỏ mới. [Phiếu cũ cho năm lượt](docs/choi-thu-chuyen-xe.md) quan sát chuyến đầu và khám phá Mặt Trăng. Tách hai đợt khi báo cáo.

- Chỉ thực hiện khi có sự đồng ý của phụ huynh, từng em được dừng bất cứ lúc nào. Không tự liên hệ trẻ. Dùng mã ẩn danh, lưu riêng tại chỗ. Không đưa tên, ảnh, âm thanh, bản lưu hay dữ liệu cá nhân lên GitHub.
- **Buổi đầu.** Dùng hồ sơ mới. Khi hiện bản đồ, mời trẻ giúp làng chuẩn bị bữa cơm. Bắt đầu tính giờ, không chỉ tay. Ghi khi trẻ tìm ra Mầm, dự đoán, bấm thử, tự sửa và dùng trợ giúp. Tách lần kéo chưa thả khỏi lần thử đã xác nhận.
- **Buổi sau.** Mở lại làng, đổi bộ giỏ và vị trí. Để trẻ dự đoán, tự làm, rồi hỏi “Vì sao hai giỏ lại cân một giỏ?”. Ghi cách giải thích và mọi hỗ trợ. Trẻ được chơi lại tự do. Không khóa theo ngày.
- **Ngưỡng thử đề xuất.** 5/6 em tìm Mầm trong 30 giây và 4/6 em tự cân bộ giỏ mới rồi giải thích được ở buổi sau. Ghi số tham gia thực tế từng buổi. Không nội suy từ nhóm thiếu dữ liệu hoặc coi mô phỏng là quan sát học sinh.

| Mã | Giây tìm Mầm | Bộ giỏ và dự đoán đầu | Lần thử, tự sửa, gợi ý | Bộ mới, tự cân? | Giải thích và hỗ trợ |
|---|---|---|---|---|---|
| A | | | | | |
| B | | | | | |
| C | | | | | |
| D | | | | | |
| E | | | | | |
| F | | | | | |

Nếu trẻ lạc hướng hoặc chỉ nhớ vị trí giỏ, ghi điểm vướng và đề xuất sửa cảnh đầu. Khi chưa có kết quả, giữ phiếu trống. Đánh giá xong mới đề xuất mở rộng sang vườn, bếp bánh, các thời kỳ hoặc hành tinh khác.

<a id="phieu-duyet"></a>
## 6. Mẫu bàn giao và duyệt PR

Dùng tiêu đề **Mục N · Tên thay đổi**. Ghi commit gốc, nhánh, commit đã thử, người chơi thấy gì, cách tái hiện và giới hạn. Với PR nâng cấp, chép bảng dưới vào PR, giữ năm dòng đầu và bổ sung tiêu chí riêng của mục. Ghi kết luận so với [chuẩn Hội đèn trăng](#chuan-hoi-den) kèm lý do. Chỉ đề nghị phát hành khi cả năm tiêu chí đều đạt và có bằng chứng. Tách rõ kết quả mô phỏng, máy thật và quan sát học sinh. Chọn **Đạt**, **Cần sửa** hoặc **Chưa thử**. Chỉ dùng **Không áp dụng** cho dòng bổ sung ngoài năm tiêu chí bắt buộc và ghi lý do.

| Tiêu chí | Kết quả | Ảnh, clip, dữ liệu hoặc lệnh đã chạy | Việc còn lại |
|---|---|---|---|
| 1. Đồ họa và hiệu ứng mới nhìn thấy ngay | | | |
| 2. Giao diện và thao tác trên máy tính và di động | | | |
| 3. Cơ chế mới, chiều sâu và lý do chơi lại | | | |
| 4. Nhiệm vụ, kỹ năng, thử thách và phần thưởng | | | |
| 5. Kiểm thử, bản lưu cũ và bảo toàn tiến trình | | | |
| Tiêu chí riêng của mục | | | |
| Đúng phạm vi, tài liệu và giới hạn | | | |
| Khác biệt ở tầm chơi, kể cả 106% | | | |
| Thử, sai, sửa, quay lại bằng nhiều cách điều khiển | | | |
| Bản lưu, thưởng và ngoại tuyến | | | |
| Hiệu năng, thiết bị, kiểm thử và CI | | | |

Trả lời câu hỏi duyệt của mục. Đính kèm ảnh chụp game trước và sau cùng góc. Với chuyển động, dùng clip hoặc chuỗi khung hình. Sửa và kiểm tra lại trong cùng PR nếu còn lỗi. Nếu bị chặn ở tiêu chí cốt lõi, ghi chưa đạt và để PR nháp. Không tự hạ chuẩn hay tuyên bố đã thử trên môi trường chưa có.

Cập nhật [tiến độ](PROGRESS.md#tien-do-47-52) cùng nhánh. Gửi liên kết PR, kết quả và điểm chưa kiểm chứng cho người phụ trách. Dừng sau một mục, không tự hợp nhất.
