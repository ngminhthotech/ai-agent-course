@PART PHẦN 4: VẬN HÀNH VÀ CẢI TIẾN|CHẠY LẠI AN TOÀN, HỌC TỪ SỰ CỐ, TỐI ƯU BẰNG SỐ LIỆU

- **Thời lượng:** 3 buổi (6 tiết, mỗi tiết 45 phút)
- **Hình thức:** phân tích tình huống, lập biên bản sự cố theo nhóm, đọc số liệu giả, viết báo cáo mẫu
- **Chuẩn bị của giảng viên:** hồ sơ sự cố giả định của cửa hàng (mục 11.2) in cho mỗi nhóm, bảng số liệu giả 2 tuần, mẫu biên bản và mẫu báo cáo (Phụ lục 3, 4)
- **Áp dụng:** bắt buộc với tất cả học viên; học viên phải đạt Phần 3

@SEC 🎯 MỤC TIÊU PHẦN HỌC

Sau khi học xong Phần 4, học viên có thể:

- Giải thích "chạy lại an toàn" và áp dụng công thức "kiểm tra trước khi làm, ghi lại sau khi làm".
- Xử lý đúng trạng thái "đã thử, chưa rõ kết quả".
- Lập biên bản sự cố theo cách không đổ lỗi, dùng 5 lần hỏi vì sao, và biến sự cố thành luật mới ở hai lớp.
- Thiết kế danh sách tự kiểm tra và báo cáo định kỳ để agent đề xuất cải tiến, người quản lý quyết định.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung | Hoạt động chính |
| --- | --- | --- |
| 19 – 20 | Chương 10: Chạy lại không gây hậu quả kép | Trò chơi thang máy, bảng bằng chứng "đã làm" |
| 21 – 22 | Chương 11: Học từ sự cố | Lập biên bản sự cố theo nhóm |
| 23 – 24 | Chương 12: Kiểm tra chất lượng và vòng cải tiến | Đọc số liệu giả, viết báo cáo, trắc nghiệm |

@SEC 📚 NỘI DUNG CHI TIẾT

## CHƯƠNG 10: CHẠY LẠI KHÔNG GÂY HẬU QUẢ KÉP (2 tiết)

### 10.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Hỏi: "Bấm nút thang máy 10 lần thì thang đến mấy chuyến?" | Trả lời, liên hệ |
| Giảng giải | 25 phút | Chạy lại an toàn, ba trạng thái | Ghi chép |
| Thảo luận | 20 phút | Phát 4 tình huống "chưa rõ kết quả" | Nhóm quyết định thử lại hay không |
| Thực hành | 20 phút | Hướng dẫn bảng bằng chứng | Làm cá nhân |
| Chốt bài | 15 phút | Chốt công thức, giao bài về nhà | Sửa bảng |

### 10.2. Vì sao agent hay phải chạy lại

Agent chạy theo lịch có lúc bị gián đoạn giữa chừng (mất mạng, dịch vụ lỗi), hoặc được người quản lý bấm chạy lại. Câu hỏi quan trọng: **chạy lại thì có làm hai lần những việc đã xong không?**

**Chạy lại an toàn** (thuật ngữ kỹ thuật: idempotency) nghĩa là chạy một lần hay chạy năm lần thì kết quả cuối cùng vẫn như nhau. Giống nút gọi thang máy: bấm một lần hay bấm mười lần, thang vẫn chỉ đến một chuyến.

### 10.3. Kiểm tra trước, ghi lại sau

| Việc của agent bán hàng | Bằng chứng "đã làm" | Cách chống làm hai lần |
| --- | --- | --- |
| Gửi tin xác nhận đơn | Cột "đã gửi lúc" trong dòng đơn | Có giờ gửi thì bỏ qua |
| Đăng bài trang mạng xã hội | Dòng trong trang "Lịch đăng", có link bài | Hôm nay đã có dòng thì không đăng nữa |
| Gửi mã giảm giá | Cột "đã nhận mã" trong danh sách khách | Mỗi khách chỉ nhận một mã cho mỗi đợt |
| Gửi báo cáo tuần | Tệp báo cáo có tên theo tuần | Đã có tệp của tuần này thì không gửi lại |

