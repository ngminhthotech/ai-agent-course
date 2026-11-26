@PART PHẦN 2: GIAO VIỆC CHO AGENT|VIẾT HƯỚNG DẪN, CHỌN CÔNG CỤ, ĐẶT QUY TẮC DỮ LIỆU

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** đọc và sửa SOP mẫu, viết SOP trên giấy, thử SOP với Claude.ai, thiết kế bảng nút bấm theo nhóm
- **Chuẩn bị của giảng viên:** SOP mẫu của cửa hàng bán lẻ in cho từng nhóm (mục 4.3), phiếu "bảy lỗi", mẫu SOP trống (Phụ lục 1)
- **Áp dụng:** bắt buộc với tất cả học viên; học viên phải đạt Phần 1

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 2, học viên có thể:

- Viết một bản hướng dẫn công việc (SOP) cho agent theo khung 8 mục, đủ rõ để agent làm đúng mà không cần hỏi lại.
- Giải thích vì sao mỗi quy tắc nên đi kèm lý do.
- Nêu 6 đặc điểm của một công cụ tốt cho agent và phân loại công cụ theo mức rủi ro.
- Viết bộ quy tắc lọc và ưu tiên dữ liệu bằng lời, phân biệt phần công cụ làm và phần agent phán đoán.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Hoạt động chính |
| --- | --- | --- |
| 7 – 8 | Chương 4: Viết bản hướng dẫn công việc (SOP) cho agent | Sửa SOP kém, viết SOP 1 trang, thử với AI |
| 9 – 10 | Chương 5: Công cụ, những "nút bấm" của agent | Thiết kế bảng nút bấm theo nhóm |
| 11 – 12 | Chương 6: Agent làm việc với dữ liệu | Bài tính ưu tiên, viết bộ lọc 2 tầng, trắc nghiệm |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 4: VIẾT BẢN HƯỚNG DẪN CÔNG VIỆC (SOP) CHO AGENT (2 tiết)

### 4.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Chiếu một SOP viết kém, hỏi "agent sẽ làm sai ở đâu?" | Tìm lỗi |
| Giảng giải | 25 phút | Khung 8 mục, đọc chú giải SOP mẫu, bảy lỗi thường gặp | Ghi chép |
| Thực hành 1 | 15 phút | Phát phiếu bảy lỗi | Viết lại câu kém theo cặp |
| Thực hành 2 | 25 phút | Hướng dẫn viết SOP và thử với AI | Viết SOP cá nhân |
| Chốt bài | 15 phút | Hai học viên đọc SOP, lớp góp ý | Sửa SOP |

### 4.2. SOP là gì và vì sao quan trọng nhất

**SOP** (Standard Operating Procedure, quy trình thao tác chuẩn) là văn bản mô tả một công việc được làm như thế nào: theo bước nào, với tiêu chuẩn nào. Với agent, SOP là thứ quyết định agent làm đúng hay sai. Mô hình AI có thể rất giỏi, nhưng nếu hướng dẫn mơ hồ, agent sẽ tự đoán, và đoán thì có lúc sai.

> 💡 **Ghi nhớ:** Viết SOP cho agent như viết cho một nhân viên mới rất giỏi nhưng **chưa từng làm ở công ty bạn**, và **không thể gọi điện hỏi bạn** khi đang làm.

### 4.3. Khung SOP 8 mục và SOP mẫu của cửa hàng

