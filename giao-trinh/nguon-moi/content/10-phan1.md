@PART PHẦN 1: NỀN TẢNG VỀ AI VÀ AI AGENT|AI HOẠT ĐỘNG THẾ NÀO, AGENT LÀ GÌ, GỒM NHỮNG GÌ

@GV{
- **Thời lượng:** 3 buổi, 6 tiết
- **Hình thức:** giảng giải, trình diễn trên Claude.ai, thảo luận
- **Chuẩn bị của giảng viên:** máy chiếu, tài khoản Claude.ai, một vài câu hỏi mẫu để trình diễn điểm mạnh và giới hạn của AI

@SEC 🎯 MỤC TIÊU

Sau khi học xong Phần 1, học viên có thể:

- Giải thích bằng lời thường cách một mô hình ngôn ngữ tạo ra câu trả lời, nêu được điểm mạnh và các giới hạn chính.
- Phân biệt AI hỏi đáp, tự động hóa theo quy tắc và AI Agent; nhận biết các mức độ tự chủ của agent.
- Mô tả sáu thành phần cấu tạo nên một agent và vai trò của từng thành phần.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung |
| --- | --- |
| 1 – 2 | Chương 1: AI tạo sinh và mô hình ngôn ngữ |
| 3 – 4 | Chương 2: AI Agent là gì |
| 5 – 6 | Chương 3: Cấu tạo của một agent; ôn tập Phần 1 |
@}
@HV{
Phần này cung cấp nền tảng cho toàn khóa học. Trước khi giao việc cho AI, cần hiểu AI thực chất làm được gì và không làm được gì. Từ đó, bạn sẽ thấy vì sao agent khác với việc hỏi đáp AI thông thường, và một agent cần những thành phần nào để làm việc được.

Sau phần này, bạn có thể:

- Giải thích bằng lời thường cách AI tạo ra câu trả lời, và các giới hạn chính của nó.
- Phân biệt AI hỏi đáp, tự động hóa theo quy tắc và AI Agent.
- Kể tên sáu thành phần của một agent và vai trò của từng thành phần.

Phần gồm ba chương: **Chương 1** giới thiệu AI tạo sinh và mô hình ngôn ngữ; **Chương 2** định nghĩa AI Agent và các mức độ tự chủ; **Chương 3** trình bày cấu tạo của một agent và chi phí vận hành.
@}

## CHƯƠNG 1: AI TẠO SINH VÀ MÔ HÌNH NGÔN NGỮ

### 1.1. AI tạo sinh là gì

**AI tạo sinh** (generative AI) là loại trí tuệ nhân tạo có khả năng tạo ra nội dung mới: văn bản, hình ảnh, âm thanh. Trong công việc văn phòng và kinh doanh, loại được dùng nhiều nhất là **mô hình ngôn ngữ lớn** (Large Language Model, viết tắt LLM), chuyên đọc hiểu và viết văn bản. Claude, ChatGPT, Gemini là những ví dụ về sản phẩm được xây dựng trên mô hình ngôn ngữ lớn.

Mô hình được tạo ra bằng cách cho máy "đọc" một khối lượng văn bản khổng lồ: sách, bài báo, trang web, tài liệu kỹ thuật. Qua quá trình này, mô hình học được cách ngôn ngữ vận hành: từ nào thường đi với từ nào, câu hỏi nào thường có kiểu trả lời nào, một bức thư trang trọng khác một tin nhắn thân mật ra sao.

### 1.2. Mô hình tạo ra câu trả lời như thế nào

Về bản chất, mô hình ngôn ngữ làm một việc: **dự đoán phần chữ tiếp theo hợp lý nhất** dựa trên những gì đã có. Khi nhận câu hỏi, mô hình viết câu trả lời từng chút một, mỗi bước chọn phần chữ phù hợp nhất với câu hỏi và với phần đã viết trước đó.

Vì học từ rất nhiều văn bản, cách dự đoán này cho kết quả đáng kinh ngạc: mô hình có thể tóm tắt, dịch, viết thư, phân loại, lập kế hoạch và lập luận ở mức khá tốt. Nhưng cũng chính vì cách hoạt động này, mô hình **không "tra cứu sự thật"** như một cơ sở dữ liệu. Mô hình tạo ra câu trả lời nghe hợp lý, và phần lớn trường hợp câu trả lời đó đúng, nhưng không phải lúc nào cũng đúng.

