@FRONT0 LỜI NÓI ĐẦU

Trí tuệ nhân tạo (AI) đã đi từ chỗ "biết trò chuyện" đến chỗ "biết làm việc". Người dùng không chỉ hỏi AI một câu rồi chép câu trả lời, mà có thể giao cho AI cả một chuỗi công việc: tìm thông tin, kiểm tra, soạn nội dung, gửi đi, báo cáo. Một AI được giao việc như vậy, có công cụ trong tay và tự quyết định bước tiếp theo, được gọi là **AI Agent** (tác tử AI).

Muốn dùng agent không nhất thiết phải biết lập trình. Phần quan trọng nhất của một agent là **bản hướng dẫn công việc**, và bản hướng dẫn đó được viết bằng tiếng Việt thông thường. Người hiểu rõ công việc của mình, biết điều gì được làm, điều gì cấm, kết quả thế nào mới đạt, chính là người phù hợp nhất để "dạy" agent.

Đây là **bản dành cho giảng dạy** của giáo trình. So với bản đọc, bản này chú trọng cách tổ chức buổi học: mỗi chương có tiến trình buổi học theo phút, hoạt động trên lớp, câu hỏi thảo luận và gợi ý cho giảng viên. Ví dụ được lấy từ nhiều lĩnh vực quen thuộc: bán hàng trực tuyến, văn phòng, chăm sóc khách hàng, nhân sự. Ví dụ được dùng xuyên suốt là **một cửa hàng bán lẻ trực tuyến**, nơi agent hỗ trợ xử lý đơn hàng, trả lời khách và đăng bài mỗi ngày.

Giáo trình gồm 5 phần, 14 chương và 7 phụ lục. Học viên không phải đọc hay viết code. Mỗi công cụ của agent được giải thích như một "nút bấm" mà agent được phép bấm, và mọi giới hạn an toàn được trình bày bằng ngôn ngữ thường.

Ban biên soạn mong nhận được ý kiến đóng góp của giảng viên, học viên và các đơn vị sử dụng để giáo trình ngày càng hoàn thiện.

@RIGHT BAN BIÊN SOẠN

@FRONT HƯỚNG DẪN SỬ DỤNG GIÁO TRÌNH

#### Cấu trúc mỗi phần

- **Thông tin chung:** thời lượng, hình thức, chuẩn bị của giảng viên.
- **Mục tiêu:** những gì học viên phải đạt được sau khi học.
- **Phân bổ thời gian:** lịch giảng dạy theo tiết (mỗi tiết 45 phút).
- **Nội dung chi tiết:** mỗi chương mở đầu bằng bảng **tiến trình buổi học**, tiếp theo là kiến thức, **hoạt động trên lớp**, **câu hỏi thảo luận** và **bài tập về nhà**.
- **Câu hỏi ôn tập** và **Yêu cầu đạt:** dùng để tự kiểm tra và làm ngân hàng đề thi.

#### Các ký hiệu trong giáo trình

| Ký hiệu | Ý nghĩa |
| --- | --- |
| 💡 Ghi nhớ / Mẹo | Kiến thức cốt lõi cần chốt lại với học viên |
| ⚠️ An toàn | Nội dung liên quan trực tiếp đến rủi ro khi để agent tự làm việc |
| 📌 Quan trọng | Nguyên tắc bắt buộc phải tuân thủ |
| Khung "Gợi ý giảng dạy" | Cách dẫn dắt, câu hỏi gợi mở, lỗi học viên hay mắc |
| Khung "Ví dụ" | Tình huống minh họa, phần lớn là giả định để dễ hiểu |

#### Đối với giảng viên

- Chuẩn bị trước mỗi buổi: máy chiếu, tài khoản Claude.ai để trình diễn, phiếu bài tập in sẵn. Phụ lục 7 có mẫu giáo án một buổi.
- Bám tiến trình buổi học nhưng linh hoạt: nếu lớp thảo luận sôi nổi, rút bớt phần giảng giải, không rút phần thực hành.
- Không cho học viên kết nối agent với tài khoản thật (mạng xã hội, email, ngân hàng) trong giờ học. Mọi bài thực hành dùng Claude.ai ở chế độ trò chuyện hoặc dữ liệu giả.
- Khuyến khích học viên lấy ví dụ từ chính công việc của mình; ví dụ cửa hàng bán lẻ trực tuyến chỉ là điểm xuất phát.

#### Đối với học viên

- Đọc trước nội dung bài học, mang theo "hồ sơ agent" của mình (các bài tập tích lũy) trong mọi buổi học.
- Tuân thủ tuyệt đối các nội dung ⚠️ An toàn và 📌 Quan trọng.
- Không dán mật khẩu, mã OTP, số tài khoản hay dữ liệu khách hàng thật vào bất kỳ công cụ AI nào khi thực hành.

