@PART PHẦN 4: VẬN HÀNH VÀ CẢI TIẾN|GIỮ AGENT ỔN ĐỊNH, ĐO LƯỜNG VÀ PHÁT TRIỂN

@GV{
- **Thời lượng:** 3 buổi, 6 tiết
- **Hình thức:** giảng giải, phân tích tình huống, thực hành trên hồ sơ thiết kế agent
- **Chuẩn bị của giảng viên:** một báo cáo vận hành mẫu và một tình huống sự cố giả định để phân tích

@SEC 🎯 MỤC TIÊU

Sau khi học xong Phần 4, học viên có thể:

- Thiết kế các cơ chế giúp agent vận hành ổn định: nhật ký, chống làm trùng, xử lý lỗi.
- Xác định chỉ số đo lường chất lượng và nội dung báo cáo định kỳ.
- Phân tích sự cố, cải tiến bản hướng dẫn và lập kế hoạch triển khai agent trong tổ chức.

@SEC 🗓️ PHÂN BỔ THỜI GIAN

| Tiết | Nội dung |
| --- | --- |
| 19 – 20 | Chương 10: Vận hành ổn định |
| 21 – 22 | Chương 11: Đo lường chất lượng và báo cáo |
| 23 – 24 | Chương 12: Xử lý sự cố, cải tiến và triển khai; ôn tập Phần 4 |
@}
@HV{
Đưa agent vào chạy thật mới là bắt đầu. Phần này trình bày cách giữ cho agent vận hành ổn định, cách đo lường xem agent làm tốt đến đâu, cách học từ sai sót, và cách triển khai agent một cách bài bản trong tổ chức.

Sau phần này, bạn có thể:

- Thiết kế các cơ chế giúp agent vận hành ổn định.
- Xác định chỉ số đo lường và nội dung báo cáo định kỳ.
- Phân tích sự cố, cải tiến bản hướng dẫn và lập kế hoạch triển khai.

Phần gồm ba chương: **Chương 10** về các cơ chế giúp agent vận hành ổn định; **Chương 11** về chỉ số đo lường và báo cáo định kỳ; **Chương 12** về xử lý sự cố, cải tiến liên tục và triển khai agent trong tổ chức.
@}

## CHƯƠNG 10: VẬN HÀNH ỔN ĐỊNH

### 10.1. Nhật ký hoạt động

**Nhật ký** (log) là bản ghi mọi việc agent đã làm: thời điểm, đã đọc gì, đã dùng công cụ nào, kết quả ra sao, những việc chuyển cho người. Nhật ký phục vụ ba mục đích: kiểm tra lại khi có thắc mắc, tìm nguyên nhân khi có sự cố, và làm cơ sở cho báo cáo định kỳ. Một agent không có nhật ký thì không thể giám sát. Nhật ký nên được lưu ở nơi người phụ trách dễ đọc, ví dụ một bảng tính chung.

### 10.2. Chống làm trùng

Agent chạy theo lịch hoặc theo sự kiện, mỗi lần chạy là một phiên làm việc mới. Nếu lần trước bị gián đoạn giữa chừng, lần sau có thể làm lại những việc đã làm, dẫn đến gửi trùng tin nhắn, ghi trùng đơn hàng, thanh toán hai lần. Yêu cầu đặt ra là agent phải **chạy lại an toàn**: chạy nhiều lần cũng cho kết quả như chạy một lần.

Cách thực hiện là quy tắc **kiểm tra trước, ghi lại sau**: trước mỗi hành động tác động ra bên ngoài, agent kiểm tra nhật ký xem việc này đã làm chưa; làm xong thì ghi ngay vào nhật ký.

### 10.3. Xử lý lỗi và trạng thái chưa rõ

Bản hướng dẫn cần quy định cách xử lý khi công cụ báo lỗi:

