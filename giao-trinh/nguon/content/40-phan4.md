@PART PHẦN 4: VẬN HÀNH VÀ CẢI TIẾN|CHẠY LẠI AN TOÀN, HỌC TỪ SỰ CỐ, TỐI ƯU BẰNG SỐ LIỆU

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** học trên lớp, phân tích sự cố thật của Tìm Việc Số, thực hành lập biên bản và thiết kế báo cáo
- **Áp dụng:** bắt buộc với tất cả học viên; học viên phải đạt Phần 3

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 4, học viên có thể:

- Giải thích "chạy lại an toàn" và thêm bước "kiểm tra đã làm chưa" vào SOP.
- Phân biệt ba trạng thái: chưa làm, đã làm xong, đã thử nhưng chưa rõ kết quả; biết xử lý trạng thái thứ ba.
- Lập biên bản sự cố theo mẫu và biến sự cố thành luật mới ở cả SOP lẫn công cụ.
- Thiết kế bước tự kiểm tra chất lượng và báo cáo định kỳ để agent đề xuất cải tiến.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Ghi chú |
| --- | --- | --- |
| 19 – 20 | Chương 10: Chạy lại không gây hậu quả kép | Bài tập 3 trạng thái |
| 21 – 22 | Chương 11: Học từ sự cố | Phân tích sự cố TikTok 03/11 – 06/11/2026, lập biên bản |
| 23 – 24 | Chương 12: Kiểm tra chất lượng và vòng cải tiến | Thiết kế báo cáo tuần, trắc nghiệm cuối phần |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 10: CHẠY LẠI KHÔNG GÂY HẬU QUẢ KÉP (2 tiết)

### 10.1. Vì sao agent hay phải chạy lại

Agent chạy theo lịch có lúc bị gián đoạn giữa chừng, hoặc được người quản lý bấm chạy lại. Câu hỏi quan trọng: **chạy lại thì có làm hai lần những việc đã xong không?**

**Chạy lại an toàn** (thuật ngữ kỹ thuật: idempotency) nghĩa là chạy một lần hay chạy năm lần thì kết quả cuối cùng vẫn như nhau. Giống nút gọi thang máy: bấm một lần hay bấm mười lần, thang vẫn chỉ đến một chuyến.

### 10.2. Cách Tìm Việc Số làm

| Việc | Cách chống làm hai lần |
| --- | --- |
| Đăng 3 kênh | Sau khi đăng, mỗi kênh có một tệp kết quả. Lần chạy sau, kênh nào đã có kết quả "ok" thì bỏ qua, ghi "đã đăng trước đó" |
| TikTok | Đã **thử** đăng (dù kết quả chưa rõ) thì không thử lại, ghi "TikTok đã thử trước đó, không đăng lại" |
| Đăng video lên website | Đã có tệp kết quả ok, **hoặc** trang đã có video cùng mã YouTube thì bỏ qua |
| Đăng tin lên timviecso.vn | Chỉ đăng tin chưa có trên trang |
| Soạn bài | Bỏ tin trùng link gốc hoặc đã đăng trong 14 ngày |
| Kênh lỗi | Ghi lỗi, không đăng lại quá 2 lần |

> 💡 **Ghi nhớ:** Công thức chung là **kiểm tra trước khi làm, ghi lại sau khi làm.** Trước mỗi hành động ra ngoài, agent hỏi: "Việc này đã làm chưa? Bằng chứng ở đâu?"

### 10.3. Ba trạng thái và trạng thái nguy hiểm nhất

| Trạng thái | Ví dụ | Xử lý đúng |
| --- | --- | --- |
| Chưa làm | Chưa có tệp kết quả, chưa có bài trên kênh | Làm |
| Đã làm xong | Có tệp kết quả "ok", có link bài | Bỏ qua |
| **Đã thử, chưa rõ kết quả** | Dịch vụ báo "đang gửi" mãi, báo lỗi mạng, không có link | **Coi như đã làm** với kênh mà đăng trùng gây hại; ghi vào báo cáo để người kiểm tra |

> ⚠️ **An toàn:** Trạng thái "đã thử, chưa rõ kết quả" là nơi sinh ra sự cố. Phản xạ tự nhiên là "thử lại cho chắc", nhưng nếu lần trước thật ra đã thành công thì thử lại sẽ tạo ra hậu quả kép. Sự cố ở Chương 11 xảy ra đúng ở chỗ này.

### 10.4. Thực hành

