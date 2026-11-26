@PART PHẦN 1: HIỂU ĐÚNG VỀ AI AGENT|BIẾT AGENT LÀ GÌ, GỒM NHỮNG GÌ, DÙNG KHI NÀO

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** giảng giải ngắn, trình diễn trên Claude.ai, thảo luận nhóm, thực hành cá nhân
- **Chuẩn bị của giảng viên:** máy chiếu, tài khoản Claude.ai, 3 tin nhắn khách mẫu, giấy khổ lớn
- **Áp dụng:** bắt buộc với tất cả học viên

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 1, học viên có thể:

- Phân biệt chatbot, tự động hóa theo lịch và AI Agent; nêu được ví dụ cho từng loại trong công việc của mình.
- Gọi đúng tên và nêu vai trò của bốn mảnh ghép tạo nên một agent.
- Mô tả vòng làm việc của agent: đọc, chọn, bấm, xem kết quả.
- Dùng 4 câu hỏi lựa chọn để quyết định một công việc nên giao cho agent, cho tự động hóa thông thường, hay kết hợp cả hai.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Hoạt động chính |
| --- | --- | --- |
| 1 – 2 | Chương 1: AI Agent là gì? | Trình diễn chatbot và agent, phân loại 7 tình huống |
| 3 – 4 | Chương 2: Bốn mảnh ghép của một agent | Đóng vai "nhân viên mới", vẽ sơ đồ 4 mảnh |
| 5 – 6 | Chương 3: Khi nào cần agent, khi nào không | Bài tập chia cột, trắc nghiệm cuối phần |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 1: AI AGENT LÀ GÌ? (2 tiết)

### 1.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Hỏi: "Bạn đã nhờ AI làm việc gì trong tuần qua?" | Mỗi người kể một việc |
| Giảng giải | 25 phút | Trình bày khái niệm, bảng so sánh ba loại AI | Ghi chép, đặt câu hỏi |
| Trình diễn | 10 phút | Làm mẫu trên Claude.ai: hỏi đáp và giao việc nhiều bước | Quan sát sự khác nhau |
| Thực hành nhóm | 30 phút | Phát phiếu 7 tình huống | Phân loại, ghi lý do |
| Chốt bài | 15 phút | Chữa phiếu, chốt câu ghi nhớ, giao bài về nhà | Tự sửa phiếu |

### 1.2. Khái niệm

**AI Agent** (tác tử AI) là một hệ thống trong đó mô hình AI được giao **một mục tiêu**, được trao **một bộ công cụ**, và **tự quyết định bước tiếp theo** cho đến khi hoàn thành việc hoặc gặp chuyện phải báo người. Khác với việc hỏi đáp thông thường, agent không dừng lại sau một câu trả lời mà tiếp tục làm: tìm, kiểm tra, soạn, gửi, rồi tự xem lại kết quả.

### 1.3. Ba loại "AI" thường gặp

- **Chatbot:** người dùng hỏi, AI trả lời rồi dừng. Ví dụ: nhờ Claude.ai viết một bài giới thiệu sản phẩm. Muốn đăng bài, người dùng tự chép, tự dán, tự bấm.
- **Tự động hóa theo lịch:** một chuỗi bước cố định chạy đúng giờ, không có AI suy nghĩ. Ví dụ: cứ 8 giờ sáng gửi email nhắc họp. Rất rẻ và đều đặn, nhưng gặp chuyện lạ thì làm sai hoặc dừng.
- **AI Agent:** AI được giao mục tiêu và công cụ, tự quyết định làm gì tiếp theo trong giới hạn cho phép, và biết báo người khi gặp việc vượt quá quyền hạn.

| Tiêu chí | Chatbot | Tự động hóa | AI Agent |
| --- | --- | --- | --- |
| Ai bắt đầu | Người dùng gõ câu hỏi | Đồng hồ hoặc sự kiện | Đồng hồ, sự kiện hoặc người dùng |
| Tự quyết bước tiếp theo | Không | Không, bước cố định | Có, trong giới hạn được giao |
| Hành động ra ngoài (gửi, đăng, xóa) | Thường không | Có | Có |
| Gặp chuyện lạ | Hỏi lại người dùng | Làm sai hoặc dừng | Tự xử lý hoặc báo người |
| Chi phí mỗi lần chạy | Thấp | Rất thấp | Cao hơn |

> 💡 **Ghi nhớ:** Chatbot **trả lời**, tự động hóa **lặp lại**, agent **làm việc**.

### 1.4. Ví dụ xuyên suốt: cửa hàng bán lẻ trực tuyến

