@PART PHẦN 2: GIAO VIỆC CHO AGENT|VIẾT HƯỚNG DẪN, CHỌN CÔNG CỤ, ĐẶT QUY TẮC DỮ LIỆU

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** học trên lớp; đọc và phân tích bản hướng dẫn ROUTINE.md của Tìm Việc Số; thực hành viết SOP trên giấy và thử với Claude.ai
- **Áp dụng:** bắt buộc với tất cả học viên; học viên phải đạt Phần 1

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 2, học viên có thể:

- Viết một bản hướng dẫn công việc (SOP) cho agent theo khung 8 mục, đủ rõ để agent làm đúng mà không cần hỏi lại.
- Giải thích vì sao mỗi quy tắc nên đi kèm lý do.
- Nêu 6 đặc điểm của một công cụ tốt cho agent và phân loại công cụ theo mức rủi ro.
- Viết bộ quy tắc lọc và cân bằng dữ liệu bằng lời, phân biệt phần công cụ làm và phần agent phán đoán.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Ghi chú |
| --- | --- | --- |
| 7 – 8 | Chương 4: Viết bản hướng dẫn công việc (SOP) cho agent | Đọc chú giải ROUTINE.md, viết SOP 1 trang |
| 9 – 10 | Chương 5: Công cụ, những "nút bấm" của agent | Thiết kế danh sách nút bấm |
| 11 – 12 | Chương 6: Agent làm việc với dữ liệu | Bài tính cân bằng khu vực, trắc nghiệm cuối phần |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 4: VIẾT BẢN HƯỚNG DẪN CÔNG VIỆC (SOP) CHO AGENT (2 tiết)

### 4.1. SOP là gì và vì sao quan trọng nhất

**SOP** (Standard Operating Procedure, quy trình thao tác chuẩn) là văn bản mô tả một công việc được làm như thế nào: theo bước nào, với tiêu chuẩn nào. Với agent, SOP là thứ quyết định agent làm đúng hay sai. Mô hình AI có thể rất giỏi, nhưng nếu hướng dẫn mơ hồ, agent sẽ tự đoán, và đoán thì có lúc sai.

> 💡 **Ghi nhớ:** Viết SOP cho agent như viết cho một nhân viên mới rất giỏi nhưng **chưa từng làm ở công ty bạn**, và **không thể gọi điện hỏi bạn** khi đang làm.

### 4.2. Khung SOP 8 mục

| Mục | Trả lời câu hỏi | Ví dụ trong routine bản tin 7:00 của Tìm Việc Số |
| --- | --- | --- |
| 1. Mục tiêu | Làm xong thì có gì? | Một video bản tin mỗi ngày trên Facebook, TikTok, YouTube và mục Video của timviecso.vn |
| 2. Thời điểm | Khi nào chạy? | 7:00 mỗi sáng (giờ Việt Nam) |
| 3. Các bước | Làm gì trước, gì sau, dùng công cụ nào? | 7 bước: gom tin, dựng video, nén và xem khung hình, viết chú thích, đăng 3 kênh, lưu, ghi lịch |
| 4. Mẫu chuẩn | Kết quả tốt trông như thế nào? | Thư mục bài mẫu ngày 01/11/2026 gồm video, dữ liệu bản tin, chú thích |
| 5. Tiêu chí kiểm tra | Thế nào là đạt? | Video 90 – 180 giây; đúng thứ tự cảnh; không có mã QR, số điện thoại, email trên hình; cảnh mở đầu đúng bộ áo của hôm đó |
| 6. Điều cấm | Tuyệt đối không làm gì? | Không đăng lại TikTok cùng một video trong ngày; không dùng các từ dễ bị xếp vào nhóm lừa đảo việc làm |
| 7. Khi gặp lỗi | Làm gì, báo ai, báo thế nào? | Không thử lách; làm tiếp phần còn lại; cuối cùng ghi "CẦN XỬ LÝ:" kèm đúng lỗi |
| 8. Báo cáo | Kết thúc ghi lại gì, ở đâu? | Kết quả, link bài từng kênh; ghi dòng mới vào bảng "Lich dang" |

### 4.3. Đọc chú giải: routine bản tin 7:00

Dưới đây là một số câu trích (diễn đạt lại cho dễ đọc) từ ROUTINE.md và điều học viên nên học từ mỗi câu.

