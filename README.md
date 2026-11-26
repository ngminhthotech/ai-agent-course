# Tự động hóa công việc với tác tử AI (AI Agent)

Giáo trình và bộ video giảng dạy của **Học viện Design24**, dành cho học viên đa ngành, không cần biết lập trình.
Khóa học gồm 13 buổi × 2 tiết, chia 5 phần, 14 chương.

Giảng viên: ThS.NTK Nguyễn Hoài Anh, CEO | Founder Design24.

## Cấu trúc kho

| Thư mục | Nội dung |
|---|---|
| `giao-trinh/` | Các bản giáo trình (Word + PDF) và nguồn dựng |
| `giao-trinh/nguon-moi/` | Nguồn bản đa ngành hiện hành: `content/*.md` dùng chung cho bản giảng viên và tài liệu học viên, `src/build.js` dựng file Word |
| `giao-trinh/nguon/`, `giao-trinh/nguon-giangday/` | Nguồn hai bản đời đầu (bản đọc, bản giảng dạy) |
| `video-giang-day/giang-vien/` | Ảnh giảng viên và 7 bộ trang phục dùng cho avatar |
| `video-giang-day/V03/` | Video mẫu V03 "AI Agent là gì?" (bản 4) và toàn bộ nguồn dựng |
| `tham-khao/` | Tài liệu tham khảo (tóm tắt hệ thống đăng tin tự động dùng làm ví dụ) |

## Các bản giáo trình

- `GiaoTrinh_AIAgent_DaNganh`: giáo trình giảng viên, bản đa ngành (hiện hành).
- `TaiLieuHocVien_AIAgent_DaNganh`: tài liệu học viên, bản đa ngành (hiện hành).
- `GiaoTrinh_AIAgent`, `GiaoTrinh_AIAgent_GiangDay`: hai bản đời đầu, giữ để tham khảo.

## Quy trình dựng video (V03/build)

1. `scenes.json`: lời đọc từng cảnh.
2. Đọc lời bằng giọng clone trên Vbee (chế độ async) → `sXX.mp3`.
3. `timing.py`: căn thời gian từng câu theo khoảng lặng → `timing.json`.
4. `page.html`: trang hiệu ứng, mỗi cảnh định nghĩa trong `B{}`; `data-k` là cụm từ kích hoạt, `data-s` là âm hiệu ứng.
5. `render.js`: Playwright chụp từng khung 30 fps rồi ghép bằng ffmpeg (chạy song song theo đoạn).
6. `mix.py`: trộn giọng đọc, nhạc nền (tự giảm khi có lời) và âm hiệu ứng.
7. Intro: avatar AI (TopView, Avatar 4 Nhanh) nhép môi theo `intro_V03.mp3`; khung hình tách vào `build/av/` bằng
   `ffmpeg -i intro_avatar4_nhanh.mp4 -vf scale=1920:1080 build/av/%04d.jpg`.

Không lưu khóa API trong kho. Khóa Vbee/TopView để ở phần bí mật của môi trường chạy.