| Mục | Trả lời câu hỏi | SOP "xử lý đơn buổi sáng" của cửa hàng |
| --- | --- | --- |
| 1. Mục tiêu | Làm xong thì có gì? | Mọi đơn mới từ 17:00 hôm qua đến 7:00 hôm nay được xác nhận hoặc được đánh dấu chờ duyệt |
| 2. Thời điểm | Khi nào chạy? | 7:00 mỗi sáng, kể cả Chủ nhật |
| 3. Các bước | Làm gì trước, gì sau, dùng nút nào? | Đọc đơn mới; với mỗi đơn xem tồn kho; đủ hàng thì gửi tin xác nhận; thiếu hàng hoặc thiếu thông tin thì soạn tin, đánh dấu chờ duyệt; ghi báo cáo |
| 4. Mẫu chuẩn | Kết quả tốt trông như thế nào? | Tin xác nhận mẫu: "Cửa hàng cảm ơn anh/chị [tên] đã đặt [sản phẩm]. Đơn sẽ giao trong 2 – 3 ngày." |
| 5. Tiêu chí kiểm tra | Thế nào là đạt? | Tên khách, sản phẩm, số lượng trong tin trùng với đơn; không có đơn nào bị bỏ sót |
| 6. Điều cấm | Tuyệt đối không làm gì? | Không tự hủy đơn; không tự giảm giá; không hứa giao trong ngày (vì cửa hàng không có dịch vụ đó) |
| 7. Khi gặp lỗi | Làm gì, báo thế nào? | Không thử lách; xử lý tiếp các đơn khác; cuối cùng ghi "CẦN XỬ LÝ:" kèm đúng lỗi |
| 8. Báo cáo | Kết thúc ghi lại gì, ở đâu? | Số đơn đã xác nhận, số đơn chờ duyệt và lý do, ghi vào trang "Nhật ký" của bảng tính |

### 4.4. Năm kỹ thuật viết SOP

| Kỹ thuật | Ví dụ |
| --- | --- |
| Nói rõ điều **không được** làm, không chỉ điều phải làm | "Gửi tin theo thứ tự đơn, không gộp hai đơn của cùng khách thành một tin" |
| Quy tắc đi kèm **lý do** | "Không hứa giao trong ngày, vì cửa hàng không có dịch vụ đó và khách sẽ khiếu nại" |
| Phần cần giống hệt mỗi lần thì viết sẵn **nguyên văn** | Câu cảm ơn mở đầu của mọi tin xác nhận |
| Ghi **ngày hiệu lực** | "Áp dụng từ 01/12/2026", để biết quy tắc nào mới, quy tắc nào cũ |
| Nói trước **phương án khi một phần hỏng** | "Không xem được tồn kho: vẫn xác nhận đơn có sản phẩm bán chạy, các đơn khác để chờ duyệt" |

> 📌 **Quan trọng:** Mỗi quy tắc nên có lý do. Agent gặp tình huống chưa được dặn sẽ dựa vào lý do để quyết định. Biết rằng "không hứa giao trong ngày vì không có dịch vụ đó", agent sẽ tự hiểu cũng không nên hứa "giao hỏa tốc", dù không ai liệt kê.

### 4.5. Bảy lỗi thường gặp khi viết SOP

| Lỗi | Ví dụ viết kém | Viết lại |
| --- | --- | --- |
| Mơ hồ | "Trả lời khách thân thiện" | "Xưng 'cửa hàng', gọi khách là 'anh/chị', tối đa 3 câu" |
| Thiếu số lượng | "Đăng vài bài" | "Mỗi ngày đúng 1 bài, lúc 16:00" |
| Không có mẫu | "Viết bài hấp dẫn" | Đưa một bài mẫu đạt chuẩn |
| Không nói khi lỗi | (bỏ trống) | "Gửi tin lỗi: ghi lại, không gửi lại quá 2 lần" |
| Cấm mà không nói thay bằng gì | "Không nói sản phẩm chữa bệnh" | "Thay bằng: mô tả đặc điểm, cách dùng, nguồn gốc" |
| Mâu thuẫn | Hai chỗ nói hai giờ đăng bài khác nhau | Rà lại, giữ một con số, ghi ngày hiệu lực |
| Không có tiêu chí xong | (bỏ trống) | "Xong khi mọi đơn mới có trạng thái và đã ghi nhật ký" |

> **Gợi ý giảng dạy:** Phát phiếu chỉ có cột "viết kém", cho các cặp tự viết lại trước rồi mới chiếu cột "viết lại". Lỗi học viên hay mắc nhất là "cấm mà không nói thay bằng gì": hãy hỏi lại "vậy agent nên viết gì?" cho đến khi học viên đưa được câu thay thế.