> **Ví dụ:** Một cửa hàng bán lẻ trực tuyến nhận đơn qua trang mạng xã hội và website, mỗi ngày khoảng 20 – 40 đơn. Chủ cửa hàng muốn một agent làm giúp bốn việc: sáng sớm đọc đơn mới trong bảng tính và nhắn xác nhận cho khách; trong ngày soạn câu trả lời cho tin nhắn hỏi giá; mỗi chiều đăng một bài giới thiệu sản phẩm; sáng thứ Hai làm báo cáo bán hàng tuần trước. (Ví dụ giả định, dùng xuyên suốt giáo trình.)

Cùng việc nhắn xác nhận đơn, ba cách làm cho ba mức độ khác nhau. Dùng chatbot: chủ cửa hàng nhờ AI viết mẫu tin rồi tự gửi từng khách. Dùng tự động hóa: gửi một mẫu tin cố định cho mọi đơn. Dùng agent: đọc từng đơn, thấy đơn thiếu địa chỉ thì hỏi lại khách thay vì xác nhận.

### 1.5. Lợi ích và hạn chế của agent

| Lợi ích | Hạn chế |
| --- | --- |
| Làm việc đều đặn, cả lúc nửa đêm, không quên bước | Tốn chi phí AI cho mỗi lần chạy |
| Xử lý được việc cần đọc hiểu: đơn thiếu thông tin, khách hỏi lạ | Có thể hiểu sai hướng dẫn mơ hồ |
| Đổi cách làm bằng cách sửa hướng dẫn, không cần sửa phần mềm | Có thể tự ý làm thêm việc nếu không đặt giới hạn |
| Tự báo cáo, tự đề xuất cải tiến | Cần người giám sát, nhất là khi hành động ra bên ngoài |

> ⚠️ **An toàn:** Agent mạnh hơn chatbot vì nó **hành động**. Cũng vì vậy, sai sót của agent không nằm yên trên màn hình mà đi ra ngoài: một bài đăng sai giá, một tin nhắn gửi nhầm khách, một đơn bị xác nhận hai lần.

> **Gợi ý giảng dạy:** Học viên hay nghĩ "agent là chatbot xịn hơn". Hãy nhấn vào chữ **hành động**: hỏi lớp "nếu AI chỉ viết sai, ai chịu hậu quả? nếu AI tự gửi sai, ai chịu hậu quả?". Câu hỏi này dẫn sang toàn bộ Phần 3.

### 1.6. Hoạt động trên lớp: phân loại 7 tình huống

Giảng viên phát phiếu, mỗi nhóm xếp 7 việc vào ba cột Chatbot đủ dùng, Tự động hóa đủ dùng, Cần agent, ghi một dòng lý do:

1. Viết lời chúc sinh nhật cho khách thân thiết.
2. Mỗi tối sao lưu bảng tính đơn hàng.
3. Đọc 50 email ứng tuyển, chọn ra hồ sơ phù hợp, hẹn lịch phỏng vấn.
4. Gửi nhắc nợ cho khách quá hạn thanh toán, mỗi khách một giọng phù hợp.
5. Đúng 9 giờ mỗi thứ Hai gửi lịch họp tuần.
6. Theo dõi bình luận trên trang mạng xã hội, trả lời câu hỏi thường gặp, chuyển khiếu nại cho người.
7. Tóm tắt một biên bản họp dài.

Đáp án gợi ý: chatbot 1, 7; tự động hóa 2, 5; agent 3, 4, 6. Chấp nhận lập luận khác nếu học viên giải thích được.

### 1.7. Câu hỏi thảo luận

- Trong công việc của bạn, việc nào bạn **không muốn** AI tự làm dù AI làm được? Vì sao?

**Bài tập về nhà (hồ sơ agent, mục 1):** liệt kê 3 việc học viên làm đi làm lại mỗi tuần. Với mỗi việc ghi: mất bao lâu; có cần phán đoán không; có hành động ra ngoài không (gửi, đăng, xóa, trả tiền); xếp vào loại chatbot đủ dùng, tự động hóa đủ dùng hay cần agent.

## CHƯƠNG 2: BỐN MẢNH GHÉP CỦA MỘT AGENT (2 tiết)

### 2.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Gọi 3 học viên đọc bài tập mục 1 | Góp ý cho bạn |
| Đóng vai | 15 phút | Tổ chức trò "nhân viên mới" | Một bạn đóng vai nhân viên, cả lớp giao việc |
| Giảng giải | 25 phút | Bốn mảnh ghép, vòng làm việc của agent | Ghi chép |
| Thực hành | 25 phút | Hướng dẫn tách 4 mảnh trên Claude.ai | Làm cá nhân |
| Chốt bài | 15 phút | Chữa 2 bài mẫu, giao bài về nhà | Tự sửa sơ đồ |