| Câu trong bản hướng dẫn | Kỹ thuật viết SOP |
| --- | --- |
| "Thứ tự video (không đảo, không trộn vùng): mở đầu sinh viên, tổng quan bán thời gian Cần Thơ, Thực tập, Part-time theo ca, Cộng tác viên, toàn thời gian Cần Thơ, ĐBSCL, TP.HCM, mẹo ứng tuyển, kết." | Liệt kê đầy đủ, nói rõ điều không được làm ("không đảo, không trộn") |
| "Không có cảnh lương cao nhất, nhà tuyển dụng, ngành, sắp hết hạn (các cảnh này trộn nhiều vùng)." | Quy tắc đi kèm **lý do**, để agent hiểu tinh thần chứ không chỉ chữ |
| Câu mở đầu của người dẫn được viết sẵn từng chữ: "Chào các bạn đến với kênh truyền hình Tìm Việc Số. Tôi là Hoài Anh..." | Phần nào cần giống hệt mỗi ngày thì viết sẵn nguyên văn |
| "Routine bản tin video (7:00 mỗi sáng, luồng chuẩn từ 02/11/2026)" | Ghi **ngày hiệu lực** để biết quy tắc nào mới, quy tắc nào cũ |
| "Nếu Topview lỗi... lệnh vẫn dựng xong với ảnh tĩnh... vẫn đăng, nhưng báo CẦN XỬ LÝ." | Nói trước phương án khi một phần hỏng: làm tiếp hay dừng |

> 📌 **Quan trọng:** Mỗi quy tắc nên có lý do. Agent gặp tình huống chưa được dặn sẽ dựa vào lý do để quyết định. Ví dụ, biết rằng "mạng xã hội giảm hiển thị video có số điện thoại trên hình", agent sẽ tự hiểu không nên đưa cả mã Zalo hay địa chỉ email lên hình, dù không ai liệt kê hết.

### 4.4. Bảy lỗi thường gặp khi viết SOP

| Lỗi | Ví dụ viết kém | Viết lại |
| --- | --- | --- |
| Mơ hồ | "Chọn tin hay" | "Chọn tin còn hạn, có tên công ty, có cách ứng tuyển" |
| Thiếu số lượng | "Vài tin mỗi nhóm" | "Mỗi nhóm tối đa 6 tin" |
| Không có mẫu | "Viết chú thích hấp dẫn" | Đưa một chú thích mẫu đạt chuẩn |
| Không nói khi lỗi | (bỏ trống) | "Kênh lỗi: ghi lỗi, không đăng lại quá 2 lần" |
| Cấm mà không nói thay bằng gì | "Không nói không thu phí" | "Thay bằng: tin có tên công ty, địa chỉ rõ ràng" |
| Mâu thuẫn | Hai chỗ nói hai độ dài video khác nhau | Rà lại, giữ một con số, ghi ngày hiệu lực |
| Không có tiêu chí xong | (bỏ trống) | "Xong khi cả 3 kênh có kết quả và đã ghi lịch" |

### 4.5. Thực hành

1. Viết SOP 1 trang cho việc đã chọn ở hồ sơ agent mục 3, theo khung 8 mục (mẫu trống ở Phụ lục 1).
2. Dán SOP vào Claude.ai kèm câu: "Hãy đóng vai một nhân viên mới chỉ có tài liệu này. Liệt kê mọi chỗ bạn chưa rõ hoặc phải tự đoán." Sửa SOP theo danh sách đó, lặp lại đến khi AI không còn câu hỏi quan trọng.

**Bài tập về nhà (hồ sơ agent, mục 4):** SOP hoàn chỉnh, có ngày hiệu lực.

## CHƯƠNG 5: CÔNG CỤ, NHỮNG "NÚT BẤM" CỦA AGENT (2 tiết)

### 5.1. Công cụ là gì

**Công cụ** (tool) là một việc cụ thể mà agent được phép thực hiện: đọc một bảng tính, gửi một email, dựng một video, đăng một bài. Với người không biết code, hãy hình dung mỗi công cụ là **một nút bấm** trên bảng điều khiển. Agent không tự chế ra nút mới; nó chỉ được bấm những nút có sẵn.

### 5.2. Các công cụ của Tìm Việc Số