> 💡 **Ghi nhớ:** Công thức chung là **kiểm tra trước khi làm, ghi lại sau khi làm.** Trước mỗi hành động ra ngoài, agent hỏi: "Việc này đã làm chưa? Bằng chứng ở đâu?"

### 10.4. Ba trạng thái và trạng thái nguy hiểm nhất

| Trạng thái | Ví dụ | Xử lý đúng |
| --- | --- | --- |
| Chưa làm | Chưa có giờ gửi, chưa có link bài | Làm |
| Đã làm xong | Có giờ gửi, có link bài | Bỏ qua |
| **Đã thử, chưa rõ kết quả** | Dịch vụ báo "hết thời gian chờ", báo lỗi mạng, không có link | **Coi như đã làm** với việc mà làm trùng gây hại; ghi vào báo cáo để người kiểm tra |

> ⚠️ **An toàn:** Trạng thái "đã thử, chưa rõ kết quả" là nơi sinh ra sự cố. Phản xạ tự nhiên là "thử lại cho chắc", nhưng nếu lần trước thật ra đã thành công thì thử lại sẽ tạo ra hậu quả kép. Sự cố ở Chương 11 xảy ra đúng ở chỗ này.

> **Gợi ý giảng dạy:** Hỏi lớp: "Chuyển khoản, ứng dụng báo lỗi mạng, bạn có chuyển lại ngay không?" Hầu hết sẽ nói "kiểm tra số dư trước". Đó chính là cách agent phải làm. Ví dụ đời thường này giúp học viên nhớ trạng thái thứ ba.

### 10.5. Thảo luận: thử lại hay không?

Mỗi nhóm quyết định cho 4 tình huống "chưa rõ kết quả" và nêu lý do: (1) gửi tin xác nhận đơn; (2) lưu một bản sao bảng tính; (3) đăng bài trang mạng xã hội; (4) gửi mã giảm giá. Gợi ý: (2) thử lại được vì làm trùng vô hại; (1), (3), (4) coi như đã làm và báo người kiểm tra.

### 10.6. Thực hành

1. Với mỗi nút hành động ra ngoài trong hồ sơ agent, ghi: bằng chứng "đã làm" là gì, agent kiểm tra ở đâu trước khi làm.
2. Với mỗi nút, quyết định: khi "đã thử, chưa rõ kết quả" thì thử lại được hay coi như đã làm? Vì sao?
3. Thêm vào SOP một bước "kiểm tra đã làm chưa" trước mỗi hành động ra ngoài.

**Bài tập về nhà (hồ sơ agent, mục 10):** bảng bằng chứng "đã làm" và quy tắc xử lý trạng thái chưa rõ.

## CHƯƠNG 11: HỌC TỪ SỰ CỐ (2 tiết)

### 11.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Kể diễn biến sự cố của cửa hàng như một câu chuyện | Đoán nguyên nhân |
| Giảng giải | 20 phút | 5 lần hỏi vì sao, không đổ lỗi, luật mới 2 lớp | Ghi chép |
| Thực hành nhóm | 35 phút | Phát mẫu biên bản | Lập biên bản sự cố của cửa hàng |
| Phản biện | 15 phút | Các nhóm đổi biên bản góp ý | Tìm kẽ hở luật mới |
| Chốt bài | 10 phút | Chốt nguyên tắc, giao bài về nhà | Ghi lại |

### 11.2. Sự cố giả định: khách nhận hai tin xác nhận

> **Ví dụ:** Tình huống giả định, xây dựng từ những sự cố thường gặp khi vận hành agent.

| Thời điểm | Diễn biến |
| --- | --- |
| Thứ Ba, 7:05 | Dịch vụ nhắn tin chậm, nút "gửi tin" báo "hết thời gian chờ" với 18 đơn. Agent hiểu là gửi thất bại, gửi lại |
| Thứ Ba, 7:20 | Thật ra lần đầu đã gửi được. 18 khách nhận hai tin xác nhận giống nhau |
| Thứ Ba, 9:00 | 3 khách bình luận trên trang mạng xã hội hỏi có bị trừ tiền hai lần không; một khách hủy đơn |
| Thứ Ba, 10:30 | Chủ cửa hàng nhắn xin lỗi từng khách, tạm tắt việc gửi tin tự động |
| Thứ Tư | Thêm luật mới vào SOP và khóa cứng vào công cụ, bật lại agent |