1. Với mỗi nút hành động ra ngoài trong hồ sơ agent, ghi: bằng chứng "đã làm" là gì (tệp, link, dòng trong bảng tính), agent kiểm tra ở đâu trước khi làm.
2. Với mỗi nút, quyết định: khi "đã thử, chưa rõ kết quả" thì thử lại được hay coi như đã làm? Vì sao?
3. Thêm vào SOP một bước "kiểm tra đã làm chưa" trước mỗi hành động ra ngoài.

**Bài tập về nhà (hồ sơ agent, mục 10):** bảng bằng chứng "đã làm" và quy tắc xử lý trạng thái chưa rõ.

## CHƯƠNG 11: HỌC TỪ SỰ CỐ (2 tiết)

### 11.1. Sự cố TikTok đầu tháng 11/2026

> **Tình huống thật:** Đây là sự cố có thật, được ghi lại trong ROUTINE.md của Tìm Việc Số.

| Ngày | Diễn biến |
| --- | --- |
| 03/11/2026 | Dịch vụ đăng bài (Buffer) báo bài TikTok bị "kẹt" ở trạng thái đang gửi. Agent đăng lại. Thật ra bài đầu đã lên TikTok, nên kênh có video trùng |
| 05/11/2026 | Lặp lại tình huống tương tự: báo kẹt, đăng lại, video trùng |
| 06/11/2026 | TikTok cảnh cáo tài khoản @timviecso.vn; nhiều video bị gắn "Vi phạm Nguyên tắc Cộng đồng". Thêm 3 cảnh cáo nữa có thể bị cấm tài khoản |
| Từ 06/11/2026 | Thêm luật mới vào SOP và khóa cứng vào công cụ |

### 11.2. Phân tích nguyên nhân

Dùng kỹ thuật **"5 lần hỏi vì sao"** để đi từ hiện tượng đến gốc rễ:

1. Vì sao tài khoản bị cảnh cáo? Vì có video trùng và nội dung bị xếp vào nhóm vi phạm.
2. Vì sao có video trùng? Vì agent đăng lại một bài đã lên.
3. Vì sao agent đăng lại? Vì dịch vụ báo "kẹt", agent hiểu là chưa đăng được.
4. Vì sao agent hiểu như vậy? Vì SOP lúc đó cho phép thử lại khi kênh lỗi, không phân biệt "lỗi" với "chưa rõ kết quả".
5. Vì sao không có gì chặn lại? Vì chưa có khóa cứng giới hạn số bài TikTok trong ngày.

> 💡 **Ghi nhớ:** Kết luận của phân tích sự cố **không phải** "agent kém". Agent đã làm đúng như SOP cho phép. Lỗi nằm ở hệ thống: SOP thiếu một trường hợp, công cụ thiếu một khóa. Đây gọi là phân tích sự cố **không đổ lỗi**.

### 11.3. Từ sự cố đến luật mới

| Lớp | Luật mới sau sự cố |
| --- | --- |
| SOP | "TikTok KHÔNG BAO GIỜ đăng lại cùng một video trong ngày, kể cả khi Buffer báo kẹt hay lỗi. TikTok kẹt thì chỉ ghi vào báo cáo, không thử lại, không xóa rồi đăng lại." |
| SOP | Mục mới "Nội dung an toàn" (từ 06/11/2026): danh sách từ không nói, cách nói thay thế, hashtag không dùng, lời mời cuối chỉ là "Xem chi tiết tại timviecso.vn" |
| Công cụ | Nút đăng tự chặn bài TikTok thứ hai trong 20 giờ |
| Công cụ | Nút đăng ghi nhớ TikTok "đã thử" và không thử lại |
| Công cụ | Nút chạy thử lời đọc dừng khi có từ nhạy cảm |

> 📌 **Quan trọng:** Một sự cố chỉ thật sự "đóng" khi có **luật mới ở cả hai lớp**: lời dặn trong SOP (để agent hiểu) và khóa cứng trong công cụ (để chắc chắn không lặp lại). Và luật mới phải ghi **ngày hiệu lực** cùng **lý do**.

### 11.4. Mẫu biên bản sự cố

Một biên bản sự cố gồm 7 mục (mẫu trống ở Phụ lục 3):

1. Tóm tắt một câu: chuyện gì, khi nào, thiệt hại gì.
2. Diễn biến theo thời gian.
3. Ảnh hưởng: ai, cái gì bị ảnh hưởng, mức độ.
4. Nguyên nhân gốc (5 lần hỏi vì sao).
5. Đã xử lý tạm thời thế nào.
6. Luật mới: ở SOP, ở công cụ, ngày hiệu lực.
7. Cách kiểm tra luật mới có hiệu quả.

