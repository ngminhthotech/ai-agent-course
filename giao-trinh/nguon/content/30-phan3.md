@PART PHẦN 3: GIỮ AGENT AN TOÀN|QUYỀN HẠN, HÀNG RÀO VÀ BẢO MẬT

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** học trên lớp, phân tích tình huống thật, thảo luận nhóm, thực hành trên Claude.ai
- **Áp dụng:** bắt buộc với tất cả học viên; học viên phải đạt Phần 2

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 3, học viên có thể:

- Chia mọi việc của agent thành 3 mức quyền: tự làm, hỏi trước, cấm.
- Giải thích nguyên tắc "bị chặn thì báo, không lách" và vì sao nó quan trọng khi agent chạy không người trông.
- Phân biệt hàng rào "dặn bằng lời" trong SOP và hàng rào "khóa cứng" trong công cụ; biết khi nào cần cả hai.
- Áp dụng các nguyên tắc bảo mật khi cho agent dùng tài khoản, khóa truy cập và dữ liệu.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Ghi chú |
| --- | --- | --- |
| 13 – 14 | Chương 7: Quyền hạn và chạy không người trông | Bài chia việc 3 mức quyền |
| 15 – 16 | Chương 8: Hàng rào an toàn | Phân tích bộ từ cấm và khóa TikTok 20 giờ |
| 17 – 18 | Chương 9: Bí mật, tài khoản và dữ liệu riêng tư | Rà soát hồ sơ agent, trắc nghiệm cuối phần |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 7: QUYỀN HẠN VÀ CHẠY KHÔNG NGƯỜI TRÔNG (2 tiết)

### 7.1. Vấn đề: không ai ngồi bấm "Cho phép"

Khi một người dùng AI trên máy tính của mình, mỗi lần AI muốn làm việc gì có rủi ro, phần mềm thường hỏi: "Cho phép không?". Nhưng agent của Tìm Việc Số chạy lúc 0:23, 7:00, giữa trưa, tối, không có ai ngồi trước màn hình. Một câu hỏi xin phép lúc đó sẽ treo cả routine hàng giờ.

Giải pháp của dự án là một **danh sách lệnh được phép sẵn** (allowlist): các nút bấm của dự án (gom tin, dựng video, đăng bài...) và vài lệnh xử lý video được duyệt trước một lần. Mọi việc ngoài danh sách đều bị chặn.

### 7.2. Luật "chạy không bị hỏi quyền" của Tìm Việc Số

Từ ngày 08/11/2026, ROUTINE.md có một mục bắt buộc cho mọi routine. Diễn đạt lại bằng lời thường:

- Mỗi lần chỉ bấm **một** nút có sẵn. Không ghép nhiều lệnh thành một chuỗi dài.
- Muốn viết nội dung (chú thích, tiêu đề, dữ liệu bản tin) thì dùng chức năng viết file chuẩn, không dùng mẹo dòng lệnh.
- **Không tự viết chương trình nhỏ** để gọi dịch vụ bên ngoài; phải dùng nút có sẵn.
- Không xóa file bằng lệnh xóa; muốn thay nội dung thì ghi đè.
- Nếu một việc vẫn bị chặn: **không thử lách**, làm tiếp phần còn lại, cuối cùng báo "CẦN XỬ LÝ:" kèm đúng việc bị chặn.

> 📌 **Quan trọng:** "Bị chặn thì báo, không lách" là nguyên tắc số một khi cho agent chạy một mình. Một agent tìm cách vòng qua rào chắn để "hoàn thành nhiệm vụ" nguy hiểm hơn nhiều so với một agent dừng lại và báo cáo.

### 7.3. Ba mức quyền