- **Lỗi tạm thời** (mất kết nối, quá tải): thử lại một số lần giới hạn, cách nhau một khoảng thời gian; vẫn lỗi thì dừng và báo người.
- **Lỗi dữ liệu** (thiếu thông tin, sai định dạng): bỏ qua trường hợp đó, ghi lại để người xử lý, tiếp tục các trường hợp khác.
- **Trạng thái chưa rõ:** agent đã gửi yêu cầu nhưng không nhận được kết quả, không biết việc đã thành công hay chưa. Khi đó agent **không làm lại ngay**, mà ghi "chưa rõ" và báo người kiểm tra. Gửi trùng thường gây hậu quả nặng hơn gửi chậm.

### 10.4. Kiểm soát chi phí và dừng khẩn cấp

Cần đặt **hạn mức** về số lần chạy, số việc mỗi lần và chi phí mỗi tháng; chạm hạn mức thì agent dừng và báo người. Đồng thời phải có **cách dừng agent ngay lập tức** khi có bất thường.

> 💡 **Ghi nhớ:** Vận hành ổn định dựa trên bốn cơ chế: **có nhật ký, chạy lại an toàn, xử lý lỗi rõ ràng, có hạn mức và nút dừng.**

## CHƯƠNG 11: ĐO LƯỜNG CHẤT LƯỢNG VÀ BÁO CÁO

### 11.1. Vì sao phải đo lường

Không đo lường thì không biết agent làm tốt đến đâu, có nên mở rộng hay không. Số liệu đo lường còn là căn cứ để nâng mức tự chủ của agent.

### 11.2. Các chỉ số cơ bản

- **Khối lượng:** số việc agent đã xử lý trong kỳ.
- **Tỷ lệ đúng:** trong các việc được kiểm tra, bao nhiêu phần trăm đạt tiêu chuẩn đầu ra.
- **Tỷ lệ chuyển người:** bao nhiêu phần trăm việc agent phải chuyển cho con người, và vì sao. Tỷ lệ quá cao cho thấy bản hướng dẫn còn thiếu; tỷ lệ quá thấp có thể là dấu hiệu agent tự xử lý cả những việc lẽ ra phải chuyển.
- **Thời gian xử lý:** từ lúc phát sinh yêu cầu đến lúc hoàn thành.
- **Sai sót và sự cố:** số lỗi phát hiện, mức độ ảnh hưởng.
- **Chi phí:** chi phí sử dụng AI và công cụ trong kỳ, chi phí trên mỗi việc.
- **Mức độ hài lòng:** phản hồi của khách hàng hoặc người dùng nội bộ.

### 11.3. Kiểm tra chất lượng

Chất lượng được kiểm tra qua hai lớp. **Agent tự kiểm tra:** trước khi hoàn thành mỗi việc, agent đối chiếu kết quả với danh sách tiêu chí ngắn trong bản hướng dẫn, ví dụ đúng tên người nhận, đúng số liệu, không chứa thông tin bị cấm. **Con người kiểm tra mẫu:** định kỳ chọn ngẫu nhiên một số kết quả để chấm. Giai đoạn đầu kiểm tra nhiều, khi tỷ lệ đúng ổn định thì giảm dần nhưng không bỏ hẳn.

### 11.4. Báo cáo định kỳ

Báo cáo tuần giúp người phụ trách nắm tình hình trong vài phút. Báo cáo nên gồm: các chỉ số chính của tuần, so sánh với tuần trước; các trường hợp chuyển người tiêu biểu; sai sót phát hiện và cách đã xử lý; **đề xuất cải tiến** của agent kèm lý do.

Agent có thể tự soạn báo cáo từ nhật ký. Khi đưa ra nhận định, báo cáo cần nêu rõ số liệu làm căn cứ và chỉ ra chỗ chưa đủ dữ liệu để kết luận, tránh rút ra xu hướng từ quá ít số liệu.