Mô hình làm việc với những gì nằm trong **ngữ cảnh**: câu hỏi, lời dặn, tài liệu được đưa vào trong cuộc trò chuyện. Ngữ cảnh càng đầy đủ và rõ ràng, câu trả lời càng sát với yêu cầu. Đây là lý do vì sao, ở các chương sau, việc viết bản hướng dẫn cho agent lại quan trọng đến vậy.

### 1.3. Điểm mạnh

- **Hiểu ngôn ngữ tự nhiên:** đọc được email, tin nhắn, biên bản viết theo nhiều cách khác nhau, kể cả khi viết không chuẩn.
- **Xử lý nhanh, không mệt:** đọc hàng trăm văn bản trong vài phút, làm việc ngoài giờ.
- **Linh hoạt:** cùng một mô hình có thể tóm tắt, phân loại, soạn thảo, trả lời câu hỏi, chỉ cần thay đổi lời dặn.
- **Làm theo hướng dẫn:** khi được dặn rõ về cách xưng hô, độ dài, định dạng, mô hình thường tuân thủ tốt.

### 1.4. Các giới hạn cần biết

- **Có thể "bịa" thông tin:** khi thiếu dữ liệu, mô hình có thể đưa ra con số, tên người, điều khoản nghe rất hợp lý nhưng không có thật. Hiện tượng này thường được gọi là "ảo giác" (hallucination).
- **Kiến thức có giới hạn thời gian:** mô hình chỉ biết những gì có trong dữ liệu được học đến một thời điểm nhất định; không tự biết giá hôm nay, chính sách mới của công ty bạn, trừ khi được cung cấp.
- **Không tự nhớ giữa các lần làm việc:** mỗi cuộc trò chuyện mới bắt đầu gần như từ đầu, trừ khi hệ thống được thiết kế để lưu và đưa lại thông tin.
- **Kết quả không hoàn toàn giống nhau:** cùng một câu hỏi, hai lần trả lời có thể khác nhau về câu chữ, đôi khi khác cả nội dung.
- **Có thể hiểu sai ý:** lời dặn mơ hồ dẫn đến cách hiểu khác với ý người dặn.

> ⚠️ **An toàn:** Không dùng câu trả lời của AI làm căn cứ duy nhất cho quyết định về tiền, sức khỏe, pháp lý hay nhân sự. Thông tin quan trọng luôn phải được người có chuyên môn kiểm tra lại.

### 1.5. Hệ quả đối với việc giao việc cho AI

Từ những đặc điểm trên có thể rút ra ba nguyên tắc nền tảng, sẽ được triển khai trong suốt khóa học:

1. **Cung cấp đủ thông tin:** đưa cho AI dữ liệu đúng và mới nhất thay vì để AI tự đoán.
2. **Dặn rõ ràng:** mô tả cụ thể việc cần làm, cách làm và kết quả mong muốn.
3. **Kiểm tra kết quả:** có cơ chế để người kiểm tra, nhất là với những việc có hậu quả lớn.

> 💡 **Ghi nhớ:** AI rất giỏi **xử lý ngôn ngữ**, nhưng không phải nguồn **sự thật tuyệt đối**. Giao việc cho AI hiệu quả là biết tận dụng điểm mạnh và kiểm soát điểm yếu.

@GV > **Gợi ý giảng dạy:** Trình diễn trên Claude.ai một câu hỏi về thông tin nội bộ mà AI không thể biết (ví dụ chính sách đổi trả của một cửa hàng giả định), để học viên thấy AI vẫn có thể trả lời "nghe rất hợp lý". Sau đó đưa chính sách thật vào ngữ cảnh và hỏi lại, để thấy vai trò của việc cung cấp thông tin.

## CHƯƠNG 2: AI AGENT LÀ GÌ

### 2.1. Định nghĩa

**Tác tử AI (AI Agent)** là một hệ thống trong đó mô hình AI được giao **một mục tiêu**, được cấp **công cụ** để tác động lên thế giới bên ngoài, và **tự quyết định các bước tiếp theo** cho đến khi hoàn thành mục tiêu hoặc gặp tình huống phải chuyển cho con người.

Ba yếu tố phân biệt agent với việc hỏi đáp AI thông thường:

- **Có mục tiêu:** agent được giao một việc cần hoàn thành, không chỉ một câu hỏi cần trả lời.
- **Có hành động:** agent dùng công cụ để làm việc thật: đọc email, ghi bảng tính, gửi tin nhắn, tạo báo cáo.
- **Có tự chủ:** agent tự xem xét tình hình và quyết định bước làm tiếp theo, thay vì đi theo một kịch bản cố định.