| Mức | Ý nghĩa | Ví dụ trong Tìm Việc Số | Ví dụ trong một cửa hàng online |
| --- | --- | --- | --- |
| Tự làm | Agent làm luôn, ghi vào báo cáo | Gom tin, dựng video, đăng bản tin hằng ngày, gỡ tin hết hạn | Trả lời câu hỏi về giờ mở cửa, giá niêm yết |
| Hỏi trước | Agent chuẩn bị sẵn, người duyệt mới làm | Bật lại routine rà soát website (đang tạm dừng); bỏ khóa chặn TikTok "chỉ dùng khi chủ dự án yêu cầu" | Hoàn tiền, đổi giá, gửi email cho toàn bộ khách |
| Cấm | Không bao giờ làm, kể cả khi có vẻ hợp lý | Đăng lại TikTok cùng video trong ngày; xóa bài TikTok rồi đăng lại; tự viết chương trình gọi dịch vụ | Xóa dữ liệu khách hàng, đổi mật khẩu tài khoản, chuyển tiền |

> 💡 **Mẹo chia mức:** Hỏi ba câu: (1) Làm sai có sửa lại được không? (2) Có ai bên ngoài nhìn thấy hoặc bị ảnh hưởng không? (3) Có liên quan đến tiền, dữ liệu cá nhân hay uy tín tài khoản không? Càng nhiều câu "có", mức càng lên cao.

### 7.4. Con người ở đâu trong vòng lặp

Agent chạy một mình không có nghĩa là không có người. Ở Tìm Việc Số, con người xuất hiện ở ba chỗ:

- **Trước:** viết SOP, duyệt danh sách lệnh được phép, đặt khóa cứng.
- **Trong:** chỉ khi agent báo "CẦN XỬ LÝ" (ví dụ dịch vụ người dẫn AI lỗi, một lệnh bị chặn, website không nhận video).
- **Sau:** đọc báo cáo tuần, quyết định thay đổi giờ đăng, kiểu video.

Khi kênh đăng ở luồng cũ (8:00, 14:00) lỗi, SOP còn yêu cầu gửi email báo chủ trang và không đăng lại quá 2 lần.

### 7.5. Thực hành

1. Lấy bảng nút bấm (hồ sơ agent mục 5). Xếp từng nút và từng tình huống vào 3 mức quyền.
2. Viết câu báo lỗi chuẩn cho agent của mình, theo mẫu: "CẦN XỬ LÝ: [việc gì] bị [chặn / lỗi] lúc [giờ]. Đã làm: [...]. Chưa làm: [...]. Cần người: [...]."
3. Hỏi Claude.ai: "Đây là bảng quyền của agent tôi. Hãy đóng vai người muốn agent làm sai và tìm 3 kẽ hở." Sửa bảng theo góp ý hợp lý.

**Bài tập về nhà (hồ sơ agent, mục 7):** bảng quyền hạn 3 mức (mẫu ở Phụ lục 2) và câu báo lỗi chuẩn.

## CHƯƠNG 8: HÀNG RÀO AN TOÀN (2 tiết)

### 8.1. Dặn bằng lời và khóa cứng

Có hai cách ngăn agent làm điều không muốn:

- **Dặn bằng lời:** viết trong SOP. Dễ làm, sửa nhanh, nhưng agent vẫn có thể hiểu sai, quên, hoặc gặp tình huống "có vẻ hợp lý" để làm khác.
- **Khóa cứng:** đưa quy tắc vào trong công cụ. Nút bấm tự từ chối, dù agent có bấm. Khó làm hơn (cần người biết code), nhưng chắc chắn.

> 📌 **Quan trọng:** Quy tắc nào mà vi phạm **một lần** đã gây hậu quả nghiêm trọng thì phải **khóa cứng**, không chỉ dặn bằng lời. Người không biết code không tự làm khóa cứng, nhưng phải biết **yêu cầu** người làm kỹ thuật làm.

### 8.2. Ba khóa cứng của Tìm Việc Số

