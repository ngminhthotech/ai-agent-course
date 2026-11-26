@PART PHẦN 2: THIẾT KẾ VÀ GIAO VIỆC|CHỌN ĐÚNG VIỆC, DẶN ĐÚNG CÁCH, CẤP ĐÚNG CÔNG CỤ

@GV{
- **Thời lượng:** 3 buổi, 6 tiết
- **Hình thức:** giảng giải, trình diễn, thực hành trên hồ sơ thiết kế agent của học viên
- **Chuẩn bị của giảng viên:** mẫu bản hướng dẫn (Phụ lục 2), một bản hướng dẫn viết chưa tốt để phân tích trên lớp

@SEC 🎯 MỤC TIÊU

Sau khi học xong Phần 2, học viên có thể:

- Đánh giá mức độ phù hợp của một công việc với agent và ước tính lợi ích.
- Viết bản hướng dẫn công việc gồm đủ các thành phần, rõ ràng và kiểm thử được.
- Xác định công cụ, nguồn dữ liệu và quy tắc xử lý dữ liệu cho agent.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung |
| --- | --- |
| 7 – 8 | Chương 4: Chọn việc và đánh giá hiệu quả |
| 9 – 10 | Chương 5: Viết bản hướng dẫn cho agent |
| 11 – 12 | Chương 6: Công cụ, kết nối và dữ liệu; ôn tập Phần 2 |
@}
@HV{
Phần này chuyển từ hiểu biết sang thiết kế. Một agent tốt bắt đầu từ việc chọn đúng công việc để giao, tiếp theo là một bản hướng dẫn rõ ràng, và cuối cùng là bộ công cụ cùng nguồn dữ liệu vừa đủ để làm việc đó.

Sau phần này, bạn có thể:

- Đánh giá một công việc có phù hợp để giao cho agent hay không.
- Viết bản hướng dẫn công việc đầy đủ, rõ ràng cho agent.
- Xác định công cụ và dữ liệu agent cần, cùng các quy tắc xử lý dữ liệu.

Phần gồm ba chương: **Chương 4** về chọn việc và đánh giá hiệu quả; **Chương 5** về cách viết bản hướng dẫn; **Chương 6** về công cụ, kết nối và dữ liệu. Chương 4 và chương 5 có bài thực hành cho hồ sơ thiết kế agent.
@}

## CHƯƠNG 4: CHỌN VIỆC VÀ ĐÁNH GIÁ HIỆU QUẢ

### 4.1. Tiêu chí chọn việc

Không phải việc nào cũng nên giao cho agent. Một công việc phù hợp thường thỏa mãn năm tiêu chí:

1. **Lặp lại thường xuyên:** việc diễn ra hằng ngày hoặc hằng tuần, chiếm thời gian đáng kể của nhân viên.
2. **Cần đọc hiểu:** việc đòi hỏi đọc, phân loại hoặc soạn văn bản; nếu không cần đọc hiểu, tự động hóa theo quy tắc thường rẻ và ổn định hơn.
3. **Quy tắc viết ra được:** người làm giỏi có thể mô tả cách mình làm thành các bước và tiêu chí rõ ràng.
4. **Hậu quả sai sót kiểm soát được:** khi làm sai, có thể phát hiện và sửa lại trước khi gây thiệt hại lớn.
5. **Dữ liệu sẵn có và đáng tin:** thông tin agent cần đã có ở dạng đọc được, được cập nhật đều đặn.

### 4.2. Đánh giá theo tần suất và rủi ro

Cách đơn giản để sắp xếp ưu tiên là xét hai yếu tố: **tần suất** (việc lặp lại nhiều hay ít) và **rủi ro** (sai thì hậu quả lớn hay nhỏ).