### 4.6. Thực hành: viết SOP và thử với AI

1. Viết SOP 1 trang cho việc đã chọn ở hồ sơ agent mục 3, theo khung 8 mục (mẫu trống ở Phụ lục 1).
2. Dán SOP vào Claude.ai kèm câu: "Hãy đóng vai một nhân viên mới chỉ có tài liệu này. Liệt kê mọi chỗ bạn chưa rõ hoặc phải tự đoán." Sửa SOP theo danh sách đó, lặp lại đến khi AI không còn câu hỏi quan trọng.

#### Phiếu chấm nhanh SOP (dùng khi học viên chấm chéo)

| Câu hỏi kiểm tra | Có | Chưa |
| --- | --- | --- |
| Đủ 8 mục, có ngày hiệu lực? | ☐ | ☐ |
| Mỗi điều cấm có lý do và cách nói thay thế? | ☐ | ☐ |
| Có mẫu chuẩn và tiêu chí "xong"? | ☐ | ☐ |
| Nói rõ khi gặp lỗi thì làm gì, báo thế nào? | ☐ | ☐ |

> **Gợi ý giảng dạy:** Khi học viên thử SOP với AI, nhắc họ không cần sửa theo mọi câu hỏi của AI. Chỉ sửa những chỗ mà nếu agent đoán sai sẽ gây hậu quả; chi tiết nhỏ có thể để agent tự quyết.

### 4.7. Câu hỏi thảo luận

- SOP dài bao nhiêu là vừa? Dài quá có hại gì?
- Ai trong cơ quan bạn nên là người viết và duyệt SOP cho agent?
- Khi nào nên viết lại toàn bộ SOP thay vì sửa từng dòng?

**Bài tập về nhà (hồ sơ agent, mục 4):** SOP hoàn chỉnh, có ngày hiệu lực.

## CHƯƠNG 5: CÔNG CỤ, NHỮNG "NÚT BẤM" CỦA AGENT (2 tiết)

### 5.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Hỏi: "Agent bán hàng cần những nút nào?" | Kể tên nút |
| Giảng giải | 25 phút | Ba loại nút, sáu đặc điểm của công cụ tốt | Ghi chép |
| Thực hành nhóm | 35 phút | Phát giấy khổ lớn | Mỗi nhóm thiết kế bảng nút cho một tình huống |
| Trình bày và chốt | 20 phút | Các nhóm góp ý chéo, giảng viên chốt | Trình bày 3 phút mỗi nhóm |

### 5.2. Công cụ là gì

**Công cụ** (tool) là một việc cụ thể mà agent được phép thực hiện: đọc một bảng tính, gửi một tin nhắn, đăng một bài, xóa một dòng dữ liệu. Với người không biết code, hãy hình dung mỗi công cụ là **một nút bấm** trên bảng điều khiển. Agent không tự chế ra nút mới; nó chỉ được bấm những nút có sẵn.

### 5.3. Ba loại nút bấm

| Nút bấm của agent bán hàng | Làm gì | Loại |
| --- | --- | --- |
| Đọc đơn mới | Lấy các dòng đơn chưa xử lý trong bảng tính | Đọc |
| Xem tồn kho | Trả về số lượng còn của một sản phẩm | Đọc |
| Soạn tin nháp | Lưu nội dung tin vào cột "nháp", chưa gửi | Tạo nội dung nội bộ |
| Gửi tin cho khách | Gửi tin nhắn qua trang mạng xã hội cho một khách | Hành động ra ngoài |
| Đăng bài trang mạng xã hội | Đăng một bài công khai | Hành động ra ngoài |
| Đánh dấu đơn | Đổi trạng thái đơn: đã xác nhận, chờ duyệt | Tạo nội dung nội bộ |
| Hủy đơn | Xóa đơn khỏi danh sách giao | Hành động ra ngoài (xóa) |