| Nút bấm (diễn đạt lại) | Làm gì | Loại |
| --- | --- | --- |
| Gom tin bán thời gian | Lấy tin thực tập, bán thời gian Cần Thơ từ vieclamcantho.com.vn và vieclam24h.vn, bỏ tin hết hạn, sai khu vực, đòi phí | Đọc |
| Quét tin CareerViet | Lấy tin mới, lọc, cân bằng khu vực, đăng lên timviecso.vn | Hành động ra ngoài |
| Chạy thử lời đọc | Kiểm tra lời đọc, dừng nếu có từ nhạy cảm, không tạo âm thanh | Kiểm tra |
| Dựng video | Tạo giọng đọc, người dẫn AI, ghép thành video 9:16 | Tạo nội dung nội bộ |
| Nén và xem khung hình | Nén video cho từng kênh, xuất ảnh 18 khung hình để xem | Tạo nội dung nội bộ |
| Đăng 3 kênh | Tải video lên, hẹn giờ hoặc đăng ngay lên Facebook, TikTok, YouTube, ghi kết quả từng kênh | Hành động ra ngoài |
| Kiểm tra trạng thái | Xem bài đã lên chưa, có link chưa | Đọc |
| Đăng lên website | Thêm video YouTube vào timviecso.vn | Hành động ra ngoài |
| Gỡ tin hết hạn | Xóa tin có hạn nộp trước hôm nay | Hành động ra ngoài (xóa) |
| Lấy số liệu tuần | Lượt xem, tương tác theo kênh, khung giờ, kiểu bài | Đọc |

> ⚠️ **An toàn:** Nút loại **Đọc** gần như vô hại. Nút **Tạo nội dung nội bộ** chỉ tạo file trong máy, chưa ai thấy. Nút **Hành động ra ngoài** (đăng, gửi, xóa, trả tiền) là nơi rủi ro tập trung: phải có giới hạn chặt nhất (Chương 7, 8).

### 5.3. Sáu đặc điểm của một công cụ tốt

1. **Một nút, một việc trọn vẹn.** Không bắt agent tự ghép 10 thao tác nhỏ. Tìm Việc Số gom việc đăng 3 kênh thành **một lệnh duy nhất**: agent không phải tự tải video, tự hẹn giờ, tự ghi kết quả.
2. **Có chế độ chạy thử.** Nút "chạy thử lời đọc" kiểm tra mà không tạo âm thanh; nút đăng Facebook có chế độ "bản nháp" (bài ẩn, không hiện công khai).
3. **Ghi kết quả ra giấy.** Sau khi đăng, mỗi kênh có một tệp "kết quả" ghi đã đăng chưa, link nào. Lần chạy sau, agent đọc lại tệp này thay vì phải nhớ.
4. **Báo lỗi bằng lời dễ hiểu, kèm việc nên làm.** Ví dụ thông báo khi lời đọc có từ nhạy cảm: "Lời đọc có từ dễ bị TikTok gắn vi phạm... Sửa dữ liệu (bỏ tin hoặc viết lại) rồi chạy lại."
5. **Tự chặn việc nguy hiểm.** Nút đăng tự từ chối bài TikTok thứ hai trong 20 giờ (Chương 8).
6. **Có phương án dự phòng.** Đường đăng chính là Buffer; các đường Facebook, YouTube, Make.com riêng là dự phòng. Nếu dịch vụ người dẫn AI lỗi, nút dựng video vẫn dựng xong với ảnh tĩnh và báo cảnh báo.

> 💡 **Mẹo:** Phần càng cố định và càng nguy hiểm thì càng nên "đóng gói" vào công cụ, để agent chỉ còn quyết định **có bấm hay không**, chứ không phải tự làm từng thao tác.

### 5.4. Thực hành

Thiết kế bảng nút bấm cho agent trong hồ sơ của học viên:

| Tên nút | Làm gì | Loại (đọc / tạo nội bộ / ra ngoài) | Có chạy thử không | Kết quả ghi ở đâu |
| --- | --- | --- | --- | --- |
| | | | | |

Sau đó hỏi Claude.ai: "Với danh sách nút bấm này, có nút nào nên gộp lại, nên tách ra, hoặc nên thêm chế độ chạy thử không?"

**Bài tập về nhà (hồ sơ agent, mục 5):** bảng nút bấm hoàn chỉnh, đánh dấu rõ các nút hành động ra ngoài.