Có thể hình dung agent như một **nhân viên mới**: được giao nhiệm vụ, được cấp đồ nghề, làm theo bản mô tả công việc, tự xử lý những việc trong phạm vi được giao và báo cáo cấp trên khi gặp việc vượt quyền.

### 2.2. Phân biệt ba cách tự động hóa công việc

@GV{
| Tiêu chí | AI hỏi đáp | Tự động hóa theo quy tắc | AI Agent |
| --- | --- | --- | --- |
| Cách làm việc | Trả lời một yêu cầu rồi dừng | Chạy một chuỗi bước cố định | Tự chọn bước theo tình hình |
| Hiểu nội dung | Có | Không | Có |
| Tự hành động | Không | Có | Có |
| Xử lý tình huống mới | Trả lời được, không làm được | Không xử lý được | Xử lý trong phạm vi cho phép |
| Ví dụ | Soạn một thư trả lời khách | Gửi tin nhắc cố định lúc 8 giờ | Đọc tin của khách, trả lời hoặc chuyển người phụ trách |
@}
@HV{
- **AI hỏi đáp** (chatbot): người hỏi, AI trả lời rồi dừng. AI hiểu nội dung nhưng không tự làm gì; muốn dùng kết quả, người phải tự chép, tự gửi.
- **Tự động hóa theo quy tắc**: phần mềm chạy một chuỗi bước cố định, ví dụ đúng 8 giờ gửi một tin nhắc giống nhau cho mọi khách. Làm đều đặn nhưng không hiểu nội dung, gặp tình huống ngoài quy tắc thì không xử lý được.
- **AI Agent**: vừa hiểu nội dung vừa tự hành động. Ví dụ, agent đọc từng tin nhắn của khách, trả lời câu hỏi thường gặp, chuyển khiếu nại cho người phụ trách và cuối ngày báo cáo lại.
@}

Ba cách này không loại trừ nhau. Trong thực tế, doanh nghiệp thường kết hợp: những bước cố định, không cần hiểu nội dung thì dùng tự động hóa theo quy tắc vì rẻ và ổn định; những bước cần đọc hiểu, phân loại, soạn thảo thì giao cho agent.

### 2.3. Vòng làm việc của agent

Mỗi lần được kích hoạt, agent lặp lại một vòng gồm bốn bước:

1. **Quan sát:** đọc mục tiêu, lời dặn và tình hình hiện tại (email mới, danh sách đơn hàng, lịch hẹn).
2. **Suy xét:** quyết định việc cần làm tiếp theo.
3. **Hành động:** dùng một công cụ để thực hiện việc đó.
4. **Đánh giá:** xem kết quả của hành động, rồi quay lại bước 1.

Vòng lặp kết thúc khi mục tiêu hoàn thành, khi gặp giới hạn được đặt ra, hoặc khi gặp tình huống phải báo người. Cuối cùng, agent ghi lại những gì đã làm.

### 2.4. Các mức độ tự chủ

Không phải agent nào cũng tự làm mọi việc. Có thể chia thành ba mức, và doanh nghiệp nên đi dần từ mức thấp lên mức cao:

- **Mức 1, trợ lý:** agent chuẩn bị, con người thực hiện. Ví dụ agent soạn sẵn thư trả lời, nhân viên đọc rồi tự bấm gửi.
- **Mức 2, bán tự động:** agent tự làm những việc ít rủi ro, những việc quan trọng thì chờ con người duyệt.
- **Mức 3, tự động trong phạm vi:** agent tự làm toàn bộ một quy trình đã được kiểm chứng, con người theo dõi qua báo cáo và xử lý ngoại lệ.

> 💡 **Ghi nhớ:** AI hỏi đáp thì **nói**, tự động hóa theo quy tắc thì **lặp lại**, agent thì **làm việc**. Mức độ tự chủ nên tăng dần theo mức độ tin cậy đã được kiểm chứng.

### 2.5. Agent trong các lĩnh vực

Ứng dụng của agent không giới hạn ở ngành công nghệ. Những nhóm việc phổ biến ở hầu hết doanh nghiệp gồm: **chăm sóc khách hàng** (trả lời câu hỏi thường gặp, phân loại yêu cầu), **hành chính** (nhắc lịch, tổng hợp biên bản, sắp xếp hồ sơ), **kinh doanh** (theo dõi đơn hàng, soạn báo giá theo bảng giá có sẵn), **kế toán** (đối chiếu chứng từ, đánh dấu sai lệch), **nhân sự** (sàng lọc hồ sơ theo tiêu chí rõ ràng, gửi lịch phỏng vấn), **sản xuất** (tổng hợp báo cáo ca, phát hiện số liệu bất thường).