- **Tần suất cao, rủi ro thấp:** nên bắt đầu ở đây. Ví dụ nhắc lịch hẹn, trả lời câu hỏi thường gặp, tổng hợp báo cáo định kỳ.
- **Tần suất cao, rủi ro cao:** giao cho agent ở mức trợ lý, con người duyệt trước khi thực hiện. Ví dụ soạn báo giá, trả lời khiếu nại.
- **Tần suất thấp, rủi ro thấp:** có thể dùng AI hỏi đáp khi cần, chưa cần xây agent.
- **Tần suất thấp, rủi ro cao:** giữ cho con người làm. Ví dụ quyết định đền bù lớn, xử lý tranh chấp.

> 📌 **Quan trọng:** Các việc liên quan đến **tiền, sức khỏe, pháp lý** và **quyết định về con người** (tuyển dụng, kỷ luật, đánh giá) luôn cần con người quyết định cuối cùng. Agent chỉ hỗ trợ chuẩn bị.

### 4.3. Ước tính lợi ích

Trước khi đầu tư, nên ước tính lợi ích một cách đơn giản:

- **Thời gian tiết kiệm** = số lần thực hiện mỗi tháng × thời gian mỗi lần × tỷ lệ phần việc agent đảm nhận.
- **Chi phí** = chi phí sử dụng AI và công cụ + thời gian người giám sát, kiểm tra + thời gian thiết lập ban đầu.
- **Lợi ích khác:** phản hồi khách nhanh hơn, ít bỏ sót, làm được ngoài giờ, nhân viên tập trung vào việc cần chuyên môn.

Ví dụ, bộ phận chăm sóc khách hàng nhận 1.200 câu hỏi mỗi tháng, mỗi câu mất 3 phút; nếu agent trả lời được 60% số câu hỏi thường gặp, thời gian tiết kiệm khoảng 36 giờ mỗi tháng, chưa trừ thời gian kiểm tra.

### 4.4. Lộ trình triển khai

Một công việc nên được đưa vào agent theo lộ trình ba bước, tương ứng ba mức tự chủ ở chương 2: bắt đầu ở mức **trợ lý** (agent chuẩn bị, người thực hiện), chuyển sang **bán tự động** khi tỷ lệ đúng đã ổn định, và chỉ lên **tự động trong phạm vi** khi đã có số liệu chứng minh qua nhiều tuần vận hành.

> 💡 **Ghi nhớ:** Chọn việc **lặp lại nhiều, rủi ro thấp, quy tắc rõ** để bắt đầu. Đo lường trước khi mở rộng.

### 4.5. Bài thực hành: chọn việc cho hồ sơ thiết kế agent

@GV Mỗi học viên liệt kê ba công việc lặp lại trong công việc của mình, đánh giá theo năm tiêu chí ở mục 4.1 và hai yếu tố tần suất, rủi ro ở mục 4.2, rồi chọn một việc và ước tính lợi ích theo mục 4.3. Kết quả là **mục 1** của hồ sơ thiết kế agent (Phụ lục 1).
@HV Liệt kê ba công việc lặp lại trong công việc của bạn. Đánh giá từng việc theo năm tiêu chí ở mục 4.1 và hai yếu tố tần suất, rủi ro ở mục 4.2. Chọn một việc và ước tính lợi ích theo mục 4.3. Kết quả là **mục 1** của hồ sơ thiết kế agent (Phụ lục 1).

## CHƯƠNG 5: VIẾT BẢN HƯỚNG DẪN CHO AGENT

### 5.1. Vai trò của bản hướng dẫn

Bản hướng dẫn (trong doanh nghiệp thường gọi là **SOP**, quy trình thao tác chuẩn) là văn bản agent đọc mỗi lần làm việc. Agent không biết gì về doanh nghiệp ngoài những gì được viết ở đây và trong dữ liệu được cung cấp. Bản hướng dẫn vì vậy đóng vai trò như **bản mô tả công việc, quy trình và nội quy** gộp lại.

Bản hướng dẫn được viết bằng ngôn ngữ thông thường, không cần câu lệnh kỹ thuật. Người viết tốt nhất là người hiểu rõ công việc nhất.

### 5.2. Cấu trúc bản hướng dẫn

Một bản hướng dẫn đầy đủ gồm tám mục:

1. **Vai trò và mục tiêu:** agent đóng vai gì, làm xong thì có kết quả gì. Ví dụ: "Bạn là trợ lý chăm sóc khách hàng. Mục tiêu: mọi câu hỏi của khách trong ngày được trả lời hoặc chuyển đúng người."
2. **Bối cảnh:** thông tin nền agent cần biết: doanh nghiệp làm gì, khách hàng là ai, giọng văn mong muốn.
3. **Thời điểm và phạm vi:** làm lúc nào, xử lý những gì, không xử lý những gì.
4. **Các bước thực hiện:** đánh số theo thứ tự, ghi rõ công cụ dùng ở mỗi bước.
5. **Tiêu chuẩn đầu ra:** kết quả tốt trông như thế nào: độ dài, định dạng, cách xưng hô, nội dung bắt buộc. Nên kèm một **mẫu kết quả** đạt chuẩn.
6. **Điều cấm:** những việc tuyệt đối không làm, kèm **lý do** và **cách làm thay thế**.
7. **Xử lý ngoại lệ:** khi thiếu thông tin, gặp tình huống lạ hoặc công cụ báo lỗi thì dừng hay làm tiếp, báo ai, báo thế nào.
8. **Báo cáo:** sau mỗi lần làm, ghi lại những gì và ở đâu.

### 5.3. Nguyên tắc viết

- **Cụ thể, đo được:** thay "trả lời ngắn gọn, lịch sự" bằng "trả lời không quá 3 câu, xưng em, gọi khách là anh/chị".
- **Nêu lý do:** "Không hứa thời gian giao hàng, vì thời gian phụ thuộc đơn vị vận chuyển." Khi biết lý do, agent xử lý tốt hơn các trường hợp tương tự chưa được dặn.
- **Dặn điều nên làm, không chỉ điều cấm:** "Khi khách hỏi giảm giá, ghi nhận và chuyển quản lý" rõ hơn "Không tự giảm giá".
- **Không mâu thuẫn:** tránh vừa yêu cầu "trả lời ngay" vừa yêu cầu "chờ duyệt". Nếu có thứ tự ưu tiên giữa các quy tắc, nói rõ quy tắc nào thắng.
- **Đặt tên và phiên bản:** ghi ngày hiệu lực; mỗi lần sửa ghi lại đã sửa gì để theo dõi.

> 💡 **Ghi nhớ:** Hãy viết như đang bàn giao công việc cho **một người giỏi nhưng chưa từng làm ở doanh nghiệp của bạn**. Điều gì người đó có thể hỏi lại, hãy viết sẵn câu trả lời.

### 5.4. Kiểm thử bản hướng dẫn

Trước khi dùng, bản hướng dẫn cần được kiểm thử theo ba cách:

- **Đọc soát bởi người ngoài:** nhờ một đồng nghiệp không làm việc này đọc và gạch chân chỗ phải đoán.
- **Cho AI đóng vai người mới:** đưa bản hướng dẫn vào Claude.ai và yêu cầu: "Hãy đóng vai nhân viên mới, đọc hướng dẫn này và liệt kê những chỗ chưa rõ." Mỗi câu hỏi nhận được là một chỗ cần bổ sung.
- **Chạy thử với tình huống mẫu:** chuẩn bị 5 đến 10 tình huống, gồm cả tình huống bình thường và tình huống khó, rồi xem agent xử lý có đúng mong đợi không.

### 5.5. Bài thực hành: viết bản hướng dẫn

@GV Học viên viết bản hướng dẫn tám mục cho công việc đã chọn ở chương 4, sau đó kiểm thử bằng cách cho Claude.ai đóng vai người mới và chỉnh sửa theo các câu hỏi nhận được. Giảng viên chọn hai bài ở hai ngành khác nhau để phân tích trước lớp. Kết quả là **mục 2** của hồ sơ thiết kế agent.
@HV Viết bản hướng dẫn tám mục cho công việc bạn đã chọn ở chương 4, theo mẫu ở Phụ lục 2. Kiểm thử bằng cách cho Claude.ai đóng vai người mới như ở mục 5.4 và chỉnh sửa theo các câu hỏi nhận được. Kết quả là **mục 2** của hồ sơ thiết kế agent.