> ⚠️ **An toàn:** Nút loại **Đọc** gần như vô hại. Nút **Tạo nội dung nội bộ** chỉ tạo dữ liệu bên trong, chưa ai bên ngoài thấy. Nút **Hành động ra ngoài** (gửi, đăng, xóa, trả tiền) là nơi rủi ro tập trung: phải có giới hạn chặt nhất (Chương 7, 8).

### 5.4. Sáu đặc điểm của một công cụ tốt

1. **Một nút, một việc trọn vẹn.** Không bắt agent tự ghép 10 thao tác nhỏ. Nút "gửi tin cho khách" tự lấy số khách, tự gửi, tự ghi lại; agent chỉ cần đưa nội dung.
2. **Có chế độ chạy thử.** Nút đăng bài có chế độ "bản nháp": bài được tạo nhưng ẩn, chủ shop xem trước được.
3. **Ghi kết quả ra giấy.** Sau khi gửi, nút ghi "đã gửi lúc 7:05" vào dòng đơn. Lần chạy sau agent đọc lại thay vì phải nhớ.
4. **Báo lỗi bằng lời dễ hiểu, kèm việc nên làm.** Ví dụ: "Không gửi được vì khách đã chặn tin nhắn của trang. Hãy đánh dấu đơn chờ duyệt để chủ shop gọi điện."
5. **Tự chặn việc nguy hiểm.** Nút gửi tin tự từ chối gửi lần thứ hai cho cùng một đơn (Chương 8).
6. **Có phương án dự phòng.** Không gửi được qua trang mạng xã hội thì nút ghi lại để gửi qua tin nhắn điện thoại, không tự ý đổi kênh khác.

> 💡 **Mẹo:** Phần càng cố định và càng nguy hiểm thì càng nên "đóng gói" vào công cụ, để agent chỉ còn quyết định **có bấm hay không**, chứ không phải tự làm từng thao tác.

> **Gợi ý giảng dạy:** Học viên không biết code thường lo "ai làm ra các nút này?". Hãy nói rõ: học viên là người **đặt hàng** nút bấm, giống như đặt thợ làm một chiếc tủ: mô tả cần gì, kích thước bao nhiêu, cấm gì. Việc làm ra nút là của người làm kỹ thuật hoặc của các dịch vụ có sẵn.

### 5.5. Hoạt động nhóm: thiết kế bảng nút bấm

Mỗi nhóm nhận một tình huống: (1) agent trả lời email hỏi thông tin khóa học của một trung tâm; (2) agent tổng hợp chấm công và nhắc nhân viên quên chấm; (3) agent theo dõi bình luận trang mạng xã hội của một quán ăn. Nhóm điền bảng:

| Tên nút | Làm gì | Loại (đọc / tạo nội bộ / ra ngoài) | Có chạy thử không | Kết quả ghi ở đâu |
| --- | --- | --- | --- | --- |
| | | | | |

Sau đó hỏi Claude.ai: "Với danh sách nút bấm này, có nút nào nên gộp lại, nên tách ra, hoặc nên thêm chế độ chạy thử không?"

### 5.6. Câu hỏi thảo luận

- Vì sao không nên cho agent một nút "làm gì cũng được" trên máy tính?
- Nút "hủy đơn" có nên tồn tại không? Nếu có, nên kèm giới hạn gì?

**Bài tập về nhà (hồ sơ agent, mục 5):** bảng nút bấm hoàn chỉnh cho agent của mình, đánh dấu rõ các nút hành động ra ngoài.

## CHƯƠNG 6: AGENT LÀM VIỆC VỚI DỮ LIỆU (2 tiết)

### 6.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Chiếu 10 tin nhắn khách lộn xộn | Đoán tin nào cần người xử lý |
| Giảng giải | 20 phút | Lọc 2 tầng, quy tắc ưu tiên theo trọng số, hạn mức | Ghi chép |
| Thực hành | 25 phút | Bài tính ưu tiên, viết bộ lọc | Làm cá nhân |
| Ôn tập | 35 phút | Trắc nghiệm Phần 2, chữa bài, giải đáp | Làm bài, tự chấm |