### 11.5. Thực hành

1. Theo nhóm, lập biên bản sự cố TikTok của Tìm Việc Số theo mẫu 7 mục.
2. Mỗi học viên tưởng tượng một sự cố có thể xảy ra với agent trong hồ sơ của mình (ví dụ: gửi email báo giá hai lần cho cùng khách), lập biên bản giả định và đề xuất luật mới ở hai lớp.
3. Nhờ Claude.ai phản biện biên bản: "Phân tích nguyên nhân này đã đến gốc rễ chưa? Luật mới có kẽ hở nào?"

**Bài tập về nhà (hồ sơ agent, mục 11):** biên bản sự cố giả định hoàn chỉnh.

## CHƯƠNG 12: KIỂM TRA CHẤT LƯỢNG VÀ VÒNG CẢI TIẾN (2 tiết)

### 12.1. Agent tự xem sản phẩm trước khi giao

Một nhân viên cẩn thận luôn xem lại sản phẩm trước khi gửi. Agent cũng vậy. Sau khi dựng video, agent của Tìm Việc Số bấm nút "nén và xem khung hình" để có một ảnh ghép **18 khung hình** trải đều cả video, rồi tự mở ảnh đó ra xem.

| Agent kiểm tra gì khi xem khung hình | Vì sao |
| --- | --- |
| Đúng thứ tự cảnh, không trộn vùng | Theo SOP mục thứ tự video |
| Cảnh mở đầu đúng bộ áo người dẫn của hôm đó | Ảnh người dẫn đổi theo thứ trong tuần từ 11/11/2026 |
| Không có mã QR, số điện thoại, email trên hình | Mạng xã hội giảm hiển thị video có những thứ này |
| Chữ không tràn khung, không lỗi font | Lỗi hiển thị làm mất uy tín |
| Độ dài 90 – 180 giây | YouTube Shorts tối đa 180 giây |

> 💡 **Mẹo:** Khi viết SOP, hãy ghi rõ "xem gì" chứ không chỉ "xem lại". Một danh sách kiểm tra cụ thể giúp agent (và cả người) không bỏ sót.

### 12.2. Vòng phản hồi: báo cáo hiệu quả hàng tuần

Mỗi sáng thứ Hai lúc 8:41, agent của Tìm Việc Số:

1. Bấm nút "lấy số liệu tuần": lượt xem, tương tác theo kênh, theo khung giờ, theo kiểu bài, 5 bài tốt nhất trong 7 ngày.
2. Bấm lại cho 14 ngày để so với tuần trước.
3. Viết báo cáo kèm **đề xuất** giờ đăng và kiểu video, lưu vào thư mục báo cáo.

> 📌 **Quan trọng:** Bài mới đăng dưới 24 giờ chưa đủ số liệu, **không dùng để kết luận**. Đây là ví dụ về việc dặn agent cả cách **đọc** số liệu, không chỉ cách lấy số liệu.

### 12.3. Agent đề xuất, người quyết định

Trong vòng cải tiến, agent làm phần nặng nhọc: gom số liệu, so sánh, tìm điểm khác biệt, đề xuất. Người quản lý đọc đề xuất và quyết định có đổi SOP hay không. Thay đổi lớn như giờ đăng, định dạng video thuộc mức **Hỏi trước** trong bảng quyền hạn. Ở Tìm Việc Số, agent chỉ viết đề xuất vào báo cáo; việc đổi giờ đăng do người quản lý quyết định.

| Bước | Ai làm |
| --- | --- |
| Lấy và so sánh số liệu | Agent |
| Tìm điểm nổi bật, đề xuất thay đổi | Agent |
| Quyết định thay đổi | Người quản lý |
| Sửa SOP, ghi ngày hiệu lực | Người quản lý (có thể nhờ AI soạn nháp) |
| Theo dõi kết quả tuần sau | Agent, trong báo cáo kế tiếp |

### 12.4. Thực hành

1. Viết danh sách "xem gì" cho bước tự kiểm tra sản phẩm trong hồ sơ agent (ít nhất 5 điểm, mỗi điểm có lý do).
2. Thiết kế báo cáo tuần cho agent của mình theo mẫu ở Phụ lục 4: chỉ số nào, so với gì, đề xuất gì, điều gì chưa đủ số liệu để kết luận.
3. Đưa cho Claude.ai một bảng số liệu giả của 2 tuần, nhờ viết báo cáo theo mẫu. Kiểm tra: AI có kết luận vội từ số liệu quá ít không?