### 2.2. Hoạt động mở đầu: trò chơi "nhân viên mới"

Một học viên đóng vai nhân viên mới ngày đầu đi làm ở một cửa hàng bán lẻ trực tuyến. Cả lớp chỉ được giao việc bằng một câu: "Em xử lý đơn hàng sáng nay nhé." Nhân viên mới được hỏi lại tối đa 5 câu. Giảng viên ghi các câu hỏi lên bảng, ví dụ: "Đơn ở đâu?", "Xác nhận bằng cách nào?", "Hết hàng thì sao?", "Mấy giờ phải xong?". Các câu hỏi đó tự nhóm thành bốn thứ người quản lý phải chuẩn bị.

> **Gợi ý giảng dạy:** Đừng giảng bốn mảnh ghép trước. Để lớp tự phát hiện qua trò chơi rồi mới đặt tên. Học viên nhớ lâu hơn khi tự tìm ra.

### 2.3. Bốn mảnh ghép

| Với nhân viên mới | Với agent | Ở cửa hàng bán lẻ |
| --- | --- | --- |
| Một người biết đọc, hiểu, phán đoán | **Bộ não AI** | Một mô hình AI như Claude |
| Đồ nghề: máy tính, tài khoản, phần mềm | **Công cụ** | Đọc bảng đơn hàng, xem tồn kho, gửi tin nhắn, đăng bài trang mạng xã hội, ghi báo cáo |
| Bản mô tả công việc | **Bản hướng dẫn (SOP)** | Một trang hướng dẫn viết bằng tiếng Việt |
| Giờ làm việc | **Lịch chạy** | 7:00 xử lý đơn, 16:00 đăng bài, thứ Hai 8:00 báo cáo |

Thiếu một mảnh là hỏng: có bộ não mà không có công cụ thì agent chỉ "nói suông"; có công cụ mà không có hướng dẫn thì agent làm theo ý mình; không có lịch thì phải có người gọi mới làm.

> 💡 **Mẹo hình dung:** Bếp trưởng và các máy trong bếp. Lò nướng không cần biết nấu ăn, nó chỉ cần nướng đúng nhiệt độ. Bếp trưởng mới là người biết khi nào bật lò, bật bao lâu, và nếm thử xem đạt chưa. Công cụ của agent là lò nướng; AI là bếp trưởng.

Công cụ do người làm kỹ thuật chuẩn bị một lần; muốn đổi cách agent làm việc, thường chỉ cần sửa bản hướng dẫn.

### 2.4. Vòng làm việc của agent

Mỗi lần được kích hoạt, agent lặp lại một vòng đơn giản cho đến khi xong việc:

1. **Đọc** hướng dẫn và tình hình hiện tại.
2. **Chọn** bước tiếp theo và công cụ phù hợp.
3. **Bấm** công cụ.
4. **Xem** kết quả công cụ trả về: thành công, lỗi, số liệu.
5. Quay lại bước 1, hoặc dừng và viết báo cáo.

> **Ví dụ:** 7:00 sáng, agent bán hàng bấm "đọc đơn mới", thấy 12 đơn. Với mỗi đơn, bấm "xem tồn kho". Đơn số 7 hết hàng: agent không xác nhận mà soạn tin xin lỗi và gợi ý sản phẩm thay thế, đánh dấu "chờ chủ shop duyệt". 11 đơn còn lại: bấm "gửi tin xác nhận". Cuối cùng ghi báo cáo: 11 đơn đã xác nhận, 1 đơn chờ duyệt.

### 2.5. Thực hành

Dán đoạn sau vào Claude.ai và đọc cách AI phân tích:

> "Tôi muốn một agent mỗi tối tổng hợp đơn hàng trong ngày từ bảng tính và gửi báo cáo qua email cho tôi. Hãy tách thành 4 mảnh: bộ não, công cụ cần có, bản hướng dẫn (viết nháp 5 bước), lịch chạy."

Hỏi thêm: "Công cụ nào trong danh sách có thể gây hậu quả nếu dùng sai?" Giữ câu trả lời để dùng ở Chương 7.

### 2.6. Câu hỏi thảo luận

- Trong trò chơi "nhân viên mới", câu hỏi nào của nhân viên mà nếu không được trả lời sẽ gây hậu quả lớn nhất?