> ⚠️ **An toàn:** Agent **đề xuất**, con người **quyết định**. Agent không tự sửa bản hướng dẫn, không tự mở rộng quyền hạn của mình.

## CHƯƠNG 12: XỬ LÝ SỰ CỐ, CẢI TIẾN VÀ TRIỂN KHAI

### 12.1. Xử lý sự cố

Khi sự cố xảy ra, thứ tự ưu tiên là: **dừng** để thiệt hại không lan rộng; **khắc phục** hậu quả trước mắt (gửi thư đính chính, liên hệ khách hàng bị ảnh hưởng); **tìm nguyên nhân**; **sửa** để không lặp lại.

Việc phân tích sự cố theo tinh thần **không đổ lỗi**: câu hỏi là "điều gì trong quy trình khiến sai sót xảy ra", không phải "ai có lỗi". Sai sót của agent thường bắt nguồn từ bản hướng dẫn thiếu một trường hợp, dữ liệu không được cập nhật, hoặc quyền hạn rộng hơn cần thiết.

### 12.2. Tìm nguyên nhân gốc

Phương pháp **5 lần hỏi "vì sao"** giúp đi từ biểu hiện đến nguyên nhân gốc. Ví dụ, agent gửi tin nhắc học phí cho cả học viên đã đóng tiền. Vì sao? Vì agent dùng danh sách cũ. Vì sao danh sách cũ? Vì kế toán cập nhật lúc 10 giờ, còn agent chạy lúc 9 giờ. Vì sao không phát hiện? Vì bản hướng dẫn không yêu cầu kiểm tra ngày cập nhật của danh sách. Nguyên nhân gốc là thiếu bước kiểm tra dữ liệu, không phải do agent "kém".

Biện pháp khắc phục nên áp dụng ở **hai nơi**: bổ sung quy tắc vào bản hướng dẫn (kiểm tra ngày cập nhật, dữ liệu cũ thì dừng và báo) và, nếu được, thêm khóa cứng trong hệ thống (chỉ cho chạy khi danh sách đã cập nhật). Mỗi sự cố được ghi thành **biên bản** theo mẫu ở Phụ lục 3.

### 12.3. Cải tiến liên tục

Agent được cải tiến theo một vòng lặp đều đặn: **vận hành** và ghi nhật ký; **đo lường** qua báo cáo; **phân tích** sai sót và đề xuất; **điều chỉnh** bản hướng dẫn, dữ liệu hoặc quyền hạn; **chạy thử** lại trước khi áp dụng. Mỗi thay đổi được ghi phiên bản và ngày hiệu lực, để khi kết quả xấu đi có thể biết thay đổi nào gây ra và quay lại phiên bản trước.

### 12.4. Triển khai agent trong tổ chức

Triển khai bài bản thường đi qua bốn giai đoạn:

1. **Thí điểm:** một công việc, một nhóm nhỏ, mức tự chủ thấp, thời gian 2 đến 4 tuần; mục tiêu là thu thập số liệu và hoàn thiện bản hướng dẫn.
2. **Đánh giá:** so sánh kết quả với mục tiêu đặt ra ở chương 4 về thời gian tiết kiệm, tỷ lệ đúng, chi phí; quyết định tiếp tục, điều chỉnh hay dừng.
3. **Mở rộng:** tăng mức tự chủ hoặc áp dụng cho bộ phận khác, mỗi lần mở rộng đều chạy thử lại.
4. **Chuẩn hóa:** đưa agent vào quy trình chính thức của doanh nghiệp, có chủ sở hữu, có chính sách và có kế hoạch rà soát định kỳ.

Yếu tố con người quyết định thành công không kém yếu tố công nghệ. Nhân viên cần được giải thích rõ agent hỗ trợ họ như thế nào, được đào tạo cách giám sát và phối hợp với agent, và được tham gia góp ý cho bản hướng dẫn, vì họ là người hiểu công việc nhất.

