@PART PHẦN 1: HIỂU ĐÚNG VỀ AI AGENT|BIẾT AGENT LÀ GÌ, GỒM NHỮNG GÌ, DÙNG KHI NÀO

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** học trên lớp, có trình chiếu, xem trực tiếp hệ thống Tìm Việc Số đang chạy, thực hành trên Claude.ai
- **Áp dụng:** bắt buộc với tất cả học viên

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 1, học viên có thể:

- Phân biệt chatbot, tự động hóa theo lịch và AI Agent; nêu được ví dụ cho từng loại.
- Gọi đúng tên và nêu vai trò của bốn mảnh ghép tạo nên một agent.
- Mô tả vòng làm việc của agent: đọc, chọn, bấm, xem kết quả.
- Dùng 4 câu hỏi lựa chọn để quyết định một công việc nên giao cho agent, cho tự động hóa thông thường, hay kết hợp cả hai.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Ghi chú |
| --- | --- | --- |
| 1 – 2 | Chương 1: AI Agent là gì? | Xem một ngày làm việc của Tìm Việc Số |
| 3 – 4 | Chương 2: Bốn mảnh ghép của một agent | Vẽ sơ đồ 4 mảnh |
| 5 – 6 | Chương 3: Khi nào cần agent, khi nào không | Thảo luận tình huống, trắc nghiệm cuối phần |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 1: AI AGENT LÀ GÌ? (2 tiết)

### 1.1. Khái niệm

**AI Agent** (tác tử AI) là một hệ thống trong đó mô hình AI được giao **một mục tiêu**, được trao **một bộ công cụ**, và **tự quyết định bước tiếp theo** cho đến khi hoàn thành việc hoặc gặp chuyện phải báo người. Khác với việc hỏi đáp thông thường, agent không dừng lại sau một câu trả lời mà tiếp tục làm: tìm, kiểm tra, soạn, gửi, rồi tự xem lại kết quả.

### 1.2. Ba loại "AI" thường gặp

- **Chatbot:** người dùng hỏi, AI trả lời rồi dừng. Ví dụ: nhờ Claude.ai viết một tin tuyển dụng. Muốn đăng tin, người dùng tự chép, tự dán, tự bấm.
- **Tự động hóa theo lịch:** một chuỗi bước cố định chạy đúng giờ, không có AI suy nghĩ. Ví dụ: cứ 8 giờ sáng gửi email nhắc họp. Rất rẻ và đều đặn, nhưng gặp chuyện lạ (trang web đổi giao diện, tin có dấu hiệu lừa đảo) thì làm sai hoặc dừng.
- **AI Agent:** AI được giao mục tiêu và công cụ, tự quyết định làm gì tiếp theo trong giới hạn cho phép, và biết báo người khi gặp việc vượt quá quyền hạn.

| Tiêu chí | Chatbot | Tự động hóa | AI Agent |
| --- | --- | --- | --- |
| Ai bắt đầu | Người dùng gõ câu hỏi | Đồng hồ hoặc sự kiện | Đồng hồ, sự kiện hoặc người dùng |
| Tự quyết bước tiếp theo | Không | Không, bước cố định | Có, trong giới hạn được giao |
| Hành động ra ngoài (đăng bài, gửi email) | Thường không | Có | Có |
| Gặp chuyện lạ | Hỏi lại người dùng | Làm sai hoặc dừng | Tự xử lý hoặc báo người |
| Chi phí mỗi lần chạy | Thấp | Rất thấp | Cao hơn |

> 💡 **Ghi nhớ:** Chatbot **trả lời**, tự động hóa **lặp lại**, agent **làm việc**.

### 1.3. Hệ thống Tìm Việc Số: một agent đang chạy thật

Tìm Việc Số (timviecso.vn) là trang tin việc làm cho sinh viên và người lao động ở Cần Thơ, Đồng bằng sông Cửu Long (ĐBSCL) và TP. Hồ Chí Minh. Hệ thống không có nhân viên ngồi đăng bài. Thay vào đó, mô hình AI Claude chạy theo lịch, mỗi lần chạy đọc một bản hướng dẫn tên là ROUTINE.md (khoảng 95 dòng tiếng Việt) rồi tự làm từng bước.