@GV > **Gợi ý giảng dạy:** Đề nghị mỗi học viên nêu một việc lặp lại trong công việc của mình, rồi cả lớp cùng xếp việc đó vào ba cách tự động hóa ở mục 2.2. Danh sách này sẽ là nguồn ví dụ cho cả khóa.

## CHƯƠNG 3: CẤU TẠO CỦA MỘT AGENT

### 3.1. Sáu thành phần

Một agent hoàn chỉnh gồm sáu thành phần. Người dùng không cần biết cách xây dựng từng thành phần về mặt kỹ thuật, nhưng cần hiểu vai trò của chúng để thiết kế và giám sát agent.

1. **Mô hình AI (bộ não):** phần đọc hiểu, suy xét và viết. Mô hình càng mạnh thì xử lý tình huống phức tạp càng tốt, nhưng chi phí thường cao hơn.
2. **Bản hướng dẫn:** văn bản mô tả mục tiêu, các bước, quy tắc, điều cấm và cách báo cáo. Đây là thành phần quyết định agent làm **đúng ý** hay không.
3. **Công cụ:** những hành động agent được phép thực hiện, như đọc hộp thư, tra bảng giá, ghi bảng tính, gửi tin nhắn. Không có công cụ, agent chỉ nói được mà không làm được.
4. **Dữ liệu và bộ nhớ:** thông tin agent được đọc để làm việc (bảng giá, danh sách khách, quy định) và nơi agent ghi lại những gì đã làm để lần sau tra cứu.
5. **Cơ chế kích hoạt:** điều khiến agent bắt đầu làm việc: theo lịch (mỗi sáng 8 giờ), theo sự kiện (có email mới, có đơn hàng mới) hoặc khi được người gọi.
6. **Môi trường và quyền hạn:** agent chạy ở đâu, được truy cập những tài khoản và dữ liệu nào, được phép làm gì, cấm làm gì.

> 💡 **Ghi nhớ:** Người không chuyên công nghệ vẫn làm chủ được hai thành phần quan trọng nhất: **bản hướng dẫn** và **quyền hạn**. Phần lớn sai sót của agent bắt nguồn từ hai thành phần này.

### 3.2. Ngữ cảnh: những gì agent "nhìn thấy"

Mỗi lần làm việc, mô hình chỉ biết những gì được đưa vào ngữ cảnh: bản hướng dẫn, dữ liệu được đọc, kết quả của các công cụ đã dùng. Ngữ cảnh có giới hạn về độ dài. Vì vậy, bản hướng dẫn cần **ngắn gọn, đúng trọng tâm**, và dữ liệu đưa vào cần **đúng phần cần thiết**, tránh đưa cả kho tài liệu khiến agent bị nhiễu.

Bộ nhớ của agent không giống trí nhớ con người. Agent chỉ "nhớ" những gì được ghi lại ở nơi lưu trữ và được đọc lại ở lần làm việc sau, ví dụ một bảng ghi các đơn đã xử lý. Thiết kế nơi ghi chép này là việc cần làm từ đầu.

### 3.3. Một agent hoạt động ra sao: ví dụ tổng hợp

Một phòng khám dùng agent nhắc lịch hẹn. **Kích hoạt:** mỗi ngày lúc 16 giờ. **Dữ liệu:** danh sách lịch hẹn ngày mai, chỉ gồm tên, giờ hẹn và số điện thoại. **Hướng dẫn:** gửi tin nhắc theo mẫu đã duyệt, không nêu thông tin bệnh án, bệnh nhân không có số điện thoại thì ghi lại để lễ tân gọi. **Công cụ:** xem lịch hẹn, gửi tin nhắn, ghi sổ. **Quyền hạn:** chỉ xem lịch hẹn, không xem hồ sơ bệnh án, không sửa hay hủy lịch. Cuối mỗi lần chạy, agent ghi lại số tin đã gửi và các trường hợp cần lễ tân xử lý.

Qua ví dụ này có thể thấy: phần "thông minh" của agent đến từ mô hình, nhưng phần "đúng đắn và an toàn" đến từ cách con người thiết kế hướng dẫn, dữ liệu và quyền hạn.