> 📌 **Quan trọng:** Mỗi agent phải có **một người chịu trách nhiệm** rõ ràng. Agent không có chủ sở hữu sẽ nhanh chóng lỗi thời và trở thành rủi ro.

@GV{
@SEC 📝 CÂU HỎI ÔN TẬP PHẦN 4

#### A. Trắc nghiệm

Câu 1. Yêu cầu "chạy lại an toàn" nghĩa là:
  A. Chạy nhiều lần cũng cho kết quả như chạy một lần
  B. Chạy lại mỗi giờ
  C. Không bao giờ chạy lại
  D. Chạy lại khi có lỗi bất kỳ

Câu 2. Agent đã gửi yêu cầu nhưng không biết thành công hay chưa. Agent nên:
  A. Gửi lại ngay
  B. Ghi "chưa rõ" và báo người kiểm tra
  C. Bỏ qua
  D. Gửi lại ba lần

Câu 3. Tỷ lệ chuyển người quá cao thường cho thấy:
  A. Agent làm rất tốt
  B. Bản hướng dẫn còn thiếu nhiều trường hợp
  C. Chi phí quá thấp
  D. Không cần người giám sát

Câu 4. Ai quyết định thay đổi bản hướng dẫn của agent?
  A. Agent tự quyết
  B. Khách hàng
  C. Người chịu trách nhiệm, dựa trên đề xuất và số liệu
  D. Nhà cung cấp AI

Câu 5. Khi sự cố xảy ra, việc làm đầu tiên là:
  A. Tìm người có lỗi
  B. Dừng để thiệt hại không lan rộng
  C. Viết báo cáo tháng
  D. Đổi sang mô hình AI khác

Câu 6. Giai đoạn đầu tiên khi triển khai agent trong tổ chức là:
  A. Áp dụng cho toàn công ty
  B. Thí điểm một việc, một nhóm nhỏ, mức tự chủ thấp
  C. Cho agent tự làm mọi việc
  D. Mua nhiều công cụ nhất có thể

**Đáp án:** 1 – A; 2 – B; 3 – B; 4 – C; 5 – B; 6 – B

#### B. Câu hỏi tự luận

1. Trình bày bốn cơ chế giúp agent vận hành ổn định.
2. Đề xuất các chỉ số đo lường và nội dung báo cáo tuần cho agent trong công việc của anh/chị.
3. Phân tích một sự cố giả định bằng phương pháp 5 lần hỏi "vì sao" và đề xuất biện pháp khắc phục ở hai nơi.

@SEC ✅ YÊU CẦU ĐẠT CỦA PHẦN 4

- Trả lời đúng từ 5/6 câu trắc nghiệm trở lên.
- Hoàn thành mục 5 và mục 6 của hồ sơ thiết kế agent.
@}
@HV{
#### Tự kiểm tra Phần 4

Câu 13. Yêu cầu "chạy lại an toàn" nghĩa là:
  A. Chạy nhiều lần cũng cho kết quả như chạy một lần
  B. Chạy lại mỗi giờ
  C. Không bao giờ chạy lại
  D. Chạy lại khi có lỗi bất kỳ

Câu 14. Agent đã gửi yêu cầu nhưng không biết thành công hay chưa. Agent nên:
  A. Gửi lại ngay
  B. Ghi "chưa rõ" và báo người kiểm tra
  C. Bỏ qua
  D. Gửi lại ba lần

Câu 15. Ai quyết định thay đổi bản hướng dẫn của agent?
  A. Agent tự quyết
  B. Khách hàng
  C. Người chịu trách nhiệm, dựa trên đề xuất và số liệu
  D. Nhà cung cấp AI

Câu 16. Khi sự cố xảy ra, việc làm đầu tiên là:
  A. Tìm người có lỗi
  B. Dừng để thiệt hại không lan rộng
  C. Viết báo cáo tháng
  D. Đổi sang mô hình AI khác
@}