### 11.3. Phân tích nguyên nhân: 5 lần hỏi vì sao

1. Vì sao khách phàn nàn? Vì nhận hai tin xác nhận và lo bị trừ tiền hai lần.
2. Vì sao có hai tin? Vì agent gửi lại tin đã gửi.
3. Vì sao agent gửi lại? Vì nút báo "hết thời gian chờ", agent hiểu là chưa gửi được.
4. Vì sao agent hiểu như vậy? Vì SOP lúc đó ghi "gửi lỗi thì thử lại", không phân biệt "lỗi" với "chưa rõ kết quả".
5. Vì sao không có gì chặn lại? Vì nút gửi chưa kiểm tra đơn đã có dấu "đã gửi" hay chưa.

> 💡 **Ghi nhớ:** Kết luận của phân tích sự cố **không phải** "agent kém". Agent đã làm đúng như SOP cho phép. Lỗi nằm ở hệ thống: SOP thiếu một trường hợp, công cụ thiếu một khóa. Đây gọi là phân tích sự cố **không đổ lỗi**.

### 11.4. Từ sự cố đến luật mới

| Lớp | Luật mới sau sự cố |
| --- | --- |
| SOP | "Gửi tin báo hết thời gian chờ hoặc lỗi mạng thì **không** gửi lại. Đánh dấu đơn 'chưa rõ', ghi vào báo cáo để người kiểm tra." |
| SOP | "Mỗi đơn chỉ nhận đúng một tin xác nhận. Lý do: khách nhận hai tin sẽ lo bị trừ tiền hai lần." |
| Công cụ | Nút gửi tự từ chối nếu đơn đã có dấu "đã gửi" hoặc "chưa rõ" |
| Công cụ | Nút gửi ghi dấu "đã thử" **trước** khi gửi, không đợi kết quả |

> 📌 **Quan trọng:** Một sự cố chỉ thật sự "đóng" khi có **luật mới ở cả hai lớp**: lời dặn trong SOP (để agent hiểu) và khóa cứng trong công cụ (để chắc chắn không lặp lại). Luật mới phải ghi **ngày hiệu lực** cùng **lý do**.

### 11.5. Mẫu biên bản sự cố

Một biên bản sự cố gồm các mục chính (mẫu trống ở Phụ lục 3): tóm tắt một câu; diễn biến theo thời gian; ảnh hưởng; nguyên nhân gốc (5 lần hỏi vì sao); xử lý tạm thời; luật mới ở SOP và công cụ, kèm ngày hiệu lực; cách kiểm tra luật mới có hiệu quả.

> **Gợi ý giảng dạy:** Khi lập biên bản, các nhóm hay dừng ở câu hỏi thứ hai hoặc thứ ba và kết luận "do dịch vụ nhắn tin chậm". Hãy hỏi tiếp: "Dịch vụ chậm sẽ còn xảy ra. Ta sửa gì để lần sau chậm mà vẫn không gửi trùng?" Câu hỏi này đưa nhóm đến nguyên nhân gốc.

### 11.6. Thực hành

1. Theo nhóm, lập biên bản sự cố của cửa hàng theo mẫu.
2. Mỗi học viên tưởng tượng một sự cố có thể xảy ra với agent trong hồ sơ của mình, lập biên bản giả định và đề xuất luật mới ở hai lớp.
3. Nhờ Claude.ai phản biện biên bản: "Phân tích nguyên nhân này đã đến gốc rễ chưa? Luật mới có kẽ hở nào?"

**Bài tập về nhà (hồ sơ agent, mục 11):** biên bản sự cố giả định hoàn chỉnh.

## CHƯƠNG 12: KIỂM TRA CHẤT LƯỢNG VÀ VÒNG CẢI TIẾN (2 tiết)

### 12.1. Tiến trình buổi học