### 6.2. Lọc: giữ gì, bỏ gì

Dữ liệu ngoài đời luôn lộn xộn. Tin nhắn khách có câu hỏi giá, khiếu nại, quảng cáo rác, tin nhắn lừa đảo. Bộ lọc tốt gồm hai tầng:

- **Tầng 1, quy tắc cứng (công cụ làm):** bỏ tin nhắn có đường link lạ; bỏ tin nhắn đến từ tài khoản đã bị chặn; gộp nhiều tin liên tiếp của cùng một khách thành một; chỉ lấy tin chưa trả lời.
- **Tầng 2, phán đoán (agent làm):** đọc nội dung để hiểu khách hỏi gì: hỏi giá thì trả lời theo bảng giá; khiếu nại, hỏi về sức khỏe, đòi hoàn tiền thì chuyển người; khách có giọng bực bội thì trả lời ngắn, xin lỗi và báo người.

> 📌 **Quan trọng:** Quy tắc nào viết được thành câu "nếu... thì bỏ" thì giao cho công cụ. Quy tắc nào cần "đọc rồi cảm thấy" thì giao cho agent, và ghi rõ trong SOP các dấu hiệu cần để ý.

### 6.3. Ưu tiên: chọn theo trọng số

Cửa hàng có ba nhóm sản phẩm. Nếu để agent tự chọn sản phẩm đăng bài, agent sẽ chọn mãi nhóm bán chạy. Chủ cửa hàng đặt tỉ lệ mong muốn **Hàng chủ lực 4 : Hàng mới 3 : Quà tặng 2** trong số bài đăng mỗi tháng.

Quy tắc chọn: lấy số bài đã đăng trong tháng của mỗi nhóm chia cho trọng số; nhóm có kết quả **nhỏ nhất** là nhóm đang thiếu nhất, bài tiếp theo thuộc nhóm đó. Hòa thì ưu tiên Hàng chủ lực, rồi Hàng mới, rồi Quà tặng. Nhóm thiếu nhất không còn sản phẩm có hàng thì lấy nhóm kế tiếp.

| Nhóm | Số bài đã đăng | Trọng số | Số bài ÷ trọng số |
| --- | --- | --- | --- |
| Hàng chủ lực | 8 | 4 | 2 |
| Hàng mới | 3 | 3 | **1 (thiếu nhất)** |
| Quà tặng | 4 | 2 | 2 |

Trong ví dụ trên, bài tiếp theo giới thiệu một sản phẩm thuộc nhóm hàng mới.

### 6.4. Hạn mức và giới hạn đầu ra

- **Hạn mức:** mỗi ngày tối đa 1 bài trang mạng xã hội; tối đa 40 tin nhắn tự trả lời; vượt mức thì dừng và báo, vì số tin bất thường thường là dấu hiệu có chuyện (bị spam, có khủng hoảng).
- **Giới hạn vì hình thức đầu ra:** tin nhắn tối đa 3 câu; bài đăng 80 – 150 chữ, có 1 ảnh sản phẩm thật, không quá 3 thẻ (hashtag).

> **Gợi ý giảng dạy:** Bài tính trọng số làm học viên sợ "toán". Hãy làm mẫu một lần bằng phép chia đơn giản trên bảng, nhấn mạnh: học viên không cần tự tính mỗi ngày, chỉ cần **viết quy tắc bằng lời** để agent tính.

### 6.5. Thực hành

1. Bài tính: tháng này đã đăng Hàng chủ lực 12 bài, Hàng mới 9 bài, Quà tặng 7 bài. Bài tiếp theo thuộc nhóm nào? *(Đáp án: 12÷4 = 3; 9÷3 = 3; 7÷2 = 3,5. Hàng chủ lực và Hàng mới hòa ở 3, ưu tiên Hàng chủ lực.)*
2. Viết bộ quy tắc lọc cho dữ liệu trong hồ sơ agent: tầng 1 (quy tắc cứng) và tầng 2 (dấu hiệu agent cần phán đoán).