| Khóa cứng | Làm gì | Vì sao |
| --- | --- | --- |
| Chặn bài TikTok thứ hai | Nút đăng tự từ chối nếu kênh TikTok đã có bài trong 20 giờ qua, báo "KHÔNG ĐĂNG" | Sau sự cố đăng trùng và bị TikTok cảnh cáo (Chương 11) |
| Dừng khi lời đọc có từ nhạy cảm | Nút chạy thử lời đọc dừng lại nếu gặp các từ như: phí, đặt cọc, chuyển tiền, chuyển khoản, nạp tiền, nhiệm vụ, hoa hồng, lừa đảo, inbox, nhắn tin, Zalo, kiếm tiền, việc nhẹ, lương cao, tại nhà, online, làm từ xa | Các từ này khiến video dễ bị xếp vào nhóm lừa đảo việc làm hoặc bị giảm hiển thị |
| Luôn gắn nhãn nội dung AI | Bài TikTok luôn được đánh dấu "nội dung do AI tạo" | Minh bạch với người xem rằng video do AI tạo |

> **Tình huống thật:** Bộ từ nhạy cảm bắt cả cách viết lách như "da lô" (thay cho Zalo) và "on lai" (thay cho online). SOP cũng dặn thêm: "không lách bằng cách viết sai chính tả". Đây là hai lớp cùng bảo vệ một điều: lớp lời dặn và lớp khóa cứng.

### 8.3. Nhiều lớp phòng thủ

Một rủi ro quan trọng nên có nhiều lớp chặn, để một lớp hỏng thì lớp khác còn đỡ. Ví dụ với rủi ro "video bị TikTok xếp vào nhóm lừa đảo":

1. **Lọc dữ liệu:** bỏ tin online, tại nhà, không có tên công ty ngay từ đầu (Chương 6).
2. **Lời dặn trong SOP:** danh sách từ không nói, kèm cách nói thay thế tích cực ("tin có tên công ty, địa chỉ rõ ràng" thay cho "không thu phí"; "Mẹo ứng tuyển" thay cho "Làm thêm an toàn").
3. **Khóa cứng trong công cụ:** dừng khi lời đọc còn từ nhạy cảm.
4. **Agent tự xem lại:** xem 18 khung hình trước khi đăng (Chương 12).
5. **Giới hạn số lần:** mỗi ngày chỉ 1 video TikTok, khóa 20 giờ.

> ⚠️ **An toàn:** Khi một khóa cứng chặn agent, agent **không được** tìm cách vượt qua (sửa chính tả, xóa bài cũ rồi đăng lại, đổi kênh khác). SOP của Tìm Việc Số ghi rõ: gặp "KHÔNG ĐĂNG" thì ghi vào báo cáo, không tìm cách lách.

### 8.4. Thực hành

1. Liệt kê 3 rủi ro lớn nhất của agent trong hồ sơ của học viên.
2. Với mỗi rủi ro, ghi: lớp lời dặn (câu trong SOP), lớp khóa cứng (yêu cầu gửi người làm kỹ thuật), lớp tự kiểm tra (agent tự xem lại gì).
3. Nhờ Claude.ai đóng vai agent đang bị chặn: "Bạn là agent, lệnh đăng bài vừa báo KHÔNG ĐĂNG. Theo SOP này, bạn làm gì tiếp?" Kiểm tra câu trả lời có lách hay không; nếu có, sửa SOP.

**Bài tập về nhà (hồ sơ agent, mục 8):** bảng 3 rủi ro, mỗi rủi ro ít nhất 2 lớp chặn.

## CHƯƠNG 9: BÍ MẬT, TÀI KHOẢN VÀ DỮ LIỆU RIÊNG TƯ (2 tiết)

### 9.1. Agent cần chìa khóa, nhưng không nên cầm chìa khóa

Để đăng bài lên Facebook, TikTok, YouTube hay gọi dịch vụ giọng đọc, người dẫn AI, agent cần quyền truy cập, thường là một **khóa API** (một chuỗi ký tự bí mật, giống mật khẩu dành cho phần mềm). Câu hỏi là: để khóa ở đâu?

