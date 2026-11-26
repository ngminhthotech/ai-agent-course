# Repo auto-post (ngminhthotech/auto-post): tóm tắt cho giáo trình AI Agent

Nguồn: https://github.com/ngminhthotech/auto-post (công khai), commit mới nhất 14/11/2026.

## Repo làm gì

Hệ thống "Auto Post – Tìm Việc Số": mỗi ngày tự gom tin tuyển dụng (Cần Thơ, ĐBSCL, TP.HCM) từ CareerViet, vieclamcantho.com.vn, vieclam24h.vn; lọc tin lừa đảo, hết hạn; dựng ảnh và video bản tin 9:16 (Remotion, giọng đọc Vbee, người dẫn AI Topview Avatar); đăng lên Facebook, TikTok, YouTube Shorts qua Buffer; đăng tin lên website timviecso.vn; gỡ tin hết hạn; làm báo cáo hiệu quả hàng tuần.

Điểm đặc biệt: trong code KHÔNG gọi LLM nào. "Bộ não" là Claude Code chạy theo lịch (routine), đọc `ROUTINE.md` như bản hướng dẫn công việc, rồi gọi các lệnh Python/Node có sẵn như công cụ. Đây là một agent thật đang chạy sản xuất.

## Cấu trúc chính

| Phần | Vai trò trong mô hình agent |
| --- | --- |
| `ROUTINE.md` | "System prompt" / SOP của agent: các routine 7:00, 20:00, 2 giờ/lần, 0:23, thứ Hai 8:41 |
| `autopost/careerviet.py`, `sinhvien.py` | Công cụ thu thập và lọc dữ liệu (cân bằng khu vực 4:3:2, hạn mức theo loại hình) |
| `autopost/bantin.py` | Công cụ cấp cao: nén video, đăng 3 kênh bằng một lệnh, kiểm tra trạng thái, lưu bài |
| `autopost/buffer.py`, `facebook.py`, `youtube.py`, `make.py` | Công cụ hành động ra ngoài (đăng bài), có phương án dự phòng |
| `autopost/timviecso.py`, `website.py` | Công cụ CRUD trên website timviecso.vn |
| `autopost/insights.py` | Công cụ quan sát: lấy số liệu tương tác để agent tự đề xuất cải tiến |
| `render/` (voice.py, presenter.py, pops.py, video.sh) | Pipeline đa phương tiện: giọng đọc, người dẫn AI, dựng video |
| `video/` | Dự án Remotion (React) dựng các cảnh video |
| `.github/workflows/quet-tin.yml` | Đường chạy không cần agent (so sánh automation thuần với agent) |

## Phần dùng được làm bài học

1. **Agent = LLM + công cụ + hướng dẫn + lịch.** ROUTINE.md cho thấy viết "SOP cho agent" bằng ngôn ngữ tự nhiên: thứ tự bước, định dạng đầu ra, tiêu chí kiểm tra.
2. **Thiết kế công cụ cho agent.** Gói nhiều bước thành một lệnh an toàn (`python3 -m autopost.bantin dang out --date ...`), có `--dry-run`, `--draft`, kết quả ghi ra file JSON để agent đọc lại.
3. **Chạy không người giám sát (permission & sandbox).** Mục "Chạy không bị hỏi quyền": chỉ dùng lệnh nằm trong allowlist, không ghép lệnh, bị chặn thì không lách mà báo "⚠️ CẦN XỬ LÝ". Bài học về quyền hạn và human-in-the-loop.
4. **Guardrails viết bằng code, không chỉ bằng prompt.** `buffer.py` tự chặn bài TikTok thứ hai trong 20 giờ; `voice.py` có regex `RISKY` dừng khi lời đọc chứa từ nhạy cảm; luôn gắn nhãn `isAiGenerated`.
5. **Idempotency.** Kênh đã có `ket-qua-<kênh>.json` ok thì không đăng lại; website kiểm tra trùng YouTube id. Bài học: agent có thể chạy lại mà không gây hậu quả kép.
6. **Học từ sự cố (post-mortem thành luật).** Ngày 03/11, 05/11 Buffer báo "kẹt" nhưng video đã lên, agent đăng lại, TikTok cảnh cáo (06/11). Kết quả: thêm luật trong ROUTINE.md và khóa cứng trong code. Case study rất hay về rủi ro của agent tự thử lại.
7. **Agent kiểm tra chất lượng bằng thị giác.** Agent mở `out/khung.png` (18 khung hình) để tự xem video trước khi đăng.
8. **Vòng phản hồi.** Báo cáo tuần từ `insights.py` để agent đề xuất giờ đăng, kiểu video: mô hình agent tự tối ưu.
9. **Bí mật và hạ tầng.** Khóa API để ở Network secret / proxy của môi trường, không nằm trong repo: bài về bảo mật khi cho agent gọi API.
10. **So sánh agent và automation thuần.** Cùng `careerviet.py` chạy được bằng GitHub Actions (cron) hoặc bằng tác vụ Claude; thảo luận khi nào cần agent.