## CHƯƠNG 6: AGENT LÀM VIỆC VỚI DỮ LIỆU (2 tiết)

### 6.1. Lọc: giữ gì, bỏ gì

Dữ liệu ngoài đời luôn lộn xộn. Tin tuyển dụng có tin thật, tin hết hạn, tin lừa đảo, tin sai khu vực. Bộ lọc của Tìm Việc Số gồm hai tầng:

- **Tầng 1, quy tắc cứng (công cụ làm):** chỉ giữ tin còn hạn, có tên công ty, không có dấu hiệu thu phí, chưa có trên trang; bỏ tin thuộc nhóm bảo hiểm, tài chính, trả góp, bất động sản, đa cấp; bỏ tin online, tại nhà, làm từ xa, cần laptop; bỏ tin trùng link gốc hoặc đã đăng trong 14 ngày.
- **Tầng 2, phán đoán (agent làm):** mở tin gốc của các tin định đưa lên video hoặc vừa đăng để kiểm tra: đúng loại hình không (thực tập thật hay việc toàn thời gian bị gắn nhầm), có phải cộng tác viên ăn hoa hồng trá hình không, nội dung có lỗi nặng không. Sai thì gỡ.

> 📌 **Quan trọng:** Quy tắc nào viết được thành câu "nếu... thì bỏ" thì giao cho công cụ. Quy tắc nào cần "đọc rồi cảm thấy" thì giao cho agent, và ghi rõ trong SOP các dấu hiệu cần để ý.

### 6.2. Cân bằng: tỉ lệ 4 : 3 : 2

Trang timviecso.vn phục vụ ba khu vực. Nếu cứ lấy tin mới nhất, trang sẽ toàn tin TP.HCM vì ở đó có nhiều tin nhất. Vì vậy dự án đặt tỉ lệ mong muốn **Cần Thơ 4 : ĐBSCL 3 : TP.HCM 2** (khoảng 45% / 33% / 22% số tin trên trang).

Quy tắc chọn: lấy số tin hiện có trên trang của mỗi khu vực chia cho trọng số; khu vực có kết quả **nhỏ nhất** là khu vực đang thiếu nhất, tin tiếp theo đăng vào đó. Hòa thì ưu tiên Cần Thơ, rồi ĐBSCL, rồi TP.HCM. Khu vực thiếu nhất không có tin mới thì lấy khu vực kế tiếp.

| Khu vực | Số tin trên trang | Trọng số | Số tin ÷ trọng số |
| --- | --- | --- | --- |
| Cần Thơ | 44 | 4 | 11 |
| ĐBSCL | 30 | 3 | **10 (thiếu nhất)** |
| TP.HCM | 22 | 2 | 11 |

Trong ví dụ trên, tin tiếp theo được đăng vào ĐBSCL.

### 6.3. Hạn mức theo loại hình

Trang chủ có 3 cột: Thực tập, Bán thời gian, Toàn thời gian. Từ 14/11/2026, mỗi ngày cần **3 tin thực tập và 3 tin bán thời gian, thời vụ** (đếm theo giờ Việt Nam). Loại nào hôm nay đăng ít hơn thì làm trước. Đủ hạn mức, hoặc hết tin mới của hai loại này, mới chuyển sang tin toàn thời gian theo tỉ lệ khu vực ở mục 6.2.

### 6.4. Giới hạn vì hình thức đầu ra

Một số quy tắc dữ liệu đến từ chỗ dữ liệu sẽ được trình bày ra sao: tên vị trí dưới khoảng 26 ký tự (để vừa khung hình), mỗi danh sách tối đa 6 tin, ô ĐBSCL tối đa 4 tỉnh, video 90 – 180 giây (YouTube Shorts tối đa 180 giây).

### 6.5. Thực hành

1. Bài tính: trang có Cần Thơ 36 tin, ĐBSCL 27 tin, TP.HCM 20 tin. Tin tiếp theo đăng vào khu vực nào? *(Đáp án: 36÷4 = 9; 27÷3 = 9; 20÷2 = 10. Cần Thơ và ĐBSCL hòa ở 9, ưu tiên Cần Thơ.)*
2. Viết bộ quy tắc lọc cho dữ liệu trong hồ sơ agent: tầng 1 (quy tắc cứng) và tầng 2 (dấu hiệu agent cần phán đoán).