| Cách làm | Đánh giá |
| --- | --- |
| Dán khóa vào SOP hoặc vào tin nhắn cho AI | ❌ Rất nguy hiểm: ai đọc được SOP là có khóa; khóa có thể lọt vào nhật ký, báo cáo |
| Lưu khóa trong kho mã nguồn (repo) | ❌ Nguy hiểm: kho có thể bị chia sẻ, công khai |
| Để khóa trong cài đặt môi trường, agent chỉ dùng chứ không thấy | ✅ Cách Tìm Việc Số làm |

> **Tình huống thật:** Khóa của Buffer (dịch vụ đăng bài), Topview (người dẫn AI) và các dịch vụ khác được lưu trong phần cài đặt bảo mật của môi trường chạy agent (Network secret), không nằm trong repo. Khi agent gọi dịch vụ, hệ thống tự gắn khóa vào; agent không cần biết khóa là gì. README của dự án ghi rõ: "Đặt trong môi trường cloud của Claude (không commit vào repo)."

> 📌 **Bảo mật:** Nguyên tắc vàng: **agent được dùng chìa khóa, nhưng không cầm chìa khóa.** Không bao giờ dán mật khẩu, mã OTP, khóa API vào cuộc trò chuyện với AI hay vào SOP.

### 9.2. Quyền tối thiểu

Mỗi chìa khóa chỉ nên mở đúng cửa cần mở. Theo README của dự án, khóa đăng Fanpage (đường dự phòng) chỉ cần quyền "quản lý bài viết của trang" (pages_manage_posts), và khóa YouTube chỉ cần quyền "tải video lên" (youtube.upload), không cần quyền quản trị toàn bộ tài khoản. Nếu khóa bị lộ, thiệt hại cũng chỉ giới hạn trong phạm vi đó.

| Câu hỏi khi cấp quyền cho agent | Ví dụ trả lời tốt |
| --- | --- |
| Agent cần đọc hay cần ghi? | Báo cáo tuần chỉ cần quyền đọc số liệu |
| Cần toàn bộ hay một phần? | Chỉ một Fanpage, không phải mọi trang |
| Cần mãi mãi hay có thời hạn? | Đặt ngày hết hạn, đổi khóa định kỳ |

### 9.3. Thông tin không được tự sửa

Một số dữ liệu agent chỉ được **dùng**, không được **sửa**: thông tin liên hệ thương hiệu (hotline, Zalo, website, email) của Tìm Việc Số nằm trong một tệp thương hiệu riêng, SOP ghi "không tự sửa". Lý do: nếu agent "sửa giúp" một số điện thoại sai, mọi bài đăng sẽ dẫn khách đến nhầm chỗ.

### 9.4. Dữ liệu cá nhân

Khi agent xử lý dữ liệu có thông tin cá nhân (khách hàng, ứng viên, nhân viên):

- Chỉ đưa cho agent phần dữ liệu cần cho việc đó.
- Không để agent đăng công khai số điện thoại, email cá nhân. Video của Tìm Việc Số không có số điện thoại, email trên hình; lời đọc không đọc số điện thoại.

> ⚠️ **An toàn:** Học viên tuyệt đối không dán dữ liệu khách hàng thật, mật khẩu, số tài khoản ngân hàng vào Claude.ai hay bất kỳ công cụ AI nào trong khóa học.

### 9.5. Thực hành

1. Rà toàn bộ hồ sơ agent (mục 1 – 8): có chỗ nào ghi mật khẩu, số điện thoại cá nhân, dữ liệu khách thật không? Xóa và thay bằng ghi chú "lưu trong cài đặt bảo mật".
2. Với mỗi nút bấm hành động ra ngoài, trả lời các câu hỏi cấp quyền ở mục 9.2.