### 3.4. Chi phí vận hành

Agent có chi phí theo mức sử dụng: mỗi lần mô hình đọc và viết đều phát sinh chi phí, tính theo lượng văn bản xử lý. Ngoài ra còn chi phí công cụ, dịch vụ kết nối và thời gian người giám sát. Khi thiết kế, cần cân nhắc: chọn mô hình vừa đủ cho độ khó của việc, chỉ đưa vào ngữ cảnh những dữ liệu cần thiết, và đặt giới hạn số lần chạy để tránh chi phí tăng ngoài dự kiến.

@GV{
@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 1

#### A. Trắc nghiệm

Câu 1. Mô hình ngôn ngữ lớn tạo ra câu trả lời bằng cách:
  A. Tra cứu trong một cơ sở dữ liệu sự thật
  B. Dự đoán phần chữ tiếp theo hợp lý nhất
  C. Sao chép nguyên văn từ internet
  D. Hỏi ý kiến chuyên gia

Câu 2. "Ảo giác" (hallucination) của AI là hiện tượng:
  A. AI từ chối trả lời
  B. AI trả lời chậm
  C. AI đưa ra thông tin nghe hợp lý nhưng không có thật
  D. AI không hiểu tiếng Việt

Câu 3. Yếu tố nào KHÔNG phải đặc điểm phân biệt agent với AI hỏi đáp?
  A. Có mục tiêu
  B. Có hành động qua công cụ
  C. Có tự chủ chọn bước tiếp theo
  D. Trả lời bằng ngôn ngữ tự nhiên

Câu 4. Thứ tự vòng làm việc của agent là:
  A. Quan sát, suy xét, hành động, đánh giá
  B. Hành động, quan sát, đánh giá, suy xét
  C. Suy xét, hành động, quan sát, báo cáo
  D. Không có thứ tự cố định

Câu 5. Ở mức tự chủ "trợ lý", agent:
  A. Tự làm toàn bộ quy trình
  B. Chuẩn bị, con người thực hiện
  C. Tự duyệt các việc quan trọng
  D. Không được dùng công cụ

Câu 6. Hai thành phần người không chuyên công nghệ làm chủ được và quyết định phần lớn sai sót là:
  A. Mô hình AI và môi trường chạy
  B. Bản hướng dẫn và quyền hạn
  C. Cơ chế kích hoạt và chi phí
  D. Máy chủ và đường truyền

**Đáp án:** 1 – B; 2 – C; 3 – D; 4 – A; 5 – B; 6 – B

#### B. Câu hỏi tự luận

1. Nêu ba giới hạn của mô hình ngôn ngữ và hệ quả của mỗi giới hạn khi giao việc cho AI.
2. So sánh AI hỏi đáp, tự động hóa theo quy tắc và AI Agent qua một công việc cụ thể trong ngành của anh/chị.
3. Mô tả sáu thành phần của một agent cho một công việc anh/chị chọn.

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 1

- Trả lời đúng từ 5/6 câu trắc nghiệm trở lên.
- Giải thích được bằng lời của mình khái niệm agent, các giới hạn của AI và sáu thành phần của agent.
@}
@HV{
#### Tự kiểm tra Phần 1

Câu 1. Mô hình ngôn ngữ lớn tạo ra câu trả lời bằng cách:
  A. Tra cứu trong một cơ sở dữ liệu sự thật
  B. Dự đoán phần chữ tiếp theo hợp lý nhất
  C. Sao chép nguyên văn từ internet
  D. Hỏi ý kiến chuyên gia

Câu 2. "Ảo giác" (hallucination) của AI là hiện tượng:
  A. AI từ chối trả lời
  B. AI trả lời chậm
  C. AI đưa ra thông tin nghe hợp lý nhưng không có thật
  D. AI không hiểu tiếng Việt

Câu 3. Thứ tự vòng làm việc của agent là:
  A. Quan sát, suy xét, hành động, đánh giá
  B. Hành động, quan sát, đánh giá, suy xét
  C. Suy xét, hành động, quan sát, báo cáo
  D. Không có thứ tự cố định

Câu 4. Hai thành phần người không chuyên công nghệ làm chủ được và quyết định phần lớn sai sót là:
  A. Mô hình AI và môi trường chạy
  B. Bản hướng dẫn và quyền hạn
  C. Cơ chế kích hoạt và chi phí
  D. Máy chủ và đường truyền
@}