## CHƯƠNG 6: CÔNG CỤ, KẾT NỐI VÀ DỮ LIỆU

### 6.1. Công cụ của agent

**Công cụ** là những hành động cụ thể agent được phép thực hiện, mỗi công cụ làm một việc: đọc hộp thư, tìm trong bảng tính, gửi tin nhắn, tạo tài liệu. Có thể hình dung mỗi công cụ là một **nút bấm** agent được phép bấm. Mô hình AI tự quyết định khi nào bấm nút nào, nhưng chỉ bấm được những nút đã được cấp.

Theo mức độ tác động, công cụ chia làm ba nhóm:

- **Chỉ đọc:** xem email, tra bảng giá, đọc lịch hẹn. Rủi ro thấp, chủ yếu liên quan đến việc lộ thông tin.
- **Ghi nội bộ:** cập nhật bảng tính, tạo bản nháp, ghi sổ. Rủi ro trung bình, thường sửa lại được.
- **Tác động ra bên ngoài:** gửi email cho khách, đăng bài, thay đổi đơn hàng, xóa dữ liệu, thanh toán. Rủi ro cao vì khó hoặc không thể rút lại.

### 6.2. Kết nối với phần mềm doanh nghiệp

Để agent dùng được email, lịch, bảng tính hay phần mềm bán hàng, cần có **kết nối** giữa agent và phần mềm đó. Kết nối thường được thực hiện qua **API**, có thể hiểu là "cửa giao dịch" mà phần mềm mở ra để chương trình khác gửi yêu cầu và nhận kết quả theo quy định. Nhiều nền tảng AI hiện nay cung cấp sẵn **trình kết nối** (connector) với các dịch vụ phổ biến, người dùng chỉ cần đăng nhập và cấp quyền.

Khi cấp quyền cho một kết nối, cần đọc kỹ quyền được yêu cầu: chỉ đọc hay được ghi, được gửi, được xóa; áp dụng cho một thư mục hay toàn bộ tài khoản. Nên tạo **tài khoản riêng cho agent** thay vì dùng tài khoản cá nhân của nhân viên, để dễ giới hạn quyền và theo dõi hoạt động.

> 📌 **Quan trọng:** Nguyên tắc **quyền tối thiểu**: chỉ cấp đúng công cụ và đúng phạm vi cần cho công việc. Agent nhắc lịch cần xem lịch và gửi tin nhắc, không cần quyền xóa lịch hay đọc hồ sơ bệnh án.

### 6.3. Chất lượng dữ liệu đầu vào

Agent chỉ làm đúng khi dữ liệu đúng. Bảng giá cũ dẫn đến báo giá sai; danh sách khách chưa cập nhật dẫn đến nhắc nhầm người. Trước khi giao việc, cần xác định rõ: dữ liệu lấy từ đâu, ai cập nhật, cập nhật khi nào, và agent làm gì nếu dữ liệu chưa được cập nhật. Dữ liệu nên được tổ chức gọn gàng, có cột và tên gọi thống nhất, để agent đọc chính xác.

### 6.4. Quy tắc xử lý dữ liệu

Bản hướng dẫn cần có ba nhóm quy tắc về dữ liệu:

1. **Lọc:** thông tin nào cần xử lý, thông tin nào bỏ qua. Ví dụ: xử lý email của khách hỏi về đơn hàng, bỏ qua email quảng cáo.
2. **Ưu tiên:** khi có nhiều việc cùng lúc, việc nào làm trước. Ví dụ: khiếu nại giao sai hàng được xử lý trước câu hỏi về giá.
3. **Giới hạn:** mỗi lần làm tối đa bao nhiêu việc; vượt ngưỡng hoặc gặp số liệu bất thường thì dừng và báo người.