**Bài tập về nhà (hồ sơ agent, mục 2):** chọn một việc trong mục 1 mà học viên xếp vào loại "cần agent". Vẽ sơ đồ 4 ô: bộ não, công cụ (liệt kê các "nút bấm"), hướng dẫn (3 – 5 bước chính), lịch chạy.

## CHƯƠNG 3: KHI NÀO CẦN AGENT, KHI NÀO KHÔNG (2 tiết)

### 3.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Hỏi: "Có việc nào không nên dùng agent?" | Nêu ý kiến |
| Giảng giải | 25 phút | So sánh hai cách chạy, 4 câu hỏi lựa chọn | Ghi chép |
| Trình diễn | 10 phút | Cho AI đánh giá 3 tin nhắn khách | Quan sát |
| Thực hành | 25 phút | Hướng dẫn bài chia cột | Làm theo cặp |
| Ôn tập | 20 phút | Trắc nghiệm Phần 1, chữa bài | Làm bài, tự chấm |

### 3.2. Cùng một việc, hai cách chạy

Lấy việc **trả lời tin nhắn hỏi giá** của cửa hàng bán lẻ:

- **Cách 1, tự động hóa thuần:** khách nhắn có chữ "giá" thì tự gửi bảng giá. Nhanh, rẻ, nhưng khách hỏi "sản phẩm này người đau dạ dày dùng được không?" thì cũng nhận bảng giá.
- **Cách 2, agent:** AI đọc tin nhắn, hiểu khách hỏi gì. Hỏi giá thì gửi giá; hỏi về sức khỏe thì không tự tư vấn mà chuyển cho chủ shop; khách phàn nàn thì xin lỗi và báo người.

### 3.3. So sánh hai cách

| Tiêu chí | Tự động hóa thuần | Agent |
| --- | --- | --- |
| Chi phí mỗi lần chạy | Gần như bằng 0 | Tốn phí AI theo lượng việc |
| Tốc độ | Vài giây | Chậm hơn, vì AI đọc và suy nghĩ |
| Kết quả | Giống hệt nhau mỗi lần | Có thể khác nhau chút ít |
| Xử lý chuyện lạ | Không | Có |
| Phán đoán | Chỉ theo quy tắc cứng | Đọc hiểu như người |
| Thay đổi cách làm | Phải sửa phần mềm | Thường chỉ sửa hướng dẫn |
| Rủi ro | Làm sai đều đặn nếu quy tắc sai | Có thể tự ý làm thêm việc không mong muốn |

### 3.4. Bốn câu hỏi lựa chọn

Trước khi giao một việc cho agent, trả lời bốn câu hỏi:

1. **Việc có cần đọc hiểu, phán đoán không?** Ví dụ: hiểu khách hỏi gì, đánh giá hồ sơ, viết nội dung. Có thì nghiêng về agent.
2. **Đầu vào có hay thay đổi, lộn xộn không?** Mỗi khách viết một kiểu, mỗi email một định dạng. Có thì nghiêng về agent.
3. **Làm sai thì hậu quả lớn đến đâu?** Càng lớn càng cần giới hạn chặt; có khi nên để người duyệt trước.
4. **Việc có chạy rất nhiều lần, cần rẻ và nhanh không?** Có thì nghiêng về tự động hóa thuần.

> 📌 **Quan trọng:** Câu trả lời tốt nhất thường là **kết hợp**: phần cố định làm thành công cụ chạy giống hệt mỗi lần; phần cần phán đoán giao cho agent. Ở cửa hàng, tính tổng tiền đơn hàng do công cụ làm; nhận ra đơn bất thường (đặt 50 hộp, địa chỉ ở nước ngoài) thì agent làm.

> **Gợi ý giảng dạy:** Học viên mới học thường muốn giao **mọi thứ** cho agent. Hãy cho lớp tính thử: nếu một lần chạy agent tốn vài nghìn đồng và chạy 1.000 lần mỗi ngày, mỗi tháng tốn bao nhiêu? Con số giúp học viên thấy giá trị của phần "cố định".

### 3.5. Thực hành

Dán 3 tin nhắn khách mẫu vào Claude.ai, hỏi: "Với mỗi tin, bạn sẽ trả lời ngay, hay chuyển cho chủ cửa hàng? Vì sao?" Sau đó hỏi: "Nếu chỉ dùng quy tắc theo từ khóa, bạn có xử lý đúng cả 3 tin không?"

### 3.6. Câu hỏi thảo luận

- Kể một việc trong cơ quan bạn đang dùng tự động hóa và chạy tốt. Có nên thay bằng agent không?
- Khi nào "để người duyệt trước" làm mất hết lợi ích của agent?