| Giờ (Việt Nam) | Việc agent làm |
| --- | --- |
| 0:23 hằng ngày | Gỡ các tin tuyển dụng đã quá hạn nộp trên timviecso.vn |
| 7:00 hằng ngày | Gom tin, dựng một video bản tin 90 – 180 giây có người dẫn AI, đăng lên Facebook, TikTok, YouTube, rồi đưa video lên website |
| 9:00 – 21:00, 2 giờ một lần | Tìm một tin mới đáng tin cậy, đăng lên timviecso.vn |
| Thứ Hai, 8:41 | Lấy số liệu lượt xem, tương tác tuần qua, viết báo cáo và đề xuất cải tiến |

> **Tình huống thật:** Người làm ra hệ thống không dạy agent bằng code. Họ viết hướng dẫn bằng tiếng Việt, giống như viết cho một nhân viên mới: thứ tự cảnh trong video, câu mở đầu của người dẫn, những từ không được nói, cách báo lỗi. Khi muốn agent làm khác đi, phần lớn trường hợp họ chỉ sửa vài dòng trong bản hướng dẫn.

### 1.4. Lợi ích và hạn chế của agent

| Lợi ích | Hạn chế |
| --- | --- |
| Làm việc đều đặn, cả lúc nửa đêm, không quên bước | Tốn chi phí AI cho mỗi lần chạy |
| Xử lý được việc cần đọc hiểu: kiểm tra tin có đáng tin không, viết lời đọc | Có thể hiểu sai hướng dẫn mơ hồ |
| Thay đổi cách làm bằng cách sửa hướng dẫn, không cần sửa phần mềm | Có thể tự ý làm thêm việc không mong muốn nếu không đặt giới hạn |
| Tự báo cáo, tự đề xuất cải tiến | Cần người giám sát, nhất là khi agent hành động ra bên ngoài |

> ⚠️ **An toàn:** Agent mạnh hơn chatbot vì nó **hành động**. Cũng vì vậy, sai sót của agent không nằm yên trên màn hình mà đi ra ngoài: một bài đăng sai, một email gửi nhầm, một video bị đăng hai lần. Phần lớn giáo trình này nói về cách giao việc cho agent mà vẫn kiểm soát được rủi ro.

### 1.5. Thực hành

1. Mở Claude.ai, gõ: "Viết một tin tuyển dụng nhân viên bán hàng ở Cần Thơ." Quan sát: đây là chatbot, một câu hỏi, một câu trả lời.
2. Gõ tiếp: "Giả sử bạn là nhân viên của tôi, mỗi sáng phải tìm 5 tin tuyển dụng mới ở Cần Thơ và đăng lên Facebook. Hãy liệt kê từng bước bạn sẽ làm, bước nào cần công cụ gì, và bước nào bạn cần hỏi tôi."
3. Đọc câu trả lời. Danh sách đó là bản nháp đầu tiên của một agent: mục tiêu, các bước, công cụ, chỗ cần người.

**Bài tập về nhà (hồ sơ agent, mục 1):** liệt kê 3 việc học viên làm đi làm lại mỗi tuần. Với mỗi việc ghi: mất bao lâu; có cần phán đoán không; có hành động ra ngoài không (gửi, đăng, xóa, trả tiền); xếp vào loại chatbot đủ dùng, tự động hóa đủ dùng hay cần agent.

## CHƯƠNG 2: BỐN MẢNH GHÉP CỦA MỘT AGENT (2 tiết)

### 2.1. Hình dung: một nhân viên mới

Để một nhân viên mới làm được việc, người quản lý cần chuẩn bị bốn thứ. Agent cũng vậy.

