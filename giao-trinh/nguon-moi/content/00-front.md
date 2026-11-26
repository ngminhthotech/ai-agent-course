@GV{
@FRONT0 LỜI NÓI ĐẦU

Trí tuệ nhân tạo (AI) đang chuyển từ vai trò công cụ hỏi đáp sang vai trò **người thực hiện công việc**. Thay vì chỉ trả lời một câu hỏi, AI ngày nay có thể được giao một mục tiêu, được cấp công cụ, rồi tự thực hiện một chuỗi bước như đọc thông tin, đối chiếu, soạn nội dung, gửi đi và báo cáo lại. Một hệ thống như vậy được gọi là **tác tử AI (AI Agent)**.

Sự thay đổi này đặt ra một yêu cầu mới cho người đi làm ở mọi ngành nghề: không phải ai cũng cần biết lập trình, nhưng ai cũng cần biết **giao việc cho AI một cách đúng đắn và an toàn**. Người hiểu rõ nghiệp vụ, biết việc gồm những bước nào, điều gì được phép, điều gì bị cấm và kết quả thế nào là đạt, chính là người phù hợp nhất để thiết kế và giám sát một agent.

Giáo trình được biên soạn cho học viên **không có chuyên môn công nghệ thông tin**, đến từ nhiều ngành nghề và nhiều loại hình doanh nghiệp khác nhau. Nội dung tập trung vào kiến thức nền tảng và nguyên tắc có thể áp dụng chung: AI hoạt động thế nào, agent được cấu tạo ra sao, cách chọn việc, viết hướng dẫn, phân quyền, kiểm soát rủi ro, bảo vệ dữ liệu, vận hành và cải tiến. Ví dụ và bài tập chỉ được dùng ở những điểm then chốt.

Giáo trình gồm 5 phần, 14 chương và 5 phụ lục, đi kèm tài liệu học viên cùng tên. Ban biên soạn mong nhận được ý kiến đóng góp của giảng viên, học viên và các đơn vị sử dụng để giáo trình ngày càng hoàn thiện.

@RIGHT BAN BIÊN SOẠN

@FRONT HƯỚNG DẪN SỬ DỤNG GIÁO TRÌNH

#### Cấu trúc giáo trình

Mỗi phần mở đầu bằng thông tin chung, mục tiêu và bảng phân bổ thời gian theo tiết (mỗi tiết 45 phút). Mỗi chương trình bày kiến thức theo các mục đánh số, có khung ghi nhớ ở những ý then chốt. Cuối mỗi phần có câu hỏi ôn tập và yêu cầu đạt. Phần 5 quy định bài cuối khóa, hình thức thi và xét cấp chứng chỉ. Phụ lục cung cấp biểu mẫu dùng trong lớp.

#### Ký hiệu

- 💡 **Ghi nhớ:** ý chính cần chốt lại với học viên.
- ⚠️ **An toàn:** rủi ro cần tránh khi để AI tự thực hiện công việc.
- 📌 **Quan trọng:** nguyên tắc bắt buộc phải tuân thủ.
- Khung **Gợi ý giảng dạy:** cách tổ chức nội dung trên lớp có học viên nhiều ngành.

#### Đối với giảng viên

- Dành phần lớn thời gian cho kiến thức và thảo luận; ví dụ nên lấy từ chính công việc của học viên trong lớp.
- Tránh thuật ngữ kỹ thuật. Khi buộc phải dùng, giải thích bằng hình ảnh đời thường và đối chiếu với Phụ lục 4.
- Trình diễn trên Claude.ai ở chế độ trò chuyện. Không kết nối AI với tài khoản thật của doanh nghiệp trong giờ học.

#### Đối với học viên

- Đọc trước tài liệu học viên tương ứng với từng chương.
- Chọn từ buổi đầu một công việc của mình để làm hồ sơ thiết kế agent cuối khóa.
- Không đưa mật khẩu, mã OTP, số tài khoản hay dữ liệu cá nhân thật vào bất kỳ công cụ AI nào.

@TOC

@FRONT CHƯƠNG TRÌNH ĐÀO TẠO CHI TIẾT

@CENTER **LỚP "TỰ ĐỘNG HÓA CÔNG VIỆC VỚI TÁC TỬ AI (AI AGENT)"**

- **Thời lượng:** 13 buổi, mỗi buổi 2 tiết (90 phút), gồm 12 buổi học và 1 buổi kiểm tra; đề xuất 2 buổi mỗi tuần, khoảng 7 tuần.
- **Đối tượng:** người đi làm ở mọi ngành nghề và mọi quy mô doanh nghiệp; không yêu cầu kiến thức lập trình; biết sử dụng máy tính và trình duyệt web.
- **Công cụ và quy mô:** máy tính có trình duyệt, tài khoản Claude.ai; tối đa 20 học viên mỗi lớp.
- **Phương pháp:** giảng giải, trình diễn, thảo luận; thực hành tập trung vào hồ sơ thiết kế agent.

@SEC 🎯 MỤC TIÊU KHÓA HỌC

Sau khóa học, học viên có thể:

- Giải thích cách AI tạo sinh hoạt động, các giới hạn của nó và sự khác biệt giữa AI hỏi đáp, tự động hóa thông thường và AI Agent.
- Đánh giá một công việc có phù hợp để giao cho agent hay không, và ước tính lợi ích.
- Viết bản hướng dẫn công việc đầy đủ, rõ ràng cho agent.
- Thiết lập quyền hạn, hàng rào an toàn và nguyên tắc bảo vệ dữ liệu.
- Tổ chức theo dõi, đo lường, xử lý sự cố và cải tiến agent trong doanh nghiệp.

@SEC 🗓️ TỔNG HỢP THỜI LƯỢNG

| Phần học | Nội dung chính | Số tiết |
| --- | --- | --- |
| Phần 1: Nền tảng về AI và AI Agent | AI tạo sinh; khái niệm agent; cấu tạo của agent | 6 |
| Phần 2: Thiết kế và giao việc | Chọn việc; viết bản hướng dẫn; công cụ và dữ liệu | 6 |
| Phần 3: An toàn và tuân thủ | Quyền hạn; rủi ro và hàng rào; bảo vệ dữ liệu | 6 |
| Phần 4: Vận hành và cải tiến | Vận hành ổn định; đo lường; cải tiến và triển khai | 6 |
| Phần 5: Đánh giá cuối khóa | Trình bày hồ sơ, thi, xét cấp chứng chỉ | 2 |
| **Tổng cộng** | | **26** |
@}
@HV{
@FRONT0 LỜI CHÀO HỌC VIÊN

Chào mừng bạn đến với lớp **"Tự động hóa công việc với tác tử AI (AI Agent)"**.

AI ngày nay không chỉ trả lời câu hỏi. AI có thể được giao một mục tiêu, được cấp công cụ, rồi tự thực hiện một chuỗi việc như đọc thông tin, đối chiếu, soạn nội dung, gửi đi và báo cáo lại. Một AI được giao việc như vậy gọi là **tác tử AI (AI Agent)**.

Để dùng agent, bạn không cần biết lập trình. Điều quan trọng nhất là hiểu rõ công việc của mình và biết **giao việc cho AI một cách đúng đắn và an toàn**: chọn đúng việc, dặn rõ cách làm, đặt giới hạn, theo dõi kết quả. Đó chính là những gì khóa học này trang bị cho bạn.

Tài liệu này tóm lược kiến thức của từng buổi học. Bạn nên đọc trước mỗi buổi, đánh dấu chỗ chưa rõ để trao đổi trên lớp, và dùng lại tài liệu khi bắt đầu áp dụng ở nơi làm việc.

Chúc bạn học tốt.

@RIGHT HỌC VIỆN DESIGN24

@FRONT CÁCH SỬ DỤNG TÀI LIỆU

#### Nội dung khóa học

1. **Nền tảng về AI và AI Agent:** AI hoạt động thế nào, agent là gì, gồm những thành phần nào.
2. **Thiết kế và giao việc:** chọn việc phù hợp, viết bản hướng dẫn, chọn công cụ và dữ liệu.
3. **An toàn và tuân thủ:** phân quyền, kiểm soát rủi ro, bảo vệ dữ liệu.
4. **Vận hành và cải tiến:** theo dõi, đo lường, xử lý sự cố, triển khai trong tổ chức.
5. **Đánh giá cuối khóa:** trình bày hồ sơ thiết kế agent và nhận chứng chỉ.

Khóa học gồm 13 buổi, mỗi buổi 90 phút.

#### Cách đọc

Mỗi chương trình bày kiến thức theo các mục đánh số. Những ý quan trọng nhất được đặt trong khung **Ghi nhớ**. Cuối mỗi phần có vài câu **tự kiểm tra**; đáp án ở Phụ lục 5. Ba chương có bài thực hành (chương 4, 5 và 7), kết quả của các bài này là phần chính của **hồ sơ thiết kế agent** bạn nộp cuối khóa.

#### Nguyên tắc khi thực hành

- Không đưa mật khẩu, mã OTP hay số tài khoản vào bất kỳ công cụ AI nào.
- Không dùng thông tin thật của khách hàng, bệnh nhân, học sinh hay nhân viên; dùng thông tin giả khi thử nghiệm.
- Không kết nối AI với tài khoản thật của nơi làm việc trong giờ học.

@TOC
@}