Giới hạn hoạt động như **cầu chì**: khi có sự cố, công việc dừng lại trước khi gây thiệt hại lớn. Ngưỡng hợp lý thường được đặt dựa trên mức bình thường của doanh nghiệp, ví dụ gấp ba đến năm lần số lượng trung bình mỗi ngày.

> ⚠️ **An toàn:** Khi gặp số liệu **bất thường** (quá nhiều, quá ít, quá lớn so với thường lệ), agent phải dừng và báo người, không tự giải thích rồi làm tiếp.

@GV{
@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 2

#### A. Trắc nghiệm

Câu 1. Công việc nào nên ưu tiên giao cho agent trước?
  A. Tần suất thấp, rủi ro cao
  B. Tần suất cao, rủi ro thấp
  C. Tần suất thấp, rủi ro thấp
  D. Mọi việc như nhau

Câu 2. Mục nào giúp agent xử lý tốt các trường hợp chưa được dặn?
  A. Ghi lý do cho các quy tắc
  B. Viết hướng dẫn thật dài
  C. Dùng chữ in hoa
  D. Bỏ phần điều cấm

Câu 3. Cách kiểm thử bản hướng dẫn KHÔNG bao gồm:
  A. Nhờ người ngoài đọc soát
  B. Cho AI đóng vai người mới
  C. Chạy thử với tình huống mẫu
  D. Cho agent chạy thật với khách hàng ngay

Câu 4. Công cụ nào thuộc nhóm rủi ro cao?
  A. Tra bảng giá
  B. Tạo bản nháp
  C. Gửi email cho khách hàng
  D. Đọc lịch hẹn

Câu 5. Nguyên tắc quyền tối thiểu nghĩa là:
  A. Cấp mọi quyền cho tiện
  B. Chỉ cấp đúng công cụ và phạm vi cần cho việc
  C. Không cấp công cụ nào
  D. Dùng tài khoản của giám đốc

Câu 6. Giới hạn số việc mỗi lần làm có tác dụng:
  A. Làm agent chạy nhanh hơn
  B. Dừng công việc khi có bất thường, trước khi gây thiệt hại lớn
  C. Tiết kiệm giấy
  D. Thay thế bản hướng dẫn

**Đáp án:** 1 – B; 2 – A; 3 – D; 4 – C; 5 – B; 6 – B

#### B. Câu hỏi tự luận

1. Trình bày năm tiêu chí chọn việc và áp dụng để đánh giá một công việc trong ngành của anh/chị.
2. Nêu tám mục của bản hướng dẫn và các nguyên tắc viết.
3. Giải thích nguyên tắc quyền tối thiểu và lý do nên tạo tài khoản riêng cho agent.

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 2

- Trả lời đúng từ 5/6 câu trắc nghiệm trở lên.
- Hoàn thành mục 1 và mục 2 của hồ sơ thiết kế agent.
@}
@HV{
#### Tự kiểm tra Phần 2

Câu 5. Công việc nào nên ưu tiên giao cho agent trước?
  A. Tần suất thấp, rủi ro cao
  B. Tần suất cao, rủi ro thấp
  C. Tần suất thấp, rủi ro thấp
  D. Mọi việc như nhau

Câu 6. Cách kiểm thử bản hướng dẫn KHÔNG bao gồm:
  A. Nhờ người ngoài đọc soát
  B. Cho AI đóng vai người mới
  C. Chạy thử với tình huống mẫu
  D. Cho agent chạy thật với khách hàng ngay

Câu 7. Nguyên tắc quyền tối thiểu nghĩa là:
  A. Cấp mọi quyền cho tiện
  B. Chỉ cấp đúng công cụ và phạm vi cần cho việc
  C. Không cấp công cụ nào
  D. Dùng tài khoản của giám đốc

Câu 8. Gặp số liệu bất thường so với thường lệ, agent nên:
  A. Xử lý hết như bình thường
  B. Tự giải thích rồi làm tiếp
  C. Dừng và báo người
  D. Xóa dữ liệu bất thường
@}
