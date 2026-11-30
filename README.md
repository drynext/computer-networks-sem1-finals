# MMT EXAM — Hệ thống ôn thi Mạng máy tính (Chương 1–5)

Chạy **offline** (mở `index.html` hoặc bấm đúp `Mo-he-thong.bat`) và chạy trực tiếp trên **GitHub Pages** (`https://<tên-tài-khoản>.github.io/<tên-repo>/`). Không cần cài đặt, không cần máy chủ, không gọi mạng.

## Nội dung
| Chương | Tên | Số câu | Nhận biết | Thông hiểu | Vận dụng |
|---|---|---|---|---|---|
| 1 | Nhập môn mạng máy tính | 47 | 15 | 17 | 15 |
| 2 | Kiến trúc phân tầng OSI | 79 | 20 | 40 | 19 |
| 3 | Mạng cục bộ | 34 | 12 | 14 | 8 |
| 4 | Những vấn đề cơ bản trên mạng | 59 | 14 | 21 | 24 |
| 5 | Mạng Internet và họ giao thức TCP/IP | 78 | 19 | 33 | 26 |
| | **Tổng** | **297** | 80 | 125 | 92 |

Nguồn câu hỏi: `nguon/On_thi_Mang_may_tinh_Chuong_1-5.docx`. Nguồn cẩm nang: `nguon/01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx` (đều bám Giáo trình Mạng máy tính 2025). Đáp án giữ đúng như tài liệu; 29 câu bài tập tính toán (CRC, Hamming, RSA, subnet, VLSM, phân mảnh IP…) đã được tự kiểm chứng bằng `tools/verify_calc.py`, đều khớp.

## Chức năng
- **Cẩm nang từng chương** (nguyên văn file `01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx`): 6 tab — Lời nói đầu + Chương 1–5. Giữ nguyên toàn bộ tiêu đề, 34 bảng, 8 khung lưu ý (“GHI NHỚ”, “GIÁO TRÌNH GHI SAI/NHẦM”), các khối sơ đồ/thuật toán (Bellman-Ford, Dijkstra, RSA…). Mỗi chương có mục lục chip, từng mục thu gọn/mở được, ô tìm kiếm không cần dấu có tô sáng từ khoá, và nút nhảy sang luyện tập/thi thử chương đó.
- **Thi thử** (tính giờ, điểm thang 10) và **Luyện tập** (hiện đáp án ngay); chọn phạm vi (toàn bộ / từng chương / sổ tay câu sai / câu chưa làm), **mức độ** (Nhận biết / Thông hiểu / Vận dụng), số câu.
- **Ngân hàng câu hỏi**: duyệt cả 297 câu, lọc theo chương, mức độ, trạng thái, tìm kiếm; luyện các câu đang lọc.
- **Sổ tay câu sai** tự cập nhật, **Lịch sử** xem lại chi tiết, tự lưu bài làm dở, sao lưu / khôi phục JSON.
- Xáo trộn đáp án an toàn (câu có “Cả A, B…”, “A và B” tự giữ nguyên thứ tự).
- Phím tắt: A–D / 1–4 chọn • ← → chuyển câu • F gắn cờ • Space kiểm tra (luyện tập).

## Cấu trúc thư mục
```
.                           ← thư mục gốc của repo (index.html phải nằm ở đây)
├── index.html
├── Mo-he-thong.bat         Mở nhanh trên Windows
├── .nojekyll               Báo GitHub Pages phục vụ nguyên trạng (không qua Jekyll)
├── css/style.css
├── js/
│   ├── storage.js          Lưu tiến độ (localStorage, khoá bắt đầu bằng mmt_)
│   ├── engine.js           Ngân hàng, tạo đề, xáo trộn, chấm điểm
│   └── ui.js               Màn hình, phòng thi, cẩm nang, ngân hàng, sổ tay, lịch sử
├── data/
│   ├── chapters.js         Tiêu đề & thống kê 5 chương
│   ├── chuong-1.js … chuong-5.js   Câu hỏi từng chương
│   ├── handbook.js         Dữ liệu tab Cẩm nang (nguyên văn từ file Word)
│   ├── explanations.js     (Tuỳ chọn) lời giải thích theo ID câu
│   └── json/               Bản JSON (chuong-N.json, all-questions.json, handbook.json)
├── nguon/                  2 tài liệu Word gốc (ngân hàng câu hỏi + cẩm nang)
└── tools/                  parse_docx.py • build_data.py • parse_handbook.py • verify_calc.py • parsed_raw.json
```
Mọi đường dẫn trong `index.html` đều là đường dẫn tương đối (`./css/…`, `./js/…`, `./data/…`) và đúng chữ hoa/thường theo tên file thực tế (toàn bộ tên file viết thường).

## Đẩy lên GitHub để chạy trên github.io
1. Đăng nhập GitHub → **New repository** → đặt tên (vd `mang-may-tinh-on-thi`) → **Public** → Create.
2. Tải mã nguồn lên — chọn một trong hai cách:
   - **Giao diện web:** *Add file → Upload files*, kéo thả **toàn bộ nội dung bên trong thư mục** (không kéo file .zip; `index.html` phải nằm ở gốc repo, kể cả thư mục `css`, `js`, `data`, và file `.nojekyll`) → *Commit changes*.
   - **Dòng lệnh** (trong thư mục đã giải nén):
     ```bash
     git init
     git add .
     git commit -m "On thi Mang may tinh"
     git branch -M main
     git remote add origin https://github.com/<tên-tài-khoản>/<tên-repo>.git
     git push -u origin main
     ```
3. Vào **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main**, thư mục **/(root)** → **Save**.
4. Đợi khoảng 1–2 phút, mở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Lưu ý: tiến độ lưu trong trình duyệt của từng thiết bị (dùng “Sao lưu / Nhập dữ liệu” để chuyển máy). Sau khi cập nhật code, nhấn Ctrl + F5 để tải lại bản mới.

## Cập nhật nội dung
- Câu hỏi: sửa file Word rồi chạy `python tools/parse_docx.py` → `python tools/build_data.py` (cần `pip install python-docx`).
- Cẩm nang: thay file Word trong `nguon/` rồi chạy `python tools/parse_handbook.py`; kiểm tra đủ chữ so với Word bằng `python tools/parse_handbook.py --verify`.
- Thêm giải thích cho câu: `data/explanations.js` — `"C4_038": "…"`.