| Với nhân viên mới | Với agent | Trong Tìm Việc Số |
| --- | --- | --- |
| Một người biết đọc, hiểu, phán đoán | **Bộ não AI** | Mô hình Claude, chạy trên một máy tính ảo trên mây |
| Đồ nghề: máy tính, tài khoản, phần mềm | **Công cụ** | Khoảng 20 lệnh có sẵn: gom tin, lọc tin, đọc lời bằng giọng AI, dựng video, nén video, đăng 3 kênh, đăng lên web, lấy số liệu |
| Bản mô tả công việc | **Bản hướng dẫn (SOP)** | File ROUTINE.md viết bằng tiếng Việt |
| Giờ làm việc | **Lịch chạy** | Các tác vụ hẹn giờ: 0:23, 7:00, 2 giờ một lần, thứ Hai 8:41 |

Thiếu một mảnh là hỏng: có bộ não mà không có công cụ thì agent chỉ "nói suông"; có công cụ mà không có hướng dẫn thì agent làm theo ý mình; không có lịch thì phải có người gọi mới làm.

### 2.2. Điều bất ngờ: công cụ không cần biết AI

Nhiều người nghĩ làm "ứng dụng AI" là viết chương trình gửi câu hỏi cho AI. Tìm Việc Số làm ngược lại: các công cụ chỉ là những chương trình bình thường, không chứa dòng nào gọi AI. Chính AI đứng ở trên, đọc hướng dẫn rồi "bấm" các công cụ.

> 💡 **Mẹo hình dung:** Bếp trưởng và các máy trong bếp. Lò nướng không cần biết nấu ăn, nó chỉ cần nướng đúng nhiệt độ. Bếp trưởng mới là người biết khi nào bật lò, bật bao lâu, và nếm thử xem đạt chưa.

Điều này có lợi lớn cho người không biết code: muốn đổi cách agent làm việc, phần lớn trường hợp chỉ cần sửa bản hướng dẫn.

> **Tình huống thật:** Từ ngày 11/11/2026, chủ dự án muốn người dẫn AI mặc trang phục khác nhau theo thứ trong tuần. Phần chọn ảnh theo ngày được làm thành công cụ. Phần kiểm tra được thêm vào ROUTINE.md bằng một câu tiếng Việt: "Khi xem khung hình, kiểm tra cảnh mở đầu đúng bộ áo của hôm đó."

### 2.3. Vòng làm việc của agent

Mỗi lần được kích hoạt, agent lặp lại một vòng đơn giản cho đến khi xong việc:

1. **Đọc** hướng dẫn và tình hình hiện tại.
2. **Chọn** bước tiếp theo và công cụ phù hợp.
3. **Bấm** công cụ.
4. **Xem** kết quả công cụ trả về: thành công, lỗi, số liệu.
5. Quay lại bước 1, hoặc dừng và viết báo cáo.

Ví dụ buổi sáng 7:00: agent bấm "gom tin bán thời gian", đọc danh sách tin, mở tin gốc để kiểm tra, bỏ tin đáng ngờ, viết dữ liệu bản tin, bấm "dựng video", bấm "nén video", mở ảnh 18 khung hình để tự xem, viết chú thích, bấm "đăng 3 kênh", 10 phút sau bấm "kiểm tra trạng thái".

### 2.4. Thực hành

Dán đoạn sau vào Claude.ai và đọc cách AI phân tích:

> "Tôi muốn một agent mỗi tối tổng hợp đơn hàng trong ngày từ Google Sheet và gửi báo cáo qua email cho tôi. Hãy tách thành 4 mảnh: bộ não, công cụ cần có, bản hướng dẫn (viết nháp 5 bước), lịch chạy."

Hỏi thêm: "Công cụ nào trong danh sách có thể gây hậu quả nếu dùng sai?" Giữ câu trả lời để dùng ở Chương 7.

**Bài tập về nhà (hồ sơ agent, mục 2):** chọn một việc trong mục 1 mà học viên xếp vào loại "cần agent". Vẽ sơ đồ 4 ô: bộ não, công cụ (liệt kê các "nút bấm"), hướng dẫn (3 – 5 bước chính), lịch chạy.

## CHƯƠNG 3: KHI NÀO CẦN AGENT, KHI NÀO KHÔNG (2 tiết)

### 3.1. Cùng một việc, hai cách chạy