| Hoạt động | Thời gian | Giảng viên | Học viên |
| --- | --- | --- | --- |
| Khởi động | 10 phút | Chiếu một bài đăng có 4 lỗi | Tìm lỗi trong 2 phút |
| Giảng giải | 20 phút | Danh sách tự kiểm tra, báo cáo tuần, agent đề xuất người quyết định | Ghi chép |
| Thực hành | 25 phút | Phát bảng số liệu giả | Nhờ AI viết báo cáo, kiểm tra kết luận |
| Ôn tập | 35 phút | Trắc nghiệm Phần 4, nhắc chuẩn bị hồ sơ cuối khóa | Làm bài, tự chấm |

### 12.2. Agent tự xem sản phẩm trước khi giao

Một nhân viên cẩn thận luôn xem lại sản phẩm trước khi gửi. Agent cũng vậy. Trước khi đăng bài, agent bán hàng đọc lại bài theo một danh sách cụ thể:

| Agent kiểm tra gì | Vì sao |
| --- | --- |
| Giá trong bài trùng với bảng giá | Đăng sai giá thì phải bán theo giá sai hoặc mất uy tín |
| Sản phẩm còn hàng | Không quảng cáo hàng đã hết |
| Không có từ cấm, không hứa hẹn về sức khỏe | Tránh quảng cáo sai sự thật |
| Ảnh là ảnh sản phẩm thật, đúng sản phẩm | Khách nhận hàng khác ảnh sẽ khiếu nại |
| Độ dài 80 – 150 chữ, tối đa 3 thẻ | Theo SOP mục giới hạn đầu ra |

> 💡 **Mẹo:** Khi viết SOP, hãy ghi rõ "xem gì" chứ không chỉ "xem lại". Một danh sách kiểm tra cụ thể giúp agent (và cả người) không bỏ sót.

### 12.3. Vòng phản hồi: báo cáo hiệu quả hằng tuần

Mỗi sáng thứ Hai, agent bán hàng:

1. Lấy số liệu 7 ngày: số đơn, doanh thu theo nhóm sản phẩm, lượt xem và tương tác bài đăng theo khung giờ, số tin nhắn phải chuyển người.
2. Lấy số liệu tuần trước để so sánh.
3. Viết báo cáo kèm **đề xuất**, ví dụ: "Bài đăng lúc 20:00 có tương tác gấp đôi bài 16:00 trong 3 tuần liền; đề xuất thử đổi giờ đăng."

> 📌 **Quan trọng:** Bài mới đăng dưới 24 giờ hoặc số liệu chỉ có một tuần thì chưa đủ để kết luận. Hãy dặn agent cả cách **đọc** số liệu, không chỉ cách lấy số liệu.

### 12.4. Agent đề xuất, người quyết định

| Bước | Ai làm |
| --- | --- |
| Lấy và so sánh số liệu | Agent |
| Tìm điểm nổi bật, đề xuất thay đổi | Agent |
| Quyết định thay đổi | Người quản lý |
| Sửa SOP, ghi ngày hiệu lực | Người quản lý (có thể nhờ AI soạn nháp) |
| Theo dõi kết quả tuần sau | Agent, trong báo cáo kế tiếp |

Thay đổi lớn như giờ đăng, giá bán, cách trả lời khách thuộc mức **Hỏi trước**: agent chỉ viết đề xuất vào báo cáo, người quản lý quyết định.

> **Gợi ý giảng dạy:** Trong bảng số liệu giả, cố ý để một tuần có số liệu bất thường (ví dụ một bài được chia sẻ nhiều do may mắn). Xem học viên có phát hiện AI kết luận vội từ một điểm bất thường không. Đây là kỹ năng giám sát quan trọng nhất của người quản lý.

### 12.5. Thực hành

1. Viết danh sách "xem gì" cho bước tự kiểm tra sản phẩm trong hồ sơ agent (ít nhất 5 điểm, mỗi điểm có lý do).
2. Thiết kế báo cáo tuần cho agent của mình theo mẫu ở Phụ lục 4.
3. Đưa cho Claude.ai bảng số liệu giả của 2 tuần, nhờ viết báo cáo theo mẫu. Kiểm tra: AI có kết luận vội từ số liệu quá ít không?