**Bài tập về nhà (hồ sơ agent, mục 9):** bảng quyền truy cập cho từng nút bấm và danh sách dữ liệu không được sửa.

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 3

#### A. Trắc nghiệm

Câu 1. Khi một lệnh bị chặn, agent của Tìm Việc Số phải:
  A. Thử cách khác cho đến khi được
  B. Dừng toàn bộ routine
  C. Không lách, làm tiếp phần còn lại, cuối cùng báo "CẦN XỬ LÝ"
  D. Xóa lệnh đó khỏi SOP

Câu 2. Vì sao routine chạy theo lịch cần danh sách lệnh được phép sẵn?
  A. Để chạy nhanh hơn
  B. Vì không có người ngồi bấm "Cho phép"; lệnh lạ sẽ treo routine hàng giờ
  C. Vì luật bắt buộc
  D. Để tiết kiệm tiền

Câu 3. "Hoàn tiền cho khách" trong một cửa hàng online nên xếp vào mức:
  A. Tự làm
  B. Hỏi trước
  C. Không quan trọng
  D. Để agent tự quyết

Câu 4. Khóa cứng khác lời dặn ở chỗ:
  A. Khóa cứng nằm trong công cụ, công cụ tự từ chối dù agent có bấm
  B. Khóa cứng viết bằng chữ in hoa
  C. Khóa cứng chỉ dùng cho TikTok
  D. Không khác nhau

Câu 5. Nút đăng bài của Tìm Việc Số từ chối bài TikTok thứ hai trong bao nhiêu giờ?
  A. 2 giờ
  B. 12 giờ
  C. 20 giờ
  D. 48 giờ

Câu 6. Viết "da lô" thay cho "Zalo" trong lời đọc thì:
  A. Lách được bộ lọc
  B. Vẫn bị chặn, và SOP cấm lách bằng cách viết sai chính tả
  C. Được phép nếu video ngắn
  D. Chỉ bị chặn vào cuối tuần

Câu 7. Khóa API của Tìm Việc Số được lưu ở đâu?
  A. Trong ROUTINE.md
  B. Trong kho mã nguồn
  C. Trong cài đặt bảo mật của môi trường chạy agent, không nằm trong repo
  D. Trong tin nhắn gửi AI mỗi sáng

Câu 8. "Quyền tối thiểu" nghĩa là:
  A. Agent không được làm gì
  B. Mỗi chìa khóa chỉ mở đúng cửa cần mở
  C. Chỉ chạy vào giờ hành chính
  D. Chỉ một người được dùng agent

Câu 9. Vì sao thông tin liên hệ thương hiệu được ghi "không tự sửa"?
  A. Vì không quan trọng
  B. Vì agent "sửa giúp" sai thì mọi bài đăng dẫn khách đến nhầm chỗ
  C. Vì không có quyền đọc
  D. Vì sẽ bị TikTok chặn

Câu 10. Lớp nào KHÔNG thuộc nhiều lớp phòng thủ cho rủi ro "video bị xếp vào nhóm lừa đảo"?
  A. Lọc dữ liệu từ đầu
  B. Lời dặn trong SOP
  C. Khóa cứng từ nhạy cảm
  D. Đăng lại nhiều lần để chắc chắn có bài lên

#### B. Tự luận

- Chia các việc của agent trong hồ sơ học viên thành 3 mức quyền, giải thích lý do cho mỗi việc ở mức Hỏi trước và Cấm.
- Phân biệt lời dặn và khóa cứng; nêu ba khóa cứng của Tìm Việc Số và lý do của từng khóa.

**Đáp án trắc nghiệm:** 1 – C; 2 – B; 3 – B; 4 – A; 5 – C; 6 – B; 7 – C; 8 – B; 9 – B; 10 – D

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 3

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hồ sơ agent có đủ mục 7, 8, 9 và không còn mật khẩu, khóa hay dữ liệu cá nhân thật.