Tìm Việc Số có một công cụ "quét tin CareerViet": lấy tin tuyển dụng mới, lọc tin hết hạn, tin không có tên công ty, tin có dấu hiệu thu phí, rồi đăng lên timviecso.vn. Công cụ này chạy được theo hai cách:

- **Cách 1, tự động hóa thuần:** dùng GitHub Actions (dịch vụ chạy lệnh theo giờ). Không có AI, chỉ bấm nút đúng giờ.
- **Cách 2, agent:** Claude bấm nút, rồi mở link nguồn của tin vừa đăng để kiểm tra: tin gốc có đúng là thực tập, bán thời gian không, hay là việc toàn thời gian bị gắn nhầm? Có phải việc online, tại nhà, cộng tác viên ăn hoa hồng trá hình không? Sai thì gỡ.

Hiện dự án dùng cách 2 cho việc hằng ngày; cách 1 chỉ giữ lại để chạy tay khi cần.

> **Tình huống thật:** Bước kiểm tra tin gốc cần đọc hiểu nội dung, việc mà máy chạy theo lịch không làm được. Đây là lý do chính để dùng agent. (Phần so sánh chi phí và độ tin cậy ở mục 3.2 là phân tích của ban biên soạn.)

### 3.2. So sánh hai cách

| Tiêu chí | Tự động hóa thuần | Agent |
| --- | --- | --- |
| Chi phí mỗi lần chạy | Gần như bằng 0 | Tốn phí AI theo lượng việc |
| Tốc độ | Vài giây đến vài phút | Chậm hơn, vì AI đọc và suy nghĩ |
| Kết quả | Giống hệt nhau mỗi lần | Có thể khác nhau chút ít |
| Xử lý chuyện lạ | Không | Có |
| Phán đoán (tin này có đáng ngờ không?) | Chỉ theo quy tắc cứng | Đọc hiểu như người |
| Thay đổi cách làm | Phải sửa phần mềm | Thường chỉ sửa hướng dẫn |
| Rủi ro | Làm sai đều đặn nếu quy tắc sai | Có thể tự ý làm thêm việc không mong muốn |

### 3.3. Bốn câu hỏi lựa chọn

Trước khi giao một việc cho agent, trả lời bốn câu hỏi:

1. **Việc có cần đọc hiểu, phán đoán không?** Ví dụ: đánh giá tin có lừa đảo không, viết lời đọc, xem video có lỗi không. Có thì nghiêng về agent.
2. **Đầu vào có hay thay đổi, lộn xộn không?** Trang web đổi giao diện, mỗi tin viết một kiểu. Có thì nghiêng về agent.
3. **Làm sai thì hậu quả lớn đến đâu?** Càng lớn càng cần giới hạn chặt; có khi nên để người duyệt trước.
4. **Việc có chạy rất nhiều lần, cần rẻ và nhanh không?** Có thì nghiêng về tự động hóa thuần.

> 📌 **Quan trọng:** Câu trả lời tốt nhất thường là **kết hợp**: phần cố định làm thành công cụ chạy giống hệt mỗi lần; phần cần phán đoán giao cho agent. Ở Tìm Việc Số, lọc tin theo từ khóa (bảo hiểm, tài chính, trả góp, bất động sản, đa cấp...) do công cụ làm; nhận ra tin đáng ngờ mà từ khóa không bắt được thì agent làm.

### 3.4. Thực hành

Dán 3 tin tuyển dụng bất kỳ tìm được trên mạng vào Claude.ai, hỏi: "Tin nào có dấu hiệu đáng ngờ? Vì sao?" Sau đó hỏi: "Nếu chỉ dùng danh sách từ khóa cấm, bạn có bắt được hết các dấu hiệu đó không?"

**Bài tập về nhà (hồ sơ agent, mục 3):** với việc đã chọn ở mục 2, trả lời 4 câu hỏi lựa chọn, rồi chia việc thành hai cột: "phần cố định (để công cụ làm)" và "phần cần phán đoán (để agent làm)". Nếu cột thứ hai trống, việc đó có lẽ không cần agent: chọn việc khác cho các phần sau.

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 1

#### A. Trắc nghiệm

