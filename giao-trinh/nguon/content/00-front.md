@FRONT0 LỜI NÓI ĐẦU

Chỉ trong hai, ba năm, trí tuệ nhân tạo (AI) đã đi từ chỗ "biết trò chuyện" đến chỗ "biết làm việc". Người dùng không chỉ hỏi AI một câu rồi chép câu trả lời, mà có thể giao cho AI cả một chuỗi công việc: tìm thông tin, kiểm tra, soạn nội dung, đăng bài, báo cáo. Một AI được giao việc như vậy, có công cụ trong tay và tự quyết định bước tiếp theo, được gọi là **AI Agent** (tác tử AI).

Nhiều người nghĩ rằng muốn dùng agent thì phải biết lập trình. Thực tế cho thấy điều ngược lại: phần quan trọng nhất của một agent là **bản hướng dẫn công việc**, và bản hướng dẫn đó được viết bằng tiếng Việt thông thường. Người hiểu rõ công việc của mình, biết điều gì được làm, điều gì cấm, kết quả thế nào mới đạt, chính là người phù hợp nhất để "dạy" agent.

Giáo trình này dùng một hệ thống thật làm ví dụ xuyên suốt: **Tìm Việc Số** (timviecso.vn) của Học viện Design24. Mỗi ngày, một agent tự gom tin tuyển dụng ở Cần Thơ, Đồng bằng sông Cửu Long và TP. Hồ Chí Minh, lọc tin lừa đảo, dựng video bản tin có người dẫn AI, đăng lên Facebook, TikTok, YouTube, đưa tin lên website và làm báo cáo hiệu quả hằng tuần. Hệ thống này có cả thành công lẫn sự cố, và cả hai đều là bài học quý.

Giáo trình gồm 5 phần, 14 chương và 6 phụ lục. Học viên không phải đọc hay viết code. Mỗi công cụ của agent được giải thích như một "nút bấm" mà agent được phép bấm, và mọi giới hạn an toàn được trình bày bằng ngôn ngữ thường.

Ban biên soạn mong nhận được ý kiến đóng góp của giảng viên, học viên và các đơn vị sử dụng để giáo trình ngày càng hoàn thiện.

@RIGHT BAN BIÊN SOẠN

@FRONT HƯỚNG DẪN SỬ DỤNG GIÁO TRÌNH

#### Cấu trúc mỗi phần

- **Thông tin chung:** thời lượng, hình thức, công cụ sử dụng.
- **Mục tiêu:** những gì học viên phải đạt được sau khi học.
- **Phân bổ thời gian:** gợi ý lịch giảng dạy theo tiết (mỗi tiết 45 phút).
- **Nội dung chi tiết:** các chương, mục, bảng biểu, ghi chú và bài thực hành.
- **Câu hỏi ôn tập** và **Yêu cầu đạt:** dùng để tự kiểm tra và làm ngân hàng đề thi.

#### Các ký hiệu trong giáo trình

| Ký hiệu | Ý nghĩa |
| --- | --- |
| 💡 Ghi nhớ / Mẹo | Kiến thức cốt lõi hoặc kinh nghiệm thực tế cần lưu ý |
| ⚠️ An toàn | Nội dung liên quan trực tiếp đến rủi ro khi để agent tự làm việc |
| 📌 Quan trọng | Nguyên tắc bắt buộc phải tuân thủ |
| Khung "Tình huống thật" | Câu chuyện lấy từ hệ thống Tìm Việc Số |

#### Đối với giảng viên

- Đọc trước bản hướng dẫn ROUTINE.md của hệ thống Tìm Việc Số (bản mới nhất) để cập nhật ví dụ, vì hệ thống thay đổi theo từng tuần.
- Khi hệ thống Tìm Việc Số thay đổi (luật mới, công cụ mới), cập nhật ví dụ trong bài giảng cho khớp.
- Không cho học viên kết nối agent với tài khoản thật (mạng xã hội, email, ngân hàng) trong giờ học. Mọi bài thực hành dùng Claude.ai ở chế độ trò chuyện hoặc dữ liệu giả.

#### Đối với học viên

- Đọc trước nội dung bài học, mang theo "hồ sơ agent" của mình (các bài tập tích lũy) trong mọi buổi học.
- Tuân thủ tuyệt đối các nội dung ⚠️ An toàn và 📌 Quan trọng.
- Không dán mật khẩu, mã OTP, số tài khoản hay dữ liệu khách hàng thật vào bất kỳ công cụ AI nào khi thực hành.

@TOC

@FRONT CHƯƠNG TRÌNH ĐÀO TẠO CHI TIẾT

@CENTER **LỚP "TỰ ĐỘNG HÓA CÔNG VIỆC VỚI TÁC TỬ AI (AI AGENT)"**

- **Thời lượng:** 13 buổi, mỗi buổi 2 tiết (90 phút): 12 buổi học và 1 buổi kiểm tra. Lịch học đề xuất: 2 buổi mỗi tuần, khoảng 7 tuần.
- **Đối tượng:** người đi làm văn phòng, chủ cửa hàng, người làm nội dung, quản lý nhóm nhỏ; không yêu cầu biết lập trình; biết dùng máy tính và trình duyệt web.
- **Công cụ:** máy tính có trình duyệt, tài khoản Claude.ai (bản miễn phí đủ dùng cho phần lớn bài thực hành), giấy bút.
- **Quy mô lớp đề xuất:** tối đa 20 học viên.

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

> 💡 **Ghi chú:** Dự án cuối khóa được làm dần qua từng buổi. Mỗi bài thực hành là một phần của "hồ sơ agent", nên học viên đi đủ các buổi sẽ có sẵn gần trọn bài nộp cuối khóa.

@SEC 📚 NỘI DUNG CHƯƠNG TRÌNH

#### PHẦN 1: HIỂU ĐÚNG VỀ AI AGENT (3 buổi)

- Chatbot, tự động hóa và AI Agent: giống và khác
- Bốn mảnh ghép của một agent: bộ não AI, công cụ, bản hướng dẫn, lịch chạy
- Khi nào nên dùng agent, khi nào không

#### PHẦN 2: GIAO VIỆC CHO AGENT (3 buổi)

- Viết bản hướng dẫn công việc (SOP) cho agent
- Công cụ: những "nút bấm" của agent
- Agent làm việc với dữ liệu: lọc, cân bằng, loại tin xấu

#### PHẦN 3: GIỮ AGENT AN TOÀN (3 buổi)

- Quyền hạn và chạy không người trông
- Hàng rào an toàn: dặn bằng lời và khóa cứng bằng công cụ
- Bí mật, tài khoản và dữ liệu riêng tư

#### PHẦN 4: VẬN HÀNH VÀ CẢI TIẾN (3 buổi)

- Chạy lại không gây hậu quả kép
- Học từ sự cố: từ biên bản đến luật mới
- Kiểm tra chất lượng và vòng cải tiến bằng số liệu

#### PHẦN 5: DỰ ÁN CUỐI KHÓA, KIỂM TRA VÀ CHỨNG CHỈ (1 buổi)

- Trình bày hồ sơ agent, thi trắc nghiệm, phản biện tình huống
- Xét kết quả, cấp chứng chỉ, tổng kết khóa học