@TOC

@FRONT CHƯƠNG TRÌNH ĐÀO TẠO CHI TIẾT

@CENTER **LỚP "TỰ ĐỘNG HÓA CÔNG VIỆC VỚI TÁC TỬ AI (AI AGENT)"**

- **Thời lượng:** 13 buổi, mỗi buổi 2 tiết (90 phút): 12 buổi học và 1 buổi kiểm tra. Lịch học đề xuất: 2 buổi mỗi tuần, khoảng 7 tuần.
- **Đối tượng:** người đi làm văn phòng, chủ cửa hàng, người làm nội dung, quản lý nhóm nhỏ; không yêu cầu biết lập trình; biết dùng máy tính và trình duyệt web.
- **Công cụ:** máy tính có trình duyệt, tài khoản Claude.ai (bản miễn phí đủ dùng cho phần lớn bài thực hành), giấy khổ lớn và bút dạ cho hoạt động nhóm.
- **Quy mô lớp đề xuất:** tối đa 20 học viên, chia nhóm 4 – 5 người.
- **Phương pháp:** giảng giải ngắn, trình diễn trực tiếp, thực hành cá nhân, thảo luận nhóm, đóng vai; mỗi buổi dành ít nhất 40% thời gian cho học viên tự làm.

@SEC 🎯 MỤC TIÊU KHÓA HỌC

Sau khóa học, học viên có thể:

- Giải thích bằng lời thường AI Agent là gì, khác chatbot và khác tự động hóa thông thường ở điểm nào.
- Quyết định một công việc có nên giao cho agent hay không, hoặc nên kết hợp agent với tự động hóa thông thường.
- Viết một bản hướng dẫn công việc (SOP) cho agent đủ rõ để agent làm đúng mà không cần hỏi lại.
- Liệt kê công cụ agent cần, đặt quyền hạn 3 mức (tự làm, hỏi trước, cấm) và các hàng rào an toàn.
- Đọc báo cáo của agent, phát hiện lỗi, lập biên bản sự cố và biến sự cố thành luật mới.
- Thiết kế báo cáo định kỳ để agent tự đề xuất cải tiến.

@SEC 🗓️ TỔNG HỢP THỜI LƯỢNG

| Phần học | Số buổi | Số tiết |
| --- | --- | --- |
| Phần 1: Hiểu đúng về AI Agent | 3 | 6 |
| Phần 2: Giao việc cho agent | 3 | 6 |
| Phần 3: Giữ agent an toàn | 3 | 6 |
| Phần 4: Vận hành và cải tiến | 3 | 6 |
| Phần 5: Dự án cuối khóa, kiểm tra và chứng chỉ | 1 | 2 |
| **Tổng cộng** | **13** | **26** |

#### Khung chung của một buổi học 90 phút

| Hoạt động | Thời gian | Mục đích |
| --- | --- | --- |
| Khởi động | 10 phút | Ôn bài cũ, đặt câu hỏi gợi mở, xem nhanh bài tập về nhà |
| Giảng giải và trình diễn | 25 – 30 phút | Trình bày khái niệm, trình diễn trên Claude.ai |
| Thực hành | 30 – 35 phút | Học viên làm cá nhân hoặc theo nhóm |
| Thảo luận và chốt | 15 phút | Các nhóm trình bày, giảng viên chốt kiến thức, giao bài về nhà |

> 💡 **Ghi chú:** Dự án cuối khóa được làm dần qua từng buổi. Mỗi bài tập về nhà là một mục của "hồ sơ agent", nên học viên đi đủ các buổi sẽ có sẵn gần trọn bài nộp cuối khóa.

@SEC 📚 NỘI DUNG CHƯƠNG TRÌNH

| Phần học | Nội dung chính |
| --- | --- |
| Phần 1: Hiểu đúng về AI Agent (3 buổi) | Chatbot, tự động hóa và agent; bốn mảnh ghép; khi nào nên dùng agent |
| Phần 2: Giao việc cho agent (3 buổi) | Viết SOP; công cụ, những "nút bấm"; lọc, ưu tiên, giới hạn dữ liệu |
| Phần 3: Giữ agent an toàn (3 buổi) | Quyền hạn 3 mức; dặn bằng lời và khóa cứng; bí mật và dữ liệu riêng tư |
| Phần 4: Vận hành và cải tiến (3 buổi) | Chạy lại an toàn; học từ sự cố; kiểm tra chất lượng và báo cáo |
| Phần 5: Dự án cuối khóa (1 buổi) | Trình bày hồ sơ agent, thi, xét kết quả, cấp chứng chỉ |