**Bài tập về nhà (hồ sơ agent, mục 3):** với việc đã chọn ở mục 2, trả lời 4 câu hỏi lựa chọn, rồi chia việc thành hai cột: "phần cố định (để công cụ làm)" và "phần cần phán đoán (để agent làm)". Nếu cột thứ hai trống, việc đó có lẽ không cần agent: chọn việc khác cho các phần sau.

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 1

#### A. Trắc nghiệm

Câu 1. Điểm khác biệt lớn nhất giữa chatbot và AI Agent là:
  A. Agent trả lời nhanh hơn
  B. Agent tự làm một chuỗi việc và tự quyết bước tiếp theo
  C. Agent không cần mô hình AI
  D. Agent chỉ chạy vào ban đêm

Câu 2. Bản hướng dẫn công việc của agent nên được viết bằng:
  A. Ngôn ngữ lập trình
  B. Ngôn ngữ thường, rõ ràng, đủ để người lạ làm theo
  C. Một câu ngắn, để agent tự hiểu
  D. Bảng tính không có lời giải thích

Câu 3. Bốn mảnh ghép của một agent là:
  A. Bộ não AI, công cụ, bản hướng dẫn, lịch chạy
  B. Máy tính, điện thoại, mạng, điện
  C. Chatbot, email, trang mạng xã hội, website
  D. Dữ liệu, mật khẩu, máy chủ, phần mềm diệt virus

Câu 4. Trong hình ảnh "bếp trưởng và lò nướng", lò nướng tương ứng với:
  A. Bộ não AI
  B. Công cụ
  C. Bản hướng dẫn
  D. Người quản lý

Câu 5. Thứ tự đúng của vòng làm việc của agent là:
  A. Bấm, đọc, chọn, xem
  B. Xem, bấm, chọn, đọc
  C. Đọc, chọn, bấm, xem kết quả
  D. Chọn, đọc, xem, bấm

Câu 6. Việc "đúng 9 giờ thứ Hai gửi lịch họp tuần" phù hợp nhất với:
  A. Chatbot
  B. Tự động hóa thuần, vì quy tắc rõ ràng và không cần phán đoán
  C. Agent có quyền gửi mọi email
  D. Nhân viên làm thủ công

Câu 7. Agent bán hàng gặp đơn hết hàng. Cách xử lý đúng tinh thần agent là:
  A. Vẫn gửi tin xác nhận như mọi đơn
  B. Tự hủy đơn không báo ai
  C. Soạn tin xin lỗi, gợi ý thay thế, đánh dấu chờ chủ shop duyệt
  D. Dừng toàn bộ công việc buổi sáng

Câu 8. "Kết hợp" agent và tự động hóa nghĩa là:
  A. Chạy cả hai cùng lúc cho chắc
  B. Phần cố định làm thành công cụ, phần cần phán đoán giao cho agent
  C. Dùng agent vào ngày thường, tự động hóa vào cuối tuần
  D. Để agent tự chọn

Câu 9. Câu hỏi nào **không** thuộc 4 câu hỏi lựa chọn?
  A. Việc có cần phán đoán không?
  B. Đầu vào có hay thay đổi không?
  C. Mô hình AI nào mới nhất?
  D. Làm sai thì hậu quả lớn đến đâu?

Câu 10. Vì sao sai sót của agent nguy hiểm hơn sai sót của chatbot?
  A. Vì agent dùng mô hình AI kém hơn
  B. Vì agent hành động ra bên ngoài: gửi, đăng, xóa dữ liệu
  C. Vì agent không có báo cáo
  D. Vì agent luôn chạy ban đêm

> **Gợi ý giảng dạy:** Cho học viên làm trắc nghiệm cá nhân trong 10 phút, sau đó đổi bài chấm chéo. Câu nào trên một nửa lớp làm sai thì giảng lại 5 phút ngay tại lớp trước khi sang phần tiếp theo.

#### B. Tự luận

- Giải thích bằng lời của mình sự khác nhau giữa chatbot, tự động hóa và agent; mỗi loại cho một ví dụ trong công việc của học viên.
- Mô tả bốn mảnh ghép của một agent bạn muốn xây dựng và vai trò của từng mảnh.
- Áp dụng 4 câu hỏi lựa chọn cho một việc của học viên và kết luận: agent, tự động hóa hay kết hợp.

**Đáp án trắc nghiệm:** 1 – B; 2 – B; 3 – A; 4 – B; 5 – C; 6 – B; 7 – C; 8 – B; 9 – C; 10 – B

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 1

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hoàn thành hồ sơ agent mục 1, 2, 3: danh sách việc, sơ đồ 4 mảnh, bảng hai cột "cố định / cần phán đoán".