> 💡 **Mẹo:** Mỗi tháng một lần, người quản lý nên đọc lại cả bốn báo cáo tuần cùng lúc. Xu hướng kéo dài nhiều tuần đáng tin hơn một tuần tăng vọt; đề xuất nào agent lặp lại nhiều lần mà chưa được xử lý cũng là dấu hiệu SOP cần cập nhật.

**Bài tập về nhà (hồ sơ agent, mục 12):** danh sách tự kiểm tra và mẫu báo cáo tuần.

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 4

#### A. Trắc nghiệm

Câu 1. "Chạy lại an toàn" nghĩa là:
  A. Chạy lại vào ban đêm
  B. Chạy một lần hay nhiều lần thì kết quả cuối cùng vẫn như nhau
  C. Chạy lại khi có người giám sát
  D. Không bao giờ chạy lại

Câu 2. Công thức chung để chống làm hai lần là:
  A. Làm nhanh hơn
  B. Kiểm tra trước khi làm, ghi lại sau khi làm
  C. Làm hai lần cho chắc
  D. Hỏi khách hàng

Câu 3. Khi dịch vụ đăng bài báo TikTok "kẹt" và chưa rõ bài đã lên chưa, agent Tìm Việc Số phải:
  A. Đăng lại ngay
  B. Xóa bài rồi đăng lại
  C. Coi như đã thử, không thử lại, ghi vào báo cáo
  D. Đăng sang kênh khác

Câu 4. Website timviecso.vn tránh đăng trùng video bằng cách:
  A. Kiểm tra tệp kết quả hoặc trang đã có video cùng mã YouTube
  B. Hỏi người quản lý mỗi lần
  C. Chỉ đăng vào thứ Hai
  D. Không có cách nào

Câu 5. TikTok cảnh cáo tài khoản @timviecso.vn vào ngày:
  A. 01/11/2026
  B. 03/11/2026
  C. 06/11/2026
  D. 14/11/2026

Câu 6. Kết luận đúng của phân tích sự cố "không đổ lỗi" là:
  A. Agent kém, cần thay
  B. Lỗi ở hệ thống: SOP thiếu trường hợp, công cụ thiếu khóa
  C. Lỗi ở TikTok
  D. Không cần kết luận

Câu 7. Một sự cố được coi là "đóng" khi:
  A. Đã qua một tuần
  B. Có luật mới ở cả SOP và công cụ, kèm ngày hiệu lực và lý do
  C. Người quản lý quên
  D. TikTok gỡ cảnh cáo

Câu 8. Agent Tìm Việc Số xem bao nhiêu khung hình trước khi đăng video?
  A. 1
  B. 6
  C. 18
  D. 180

Câu 9. Vì sao báo cáo tuần không dùng bài đăng dưới 24 giờ để kết luận?
  A. Vì bài đó chưa đủ số liệu
  B. Vì bài đó bị ẩn
  C. Vì quy định của TikTok
  D. Vì agent không đọc được

Câu 10. Trong vòng cải tiến, ai quyết định đổi giờ đăng?
  A. Agent tự quyết
  B. Người quản lý, dựa trên đề xuất của agent
  C. Dịch vụ Buffer
  D. Người xem

#### B. Tự luận

- Giải thích khái niệm chạy lại an toàn; nêu ít nhất 3 cách Tìm Việc Số chống làm hai lần.
- Phân tích sự cố TikTok 03/11 – 06/11/2026 bằng kỹ thuật 5 lần hỏi vì sao và nêu các luật mới ở hai lớp.
- Vì sao trạng thái "đã thử, chưa rõ kết quả" nguy hiểm? Nêu cách xử lý cho một hành động trong công việc của học viên.
- Mô tả vòng cải tiến hàng tuần của Tìm Việc Số và phân vai giữa agent và người quản lý.

**Đáp án trắc nghiệm:** 1 – B; 2 – B; 3 – C; 4 – A; 5 – C; 6 – B; 7 – B; 8 – C; 9 – A; 10 – B

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 4

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hồ sơ agent có mục 10 (bằng chứng đã làm), mục 11 (biên bản sự cố giả định), mục 12 (danh sách tự kiểm tra và mẫu báo cáo tuần).
- Hồ sơ agent đã đủ 12 mục, sẵn sàng nộp cho Phần 5.