**Bài tập về nhà (hồ sơ agent, mục 6):** bộ quy tắc lọc 2 tầng, quy tắc ưu tiên và hạn mức (nếu có).

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 2

#### A. Trắc nghiệm

Câu 1. Khung SOP 8 mục **không** bao gồm mục nào?
  A. Mục tiêu
  B. Điều cấm
  C. Mật khẩu tài khoản
  D. Khi gặp lỗi

Câu 2. Vì sao mỗi quy tắc trong SOP nên có lý do?
  A. Để SOP dài hơn
  B. Để agent dựa vào lý do mà xử lý tình huống chưa được dặn
  C. Vì AI không đọc được câu ngắn
  D. Để người quản lý dễ nhớ

Câu 3. Câu SOP nào viết tốt nhất?
  A. "Trả lời khách cho khéo"
  B. "Trả lời nhanh nhất có thể"
  C. "Xưng 'cửa hàng', gọi khách là 'anh/chị', tối đa 3 câu"
  D. "Tùy tình hình mà trả lời"

Câu 4. Ghi ngày hiệu lực trong SOP để:
  A. Trang trí
  B. Biết quy tắc nào mới, quy tắc nào cũ khi có mâu thuẫn
  C. Agent biết hôm nay là ngày mấy
  D. Tính lương

Câu 5. Cách thử SOP nhanh trước khi dùng thật là:
  A. Cho agent chạy thật một tuần rồi xem
  B. Cho AI đóng vai nhân viên mới, liệt kê chỗ chưa rõ
  C. Gửi SOP cho khách hàng đọc
  D. Không cần thử

Câu 6. Nút "gửi tin cho khách" thuộc loại:
  A. Đọc
  B. Tạo nội dung nội bộ
  C. Hành động ra ngoài
  D. Không thuộc loại nào

Câu 7. Đặc điểm "một nút, một việc trọn vẹn" nghĩa là:
  A. Mỗi agent chỉ có một nút
  B. Gom các thao tác nhỏ thành một nút, agent chỉ quyết có bấm hay không
  C. Mỗi nút chỉ được bấm một lần mỗi ngày
  D. Nút phải có một màu

Câu 8. "Bỏ tin nhắn có đường link lạ" nên giao cho:
  A. Agent phán đoán
  B. Công cụ, vì viết được thành quy tắc "nếu... thì bỏ"
  C. Chủ cửa hàng làm tay
  D. Khách hàng

Câu 9. Tháng này đã đăng Hàng chủ lực 8, Hàng mới 6, Quà tặng 2 bài; tỉ lệ 4 : 3 : 2. Bài tiếp theo thuộc nhóm:
  A. Hàng chủ lực
  B. Hàng mới
  C. Quà tặng
  D. Nhóm nào cũng được

Câu 10. Vì sao nên đặt hạn mức "tối đa 40 tin nhắn tự trả lời mỗi ngày"?
  A. Để tiết kiệm điện
  B. Số tin bất thường thường là dấu hiệu có chuyện, cần người xem
  C. Vì AI chỉ đọc được 40 tin
  D. Vì khách không thích được trả lời

#### B. Tự luận

- Chọn một câu SOP viết kém trong công việc của bạn, chỉ ra lỗi và viết lại.
- Thiết kế bảng nút bấm cho một agent trả lời email khách hàng; đánh dấu nút hành động ra ngoài và nêu nút nào cần chế độ chạy thử.
- Viết bộ lọc 2 tầng cho dữ liệu agent của bạn, giải thích vì sao mỗi quy tắc thuộc tầng đó.

**Đáp án trắc nghiệm:** 1 – C; 2 – B; 3 – C; 4 – B; 5 – B; 6 – C; 7 – B; 8 – B; 9 – C; 10 – B

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 2

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hoàn thành hồ sơ agent mục 4, 5, 6: SOP 8 mục có ngày hiệu lực, bảng nút bấm, bộ quy tắc lọc 2 tầng.