> 💡 **Mẹo:** Học viên không cần tự tính tỉ lệ mỗi ngày. Chỉ cần viết quy tắc bằng lời thật rõ (chia cho trọng số, lấy số nhỏ nhất, hòa thì ưu tiên ai) để agent tự tính và ghi lại kết quả tính vào báo cáo cho người kiểm tra.

**Bài tập về nhà (hồ sơ agent, mục 6):** bộ quy tắc lọc 2 tầng và quy tắc cân bằng (nếu có).

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 2

#### A. Trắc nghiệm

Câu 1. Viết SOP cho agent nên hình dung người đọc là:
  A. Một lập trình viên
  B. Một nhân viên mới rất giỏi nhưng chưa từng làm ở công ty và không thể gọi hỏi
  C. Chính mình
  D. Khách hàng

Câu 2. Vì sao nên ghi lý do kèm theo quy tắc?
  A. Cho văn bản dài hơn
  B. Để agent dựa vào lý do mà xử lý tình huống chưa được dặn
  C. Vì AI bắt buộc phải có lý do mới chạy
  D. Không cần thiết

Câu 3. Câu nào là cách viết SOP tốt?
  A. "Chọn tin hay"
  B. "Đăng như mọi khi"
  C. "Mỗi nhóm tối đa 6 tin, có tên công ty, còn hạn nộp"
  D. "Làm cho đẹp"

Câu 4. Ghi "ngày hiệu lực" cho quy tắc giúp:
  A. Biết quy tắc nào mới, quy tắc nào đã thay thế
  B. Agent chạy nhanh hơn
  C. Tránh bị phạt
  D. Không có tác dụng

Câu 5. Nút bấm loại nào cần giới hạn chặt nhất?
  A. Đọc dữ liệu
  B. Tạo file nội bộ
  C. Hành động ra ngoài: đăng, gửi, xóa, trả tiền
  D. Tất cả như nhau

Câu 6. Tìm Việc Số gom việc đăng 3 kênh thành một lệnh để:
  A. Tiết kiệm điện
  B. Agent chỉ quyết định có bấm hay không, không phải tự làm từng thao tác dễ sai
  C. Đăng được nhiều bài hơn
  D. Tránh trả phí Buffer

Câu 7. Tệp "kết quả" của mỗi kênh sau khi đăng dùng để:
  A. Trang trí thư mục
  B. Lần chạy sau agent đọc lại, biết kênh nào đã đăng
  C. Gửi cho khách hàng
  D. Báo cáo thuế

Câu 8. Trang có Cần Thơ 40, ĐBSCL 33, TP.HCM 20 tin. Tin tiếp theo đăng vào:
  A. Cần Thơ
  B. ĐBSCL
  C. TP.HCM
  D. Không đăng

Câu 9. Việc "mở tin gốc xem có phải cộng tác viên ăn hoa hồng trá hình không" nên giao cho:
  A. Quy tắc cứng của công cụ
  B. Phán đoán của agent, có ghi dấu hiệu trong SOP
  C. Khách hàng
  D. Bỏ qua

Câu 10. Vì sao tên vị trí phải dưới khoảng 26 ký tự?
  A. Quy định pháp luật
  B. Để vừa khung hình trong ảnh, video
  C. AI không đọc được tên dài
  D. Để tiết kiệm dung lượng

#### B. Tự luận

- Trình bày khung SOP 8 mục và cho ví dụ từng mục từ routine bản tin 7:00.
- Chọn 3 lỗi thường gặp khi viết SOP, viết câu kém và câu sửa lại cho công việc của học viên.
- Nêu 6 đặc điểm của một công cụ tốt; với mỗi đặc điểm, nêu ví dụ trong Tìm Việc Số.
- Giải thích quy tắc cân bằng khu vực 4 : 3 : 2 và cách chọn khu vực khi hòa.

**Đáp án trắc nghiệm:** 1 – B; 2 – B; 3 – C; 4 – A; 5 – C; 6 – B; 7 – B; 8 – A (40÷4 = 10, 33÷3 = 11, 20÷2 = 10; hòa, ưu tiên Cần Thơ); 9 – B; 10 – B

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 2

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hồ sơ agent có mục 4 (SOP 8 mục), mục 5 (bảng nút bấm), mục 6 (quy tắc lọc 2 tầng).