**Bài tập về nhà (hồ sơ agent, mục 12):** danh sách tự kiểm tra và mẫu báo cáo tuần.

@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 4

#### A. Trắc nghiệm

Câu 1. "Chạy lại an toàn" nghĩa là:
  A. Agent chạy chậm lại cho an toàn
  B. Chạy một lần hay nhiều lần, kết quả cuối vẫn như nhau
  C. Chạy lại vào ban đêm
  D. Chỉ chạy khi có người trông

Câu 2. Công thức chống làm hai lần là:
  A. Làm trước, kiểm tra sau
  B. Kiểm tra trước khi làm, ghi lại sau khi làm
  C. Làm hai lần cho chắc
  D. Không ghi lại gì

Câu 3. Trạng thái nguy hiểm nhất là:
  A. Chưa làm
  B. Đã làm xong
  C. Đã thử, chưa rõ kết quả
  D. Không có trạng thái nào nguy hiểm

Câu 4. Gửi mã giảm giá báo "lỗi mạng". Cách xử lý đúng:
  A. Gửi lại ngay
  B. Gửi lại 3 lần cho chắc
  C. Coi như đã gửi, ghi vào báo cáo để người kiểm tra
  D. Xóa khách khỏi danh sách

Câu 5. Kết luận đúng tinh thần phân tích sự cố không đổ lỗi là:
  A. Agent kém, cần thay AI khác
  B. Người vận hành có lỗi
  C. Hệ thống thiếu luật ở SOP hoặc thiếu khóa ở công cụ
  D. Lỗi do khách hàng

Câu 6. Kỹ thuật "5 lần hỏi vì sao" dùng để:
  A. Kéo dài cuộc họp
  B. Đi từ hiện tượng đến nguyên nhân gốc
  C. Tìm người chịu trách nhiệm
  D. Đếm số lỗi

Câu 7. Một sự cố thật sự "đóng" khi:
  A. Đã xin lỗi khách
  B. Có luật mới ở cả SOP và công cụ, kèm ngày hiệu lực
  C. Đã tắt agent vĩnh viễn
  D. Đã qua một tuần

Câu 8. Ghi "xem gì" thay vì chỉ "xem lại" trong SOP giúp:
  A. SOP ngắn hơn
  B. Agent và người không bỏ sót điểm kiểm tra
  C. Agent chạy nhanh hơn
  D. Không có tác dụng

Câu 9. Bài đăng mới được 5 giờ có lượt xem thấp. Agent nên:
  A. Kết luận bài kém, đề xuất bỏ kiểu bài này
  B. Ghi là chưa đủ số liệu để kết luận
  C. Xóa bài
  D. Đăng lại bài

Câu 10. Ai quyết định đổi giờ đăng bài?
  A. Agent tự đổi
  B. Người quản lý, dựa trên đề xuất của agent
  C. Khách hàng
  D. Dịch vụ đăng bài

> **Gợi ý giảng dạy:** Cho học viên làm trắc nghiệm cá nhân trong 10 phút, sau đó đổi bài chấm chéo. Câu nào trên một nửa lớp làm sai thì giảng lại 5 phút ngay tại lớp trước khi sang phần tiếp theo.

#### B. Tự luận

- Giải thích trạng thái "đã thử, chưa rõ kết quả" và nêu cách xử lý cho hai việc khác nhau trong agent của bạn.
- Lập biên bản tóm tắt cho một sự cố giả định, có 5 lần hỏi vì sao và luật mới ở hai lớp.
- Thiết kế báo cáo tuần cho agent của bạn: chỉ số, so sánh, đề xuất, điều chưa đủ số liệu.

**Đáp án trắc nghiệm:** 1 – B; 2 – B; 3 – C; 4 – C; 5 – C; 6 – B; 7 – B; 8 – B; 9 – B; 10 – B

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 4

- Trả lời đúng từ 7/10 câu trắc nghiệm trở lên.
- Hoàn thành hồ sơ agent mục 10, 11, 12: bảng bằng chứng "đã làm", biên bản sự cố giả định, danh sách tự kiểm tra và mẫu báo cáo tuần.