Câu 1. Điểm khác biệt lớn nhất giữa chatbot và AI Agent là:
  A. Agent trả lời nhanh hơn
  B. Agent tự làm một chuỗi việc và tự quyết bước tiếp theo
  C. Agent không cần mô hình AI
  D. Agent chỉ chạy vào ban đêm

Câu 2. Trong hệ thống Tìm Việc Số, bản hướng dẫn công việc của agent được viết bằng:
  A. Ngôn ngữ lập trình Python
  B. Tiếng Anh, theo mẫu của nhà cung cấp AI
  C. Tiếng Việt thông thường, trong file ROUTINE.md
  D. Bảng tính Excel

Câu 3. Bốn mảnh ghép của một agent là:
  A. Bộ não AI, công cụ, bản hướng dẫn, lịch chạy
  B. Máy tính, điện thoại, mạng, điện
  C. Chatbot, email, Facebook, TikTok
  D. Dữ liệu, mật khẩu, máy chủ, phần mềm diệt virus

Câu 4. Các công cụ của Tìm Việc Số có gọi AI bên trong không?
  A. Có, mỗi công cụ gọi AI riêng
  B. Không, công cụ là chương trình bình thường; AI đứng trên và bấm công cụ
  C. Chỉ công cụ dựng video gọi AI
  D. Không rõ

Câu 5. Thứ tự đúng của vòng làm việc của agent là:
  A. Bấm, đọc, chọn, xem
  B. Xem, bấm, chọn, đọc
  C. Đọc, chọn, bấm, xem kết quả
  D. Chọn, đọc, xem, bấm

Câu 6. Việc "mỗi nửa đêm gỡ các tin đã quá hạn nộp" phù hợp nhất với:
  A. Chatbot
  B. Tự động hóa thuần hoặc một bước rất đơn giản của agent, vì quy tắc rõ ràng
  C. Agent có quyền xóa mọi thứ
  D. Nhân viên làm thủ công

Câu 7. Lý do chính Tìm Việc Số dùng agent thay vì lịch tự động thuần cho việc đăng tin hằng ngày:
  A. Agent rẻ hơn
  B. Agent nhanh hơn
  C. Cần mở tin gốc và phán đoán tin có đúng loại, có đáng tin không
  D. GitHub Actions không chạy được ở Việt Nam

Câu 8. "Kết hợp" agent và tự động hóa nghĩa là:
  A. Chạy cả hai cùng lúc cho chắc
  B. Phần cố định làm thành công cụ, phần cần phán đoán giao cho agent
  C. Dùng agent vào ngày thường, tự động hóa vào cuối tuần
  D. Để agent tự chọn

Câu 9. Muốn agent Tìm Việc Số kiểm tra thêm một điều trong video, thường phải sửa:
  A. Toàn bộ phần mềm dựng video
  B. Bản hướng dẫn ROUTINE.md
  C. Tài khoản TikTok
  D. Không sửa được

Câu 10. Vì sao sai sót của agent nguy hiểm hơn sai sót của chatbot?
  A. Vì agent dùng mô hình AI kém hơn
  B. Vì agent hành động ra bên ngoài: đăng bài, gửi email, xóa dữ liệu
  C. Vì agent không có báo cáo
  D. Vì agent luôn chạy ban đêm

#### B. Tự luận

- Giải thích bằng lời của mình sự khác nhau giữa chatbot, tự động hóa và agent; mỗi loại cho một ví dụ trong công việc của học viên.
- Mô tả bốn mảnh ghép của agent Tìm Việc Số và vai trò của từng mảnh.
- Áp dụng 4 câu hỏi lựa chọn cho một việc của học viên và kết luận: agent, tự động hóa hay kết hợp.

**Đáp án trắc nghiệm:** 1 – B; 2 – C; 3 – A; 4 – B; 5 – C; 6 – B; 7 – C; 8 – B; 9 – B; 10 – B

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 1

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hoàn thành hồ sơ agent mục 1, 2, 3: danh sách việc, sơ đồ 4 mảnh, bảng hai cột "cố định / cần phán đoán".
