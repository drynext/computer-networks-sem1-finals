/* Cẩm nang kiến thức Mạng máy tính (nguyên văn từ 01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx) — tự sinh bởi tools/parse_handbook.py */
window.MMT_HANDBOOK = {
 "hero": [
  "BỘ TÀI LIỆU ÔN THI – MỤC TIÊU ĐIỂM A",
  "CẨM NANG KIẾN THỨC MẠNG MÁY TÍNH",
  "Chương 1 – Chương 5",
  "Căn cứ: Giáo trình Mạng máy tính 2025",
  "Cấu trúc 10 phần thống nhất cho mỗi chương"
 ],
 "sections": [
  {
   "id": "intro",
   "title": "LỜI NÓI ĐẦU VÀ CÁCH SỬ DỤNG",
   "blocks": [
    {
     "t": "p",
     "x": "Tài liệu này là <b>bản nâng cấp trực tiếp</b> từ bộ “Ôn thi Mạng máy tính Chương 1–5”, được đối chiếu với <b>Giáo trình Mạng máy tính 2025</b> (chỉ Chương 1–5). Mỗi chương theo cấu trúc <b>10 phần thống nhất</b>: (1) Tổng quan; (2) Hệ thống kiến thức trọng tâm; (3) Định nghĩa; (4) Nguyên lý và quy trình; (5) Công thức – thông số; (6) Bảng so sánh; (7) Con số và thuật ngữ; (8) Bẫy trắc nghiệm; (9) Nội dung dễ bỏ sót; (10) Checklist."
    },
    {
     "t": "call",
     "k": "note",
     "x": "<b>GHI NHỚ: </b>Tài liệu đi cùng: <b>Ngân hàng câu hỏi</b>, <b>Sổ tay công thức và bài tập</b>, <b>Tổng hợp bẫy trắc nghiệm</b>, <b>3 đề thi thử</b> và <b>Báo cáo kiểm toán</b>. Phần <b>Cẩm nang</b> chỉ nêu bẫy tiêu biểu; bảng đầy đủ nằm ở file Bẫy."
    },
    {
     "t": "call",
     "k": "wrong",
     "x": "<b>GIÁO TRÌNH GHI SAI/NHẦM: </b>Một số chỗ <b>giáo trình ghi nhầm/không khớp chuẩn</b> (ví dụ lớp địa chỉ C, 10BASE5, bit T của ToS, vị trí bit kiểm tra Hamming). Chúng được đánh dấu bằng khung màu tím “GIÁO TRÌNH GHI SAI/NHẦM” kèm đáp án nên dùng khi thi. Nếu đề của giảng viên bám nguyên văn giáo trình, hãy hỏi lại giảng viên."
    },
    {
     "t": "h2",
     "x": "Cách học đề xuất"
    },
    {
     "t": "p",
     "x": "<b>1. </b>Đọc phần 1–4 của từng chương, tự vẽ lại sơ đồ/bảng."
    },
    {
     "t": "p",
     "x": "<b>2. </b>Học thuộc phần 5–7, làm lại các ví dụ tính toán trong Sổ tay."
    },
    {
     "t": "p",
     "x": "<b>3. </b>Đọc kỹ phần 8–9, đối chiếu file Bẫy."
    },
    {
     "t": "p",
     "x": "<b>4. </b>Làm Ngân hàng câu hỏi theo mức 1→4, rồi thi thử 3 đề trong 45–60 phút/đề."
    },
    {
     "t": "p",
     "x": "<b>5. </b>Tự đánh dấu checklist phần 10."
    }
   ],
   "short": "Lời nói đầu",
   "name": "Lời nói đầu và cách sử dụng"
  },
  {
   "id": "c1",
   "title": "CHƯƠNG 1 – NHẬP MÔN MẠNG MÁY TÍNH",
   "blocks": [
    {
     "t": "h2",
     "x": "Phần 1.1 – Tổng quan, đường truyền và phân loại mạng"
    },
    {
     "t": "h3",
     "x": "1. Tổng quan và mục tiêu cần nắm"
    },
    {
     "t": "ul",
     "i": [
      "Nắm <b>lý do ra đời</b> của mạng (tập trung → nhiều trạm → bộ tập trung → mạng truyền tin) và <b>4 mục đích</b> nối mạng.",
      "Phân biệt <b>kiến trúc mạng = topo + giao thức</b>, 2 kiểu nối (điểm–điểm / quảng bá), 3 kỹ thuật chuyển mạch, 4 loại mạng theo khoảng cách.",
      "Thuộc <b>mô hình OSI 7 tầng</b>: tên tầng, số hiệu, chức năng, ví dụ giao thức; nguyên lý thêm/bớt header; 4 hàm nguyên thủy; liên kết / không liên kết.",
      "Biết 2 giải pháp thiết kế <b>hệ điều hành mạng</b> và <b>chức năng – tầng OSI của từng thiết bị</b> (Hub, Repeater, Bridge, Multiplexer, Router, Modem)."
     ]
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Chủ đề</b>",
      "<b>Nội dung trọng tâm</b>"
     ],
     "r": [
      [
       "<b>Lịch sử (1.1.1)</b>",
       "Trước thập niên 1970: thiết bị đầu cuối nối trực tiếp máy tính trung tâm. Số trạm tăng → <b>bộ tập trung</b> (giảm tốn vật liệu nối, quản lý nhẹ hơn). Sau đó dùng máy <b>Mini</b> làm <b>bộ tiền xử lý</b> quản lý đường truyền → mạng truyền tin gồm <b>nút truyền tin + đường dây truyền tin</b>."
      ],
      [
       "<b>4 mục đích nối mạng (1.1.2)</b>",
       "(1) Chia sẻ tài nguyên; (2) trao đổi thông tin giữa các máy ở xa; (3) tăng hiệu quả khai thác, xử lý và <b>độ tin cậy</b>; (4) tăng tốc xử lý dữ liệu."
      ],
      [
       "<b>Đường truyền vật lý</b>",
       "Hữu tuyến: <b>cáp xoắn đôi</b> (64 Kbps → vài chục Mbps), <b>cáp đồng trục</b> (hàng chục Mbps), <b>cáp quang</b> (tối đa ~1000 Mbps). Vô tuyến: <b>sóng radio, sóng cực ngắn (viba), hồng ngoại</b>."
      ],
      [
       "<b>4 đặc trưng đường truyền</b>",
       "<b>Giải thông</b> (bandwidth – phạm vi tần số), <b>thông lượng</b> (throughput – bit/giây), <b>độ suy hao</b> (cáp càng dài càng lớn), <b>độ nhiễu điện từ</b>."
      ],
      [
       "<b>Kiến trúc mạng</b>",
       "= <b>Topo (hình trạng)</b> + <b>Giao thức</b>. Điểm–điểm: sao, chu trình, cây, đầy đủ (mạng “lưu và chuyển tiếp”). Quảng bá (điểm–nhiều điểm): Bus, Ring, vệ tinh/radio; cần <b>địa chỉ đích</b> trong dữ liệu."
      ],
      [
       "<b>Phân loại theo khoảng cách</b>",
       "<b>LAN</b> (cơ quan, trường học) – <b>MAN</b> (thành phố, hàng trăm km) – <b>WAN</b> (quốc gia/khu vực) – <b>VAN</b> (toàn cầu, mọi lục địa). Về sau gộp thành 2 loại: <b>LAN và WAN</b>."
      ],
      [
       "<b>Phân loại theo khai thác dữ liệu</b>",
       "<b>Ngang hàng (peer-to-peer)</b>: không có máy chủ. <b>Chủ/khách (client/server)</b>: ít nhất một máy chủ cài hệ điều hành mạng, điều khiển và phân chia tài nguyên."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "3. Định nghĩa và bản chất của khái niệm"
    },
    {
     "t": "ul",
     "i": [
      "<b>Giao thức (protocol)</b>: tập quy tắc, quy ước (khuôn dạng dữ liệu – cú pháp/ngữ nghĩa, thủ tục gửi/nhận, kiểm soát, xử lý lỗi) mà mọi thực thể phải tuân theo.",
      "<b>Topo</b>: cách ghép nối các máy tính. <b>Giải thông</b> ≠ <b>thông lượng</b>: giải thông là phạm vi tần số, thông lượng là tốc độ truyền thực (bit/s).",
      "<b>Chuyển mạch kênh</b>: giữa hai thực thể tạo một kênh cứng, cố định, duy trì đến khi ngắt (ví dụ mạng điện thoại). <b>Chuyển mạch thông báo</b>: nút lưu tạm “thông báo” rồi chuyển tiếp theo địa chỉ đích. <b>Chuyển mạch gói</b>: thông báo chia thành nhiều gói ~256 byte, có địa chỉ nguồn–đích, đi nhiều đường.",
      "<b>ISDN</b>: mạng dịch vụ tích hợp số, tổ hợp <b>chuyển mạch kênh + chuyển mạch gói</b> trong một mạng thống nhất."
     ]
    },
    {
     "t": "h3",
     "x": "4. Nguyên lý hoạt động và quy trình thực hiện"
    },
    {
     "t": "p",
     "x": "<b>Quá trình chọn kỹ thuật chuyển mạch</b>: kênh (cần thiết lập kênh trước, kênh có thể bỏ không) → thông báo (hiệu suất cao hơn nhưng thông báo lớn lỗi phải truyền lại toàn bộ) → gói (nút xử lý trọn gói trong bộ nhớ, không lưu đĩa nên nhanh hơn; bù lại <b>khó tập hợp lại</b> các gói nếu đi nhiều đường)."
    },
    {
     "t": "tbl",
     "h": [
      "<b>Tiêu chí</b>",
      "<b>Chuyển mạch kênh</b>",
      "<b>Chuyển mạch thông báo</b>",
      "<b>Chuyển mạch gói</b>"
     ],
     "r": [
      [
       "<b>Đơn vị</b>",
       "Kênh cố định",
       "Thông báo (kích thước tùy ý)",
       "Gói ~256 byte"
      ],
      [
       "<b>Ưu điểm</b>",
       "Đường truyền ổn định",
       "Hiệu suất cao hơn; ưu tiên thông báo; địa chỉ quảng bá",
       "Hiệu suất cao, mềm dẻo, phổ biến nhất hiện nay"
      ],
      [
       "<b>Nhược điểm</b>",
       "Hiệu suất thấp (kênh bỏ không); tốn thời gian thiết lập kênh",
       "Thông báo lớn bị lỗi → truyền lại; cần lưu trữ tạm",
       "Tập hợp lại gói khó; đòi hỏi thời gian chuyển mạch cực ngắn"
      ],
      [
       "<b>Ví dụ</b>",
       "Mạng điện thoại",
       "Thư điện tử (e-mail)",
       "Mạng dữ liệu hiện đại (X.25, IP)"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "5. Công thức, thông số và điều kiện áp dụng"
    },
    {
     "t": "p",
     "x": "Chương 1 <b>không có công thức tính toán</b>. Các thông số cần thuộc: cáp xoắn đôi 64 Kbps → vài chục Mbps; đồng trục hàng chục Mbps; cáp quang tới 1000 Mbps; gói tin ~256 byte; MAN ~ hàng trăm km."
    },
    {
     "t": "h3",
     "x": "6. Bảng so sánh các khái niệm dễ nhầm"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Cặp dễ nhầm</b>",
      "<b>Khái niệm A</b>",
      "<b>Khái niệm B</b>"
     ],
     "r": [
      [
       "<b>Giải thông / Thông lượng</b>",
       "Phạm vi tần số đường truyền đáp ứng được",
       "Tốc độ truyền dữ liệu thực tế (bit/s)"
      ],
      [
       "<b>Điểm–điểm / Quảng bá</b>",
       "Mỗi cặp nút một đường; lưu &amp; chuyển tiếp (sao, chu trình, cây, đầy đủ)",
       "Chung một đường truyền vật lý; dữ liệu có địa chỉ đích (Bus, Ring, vệ tinh/radio)"
      ],
      [
       "<b>Ngang hàng / Chủ–khách</b>",
       "Không có máy chủ",
       "≥ 1 máy chủ cài HĐH mạng"
      ],
      [
       "<b>MAN / VAN</b>",
       "Cỡ thành phố, hàng trăm km",
       "Toàn cầu, nhiều lục địa"
      ]
     ]
    },
    {
     "t": "h2",
     "x": "Phần 1.2 – Kiến trúc phân tầng, mô hình OSI, hệ điều hành mạng, thiết bị"
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm (tiếp)"
    },
    {
     "t": "ul",
     "i": [
      "<b>Ý nghĩa phân tầng</b>: dễ thiết kế/cài đặt; tầng dưới phục vụ tầng trên; số tầng, tên, chức năng do người thiết kế quy định; mỗi tầng nghiên cứu triển khai <b>độc lập</b>.",
      "<b>5 nguyên tắc xây dựng OSI</b>: giới hạn số tầng ở mức cần thiết; mô tả dịch vụ tầng càng đơn giản càng tốt; chức năng/công nghệ khác nhau <b>tách biệt</b>, chức năng giống nhau <b>cùng một tầng</b>; sửa một tầng không ảnh hưởng tầng khác; có thể chia/bỏ tầng con."
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Tầng</b>",
      "<b>Tên</b>",
      "<b>Chức năng khái quát</b>",
      "<b>Ví dụ giao thức</b>"
     ],
     "r": [
      [
       "7",
       "Ứng dụng",
       "Mức cao nhất; cho người dùng truy cập môi trường OSI; dịch vụ thông tin phân tán (chuyển file, thư điện tử)",
       "–"
      ],
      [
       "6",
       "Trình diễn",
       "Biểu diễn (cú pháp) dữ liệu giữa hai tiến trình; cú pháp trừu tượng/truyền; an toàn dữ liệu",
       "–"
      ],
      [
       "5",
       "Phiên",
       "Thiết lập/hủy kênh đối thoại giữa hai thực thể ứng dụng; khôi phục lỗi; đồng bộ phiên",
       "–"
      ],
      [
       "4",
       "Giao vận",
       "Truyền dữ liệu, kiểm soát lỗi và luồng <b>end-to-end</b>; ghép kênh, cắt/hợp dữ liệu",
       "SPX, TCP, UDP"
      ],
      [
       "3",
       "Mạng",
       "Định tuyến, điều khiển lưu lượng, thiết lập/kết thúc cuộc gọi, cắt/hợp dữ liệu",
       "IPX, X.25PLP, IP"
      ],
      [
       "2",
       "Liên kết dữ liệu",
       "Thiết lập/duy trì/hủy liên kết dữ liệu, kiểm soát luồng, khắc phục sai sót",
       "BSC, HDLC, SDLC, LAPB, LAPD"
      ],
      [
       "1",
       "Vật lý",
       "Phương tiện truyền tin; khởi động/duy trì/hủy liên kết vật lý; truyền <b>dòng bit</b>",
       "–"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "3. Định nghĩa và bản chất của khái niệm (tiếp)"
    },
    {
     "t": "ul",
     "i": [
      "<b>Giao diện (interface)</b>: giữa hai tầng <b>liền kề</b> trong một hệ thống. <b>Giao thức</b>: giữa hai tầng <b>đồng mức</b> của hai hệ thống.",
      "<b>Hàm nguyên thủy</b>: Request (đề nghị) – Indication (chỉ báo) – Response (trả lời) – Confirm (xác nhận). <b>Phương thức có liên kết</b>: 3 giai đoạn CONNECT – DATA – DISCONNECT. <b>Không liên kết</b>: chỉ giai đoạn truyền dữ liệu. 4 hàm × 3 giai đoạn → <b>12 thủ tục chính</b>.",
      "<b>NOS (hệ điều hành mạng)</b>: HĐH trên phạm vi toàn mạng quản lý dữ liệu và tính toán thống nhất."
     ]
    },
    {
     "t": "h3",
     "x": "4. Nguyên lý hoạt động và quy trình thực hiện (tiếp)"
    },
    {
     "t": "p",
     "x": "<b>Đóng gói / mở gói</b>: bên gửi – dữ liệu tầng N xuống tầng N−1 được coi là đơn vị dữ liệu của tầng N−1, <b>header thêm vào ĐẦU</b>; nếu quá dài thì <b>chia đoạn</b>, mỗi đoạn có header. Bên nhận – mỗi tầng <b>phân tích rồi cắt bỏ</b> header trước khi chuyển lên. Dữ liệu <b>không</b> truyền trực tiếp giữa hai tầng đồng mức mà phải đi xuống tầng vật lý."
    },
    {
     "t": "pre",
     "x": "A: Tầng N → ... → Tầng 1 → [Đường truyền vật lý] → Tầng 1 → ... → Tầng N :B\nThiết lập liên kết:  Request(A) → Indication(B) → Response(B) → Confirm(A)\nTruyền 1 gói       :  Data.request(A) → Data.indication(B)\nHủy liên kết        :  Disconnect.request(A) → Disconnect.indication(B)"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Giải pháp HĐH mạng</b>",
      "<b>Đặc điểm</b>"
     ],
     "r": [
      [
       "<b>(1) Tôn trọng HĐH cục bộ</b>",
       "NOS là tập <b>tiện ích/agent</b> chạy trên các máy; agent cung cấp giao diện đồng nhất, dịch lệnh người dùng sang lệnh hệ cục bộ. <b>Dễ cài đặt</b>, không vô hiệu hóa phần mềm sẵn có, nhưng chỉ khả thi khi biết trước các tệp cần dùng. Thường dùng cho <b>WAN</b> không thuần nhất."
      ],
      [
       "<b>(2) HĐH phân tán thuần nhất</b>",
       "Bỏ HĐH cục bộ, cài một HĐH thuần nhất; “đẹp hơn” nhưng <b>phức tạp hơn nhiều</b>. Hai mô hình: <b>tiến trình</b> (mỗi tài nguyên do một tiến trình/SERVER quản lý; cần IPC) và <b>đối tượng</b> (quản lý “giấy phép”). Thường dùng cho <b>LAN</b>."
      ],
      [
       "<b>IPC: lời gọi hàm / chuyển thông báo</b>",
       "Lời gọi hàm: chặt chẽ, nhất quán nhưng <b>thiếu mềm dẻo</b> (hàm gọi bị “treo”). Chuyển thông báo: <b>mềm dẻo hơn</b>, mã tiến trình tách biệt, nhưng phải giải quyết địa chỉ hóa, liên kết ảo, cắt/hợp, kiểm soát luồng, broadcast."
      ]
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Thiết bị</b>",
      "<b>Chức năng</b>",
      "<b>Tầng OSI</b>"
     ],
     "r": [
      [
       "<b>Hub</b>",
       "3 loại: <b>bị động</b> (chỉ tổ hợp tín hiệu), <b>chủ động</b> (khuếch đại, xử lý tín hiệu), <b>thông minh</b> (chủ động + hỗ trợ giao thức, chọn đường nhanh)",
       "Vật lý"
      ],
      [
       "<b>Repeater</b>",
       "Nhận–chuyển tiếp tín hiệu; khuếch đại và <b>tái sinh</b> → mở rộng phạm vi",
       "Vật lý"
      ],
      [
       "<b>Bridge</b>",
       "Nối vật lý hai mạng: nhận gói → kiểm tra địa chỉ đích → <b>cùng mạng thì bỏ qua</b>, khác mạng thì chuyển tiếp",
       "Vật lý + Liên kết dữ liệu"
      ],
      [
       "<b>Multiplexer</b>",
       "Tổ hợp tín hiệu nhiều kênh để dùng chung đường vật lý và phân tích lại thành tín hiệu ban đầu (multiplexing / demultiplexing)",
       "–"
      ],
      [
       "<b>Router</b>",
       "Thông minh hơn Bridge; chọn đường tối ưu theo tiêu chuẩn cho trước; nối các mạng khác nhau thành <b>liên mạng</b>; làm việc với nhiều giao thức",
       "Mạng"
      ],
      [
       "<b>Modem</b>",
       "Điều chế/giải điều chế: số ↔ tương tự trên mạng thoại; kỹ thuật điều chế: biên độ (AM), tần số (FM), pha (PM). Thuộc <b>DCE</b>",
       "Vật lý"
      ]
     ]
    },
    {
     "t": "p",
     "x": "<b>Phương thức truyền giữa hai điểm</b>: đơn công (Simplex – một hướng); bán song công (Half-duplex – hai hướng nhưng mỗi thời điểm một hướng); song công (Duplex – nhận và phát cùng lúc)."
    },
    {
     "t": "h3",
     "x": "Các tổ chức chuẩn hóa"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Tổ chức</b>",
      "<b>Nội dung cần nhớ</b>"
     ],
     "r": [
      [
       "<b>ISO</b>",
       "Thành lập <b>1977</b>, bảo trợ Liên hợp quốc; hơn <b>500 chuẩn</b>; chia thành các ủy ban kỹ thuật <b>TC</b> (TC97 – xử lý tin), tiểu ban SC, nhóm làm việc. Chuẩn ISO = chuẩn quốc tế chính thức; xây dựng <b>mô hình OSI</b>."
      ],
      [
       "<b>CCITT</b>",
       "Tư vấn quốc tế về điện tín–điện thoại. Khuyến nghị loại <b>V</b> (truyền dữ liệu), <b>X</b> (mạng truyền dữ liệu công cộng), <b>I</b> (ISDN)."
      ],
      [
       "<b>IEEE</b>",
       "Viện kỹ thuật điện–điện tử Mỹ; đi đầu chuẩn hóa <b>mạng cục bộ</b> (họ 802.x)."
      ],
      [
       "<b>Khác</b>",
       "ECMA (hãng sản xuất máy tính châu Âu), ANSI (viện tiêu chuẩn quốc gia Mỹ). ISO/IEEE → chuẩn cho nhà sản xuất máy tính; CCITT → chuẩn kết nối vào mạng công cộng."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "7. Những con số, thuật ngữ cần ghi nhớ"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Con số / thuật ngữ</b>",
      "<b>Giá trị</b>"
     ],
     "r": [
      [
       "<b>Số tầng OSI</b>",
       "7 (4 tầng thấp: vật lý–giao vận; 3 tầng cao: phiên–ứng dụng)"
      ],
      [
       "<b>Gói tin chuyển mạch gói</b>",
       "~256 byte"
      ],
      [
       "<b>ISO</b>",
       "1977; &gt;500 chuẩn; TC97"
      ],
      [
       "<b>Số thủ tục OSI</b>",
       "12 = 4 hàm × 3 giai đoạn"
      ],
      [
       "<b>Cáp quang / xoắn đôi / đồng trục</b>",
       "≤1000 Mbps / 64 Kbps–vài chục Mbps / hàng chục Mbps"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "8. Các bẫy trắc nghiệm thường gặp"
    },
    {
     "t": "ul",
     "i": [
      "“Header thêm vào <b>cuối</b> dữ liệu” → <b>sai</b> (thêm vào đầu). “Tầng đồng mức giao tiếp trực tiếp” → sai (qua tầng vật lý).",
      "Bridge hoạt động ở <b>tầng 2</b> (vật lý + liên kết dữ liệu); Router ở <b>tầng 3</b> – hay bị đảo.",
      "Chuyển mạch <b>gói</b> có hiệu suất cao hơn thông báo, nhưng <b>tập hợp lại khó</b>; thông báo hợp <b>e-mail</b>; kênh hợp <b>điện thoại</b>.",
      "WAN thường theo giải pháp NOS (1); LAN thường theo (2) – dễ đảo.",
      "Hàm nguyên thủy: Request → Indication → Response → Confirm (không phải Request → Confirm → …)."
     ]
    },
    {
     "t": "h3",
     "x": "9. Những nội dung dễ bị bỏ sót"
    },
    {
     "t": "ul",
     "i": [
      "Chức năng của máy tính trung tâm / bộ tiền xử lý / bộ tập trung / thiết bị đầu cuối (mục 1.1.1).",
      "Truyền không liên kết: các gói đi nhiều hướng nhưng khó tập hợp; truyền có liên kết: tin cậy cao nhưng cài đặt phức tạp.",
      "ECMA, ANSI; TC97; ISO ≠ CCITT về đối tượng phục vụ; chuẩn không có nghĩa “mỗi tầng một giao thức chuẩn duy nhất”.",
      "Modulation: AM/FM/PM; tốc độ modem 300–56600 bit/s; 3 chế độ Simplex/Half/Full."
     ]
    },
    {
     "t": "h3",
     "x": "10. Checklist kiến thức trước khi thi"
    },
    {
     "t": "ul",
     "i": [
      "☐ Kể đủ 4 mục đích nối mạng, 4 đặc trưng đường truyền.",
      "☐ Vẽ lại 7 tầng OSI, nêu chức năng và 1 ví dụ giao thức mỗi tầng 2–4.",
      "☐ Mô tả đóng gói/mở gói; 4 hàm nguyên thủy; chuỗi hàm CONNECT/DATA/DISCONNECT.",
      "☐ So sánh 3 kiểu chuyển mạch; 2 giải pháp NOS; tầng OSI của từng thiết bị.",
      "☐ Nêu ISO/CCITT/IEEE/ECMA/ANSI và khuyến nghị V, X, I."
     ]
    }
   ],
   "short": "Chương 1",
   "name": "Nhập môn mạng máy tính"
  },
  {
   "id": "c2",
   "title": "CHƯƠNG 2 – KIẾN TRÚC PHÂN TẦNG OSI",
   "blocks": [
    {
     "t": "h2",
     "x": "Phần 2.1 – Tầng vật lý và tầng liên kết dữ liệu"
    },
    {
     "t": "h3",
     "x": "1. Tổng quan và mục tiêu cần nắm"
    },
    {
     "t": "ul",
     "i": [
      "Tầng vật lý: <b>DTE/DCE</b>, các chuẩn <b>RS-232-C, RS-449 (RS-423-A, RS-422-A), X.21</b> và thông số.",
      "Tầng liên kết dữ liệu: <b>BSC</b> (hướng ký tự) và <b>HDLC</b> (hướng bit) – khung, trường, bit stuffing, các loại khung U/I/S; LAP-B, LAP-D.",
      "Tầng mạng: <b>kỹ thuật chọn đường</b> (tĩnh/thích nghi; Bellman–Ford, Dijkstra), <b>X.25PLP</b>, dịch vụ OSI, <b>Frame Relay</b>, <b>ATM</b>.",
      "Tầng giao vận, phiên, trình diễn, ứng dụng: dịch vụ, giao thức chuẩn, TPDU, QoS."
     ]
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Chủ đề</b>",
      "<b>Nội dung trọng tâm</b>"
     ],
     "r": [
      [
       "<b>Tầng vật lý</b>",
       "Cung cấp phương tiện <b>điện, cơ, chức năng, thủ tục</b> để kích hoạt/duy trì/hủy kết nối vật lý. <b>Không có PDU, không có header</b>; dữ liệu truyền theo dòng bit."
      ],
      [
       "<b>DTE / DCE</b>",
       "<b>DTE</b>: máy của người dùng cuối (máy tính, terminal) – nơi đặt ứng dụng. <b>DCE</b>: thiết bị nối DTE với đường truyền (Modem, Transducer, Multiplexer…), có thể nằm trong DTE hoặc độc lập."
      ],
      [
       "<b>RS-232-C (EIA)</b>",
       "Giao diện DTE–DCE; đầu nối <b>25 chân</b>; bit 0/1 ứng với tín hiệu <b>&lt; −3V / &gt; +3V</b>; tốc độ <b>≤ 20 Kbps</b>, khoảng cách <b>&lt; 15 m</b>; mỗi chiều 1 mạch dữ liệu → <b>full-duplex</b>; modem đồng bộ phải cung cấp đồng hồ gửi/nhận."
      ],
      [
       "<b>RS-449</b>",
       "Thay thế RS-232-C (hạn chế tốc độ/khoảng cách). Đầu nối <b>37 chân</b> (+ <b>9 chân</b> nếu có kênh phụ); thêm <b>10 mạch</b> mới. RS-423-A (<b>không cân bằng</b>): 3 Kbps @1000 m, 300 Kbps @10 m. RS-422-A (<b>cân bằng</b>): 100 Kbps @1200 m, 20 Mbps @12 m."
      ],
      [
       "<b>X.21 (CCITT)</b>",
       "Đầu nối <b>15 chân</b>; mạch G, RA, <b>T, R, C, I, S, B</b>; chỉ định nghĩa cho truyền <b>đồng bộ</b> (mạch S – đồng bộ bit, B – đồng bộ byte); mềm dẻo hơn RS-232-C và RS-449."
      ],
      [
       "<b>Tầng liên kết DL</b>",
       "Truyền tin cậy giữa hai máy <b>cạnh nhau</b>; đồng bộ hóa, kiểm soát lỗi, kiểm soát luồng. DLP chia <b>dị bộ / đồng bộ</b>; đồng bộ chia <b>hướng ký tự</b> (BSC, Kermit; ASCII/EBCDIC) và <b>hướng bit</b> (HDLC, LAP-B, LAP-D, SLIP, PPP)."
      ],
      [
       "<b>BSC (IBM)</b>",
       "Hướng ký tự, <b>bán song công</b>, đồng bộ. Ký tự: SOH, STX, ETX, EOT, ETB, ENQ, DLE, ACK, NAK, SYN. Khung: <b>SOH–Header–STX–Text–ETX/ETB–BCC</b>. BCC = 8 bit VRC hoặc 16 bit CRC-16."
      ],
      [
       "<b>HDLC (ISO)</b>",
       "Hướng bit, point-to-point và multipoint, hỗ trợ song công; tiền thân SDLC (IBM), ADCCP (ANSI). Khung: <b>Cờ 8 | Địa chỉ 8/16 | Điều khiển 8/16 | Thông tin | FCS 16/32 | Cờ 8</b>. Cờ = <b>01111110</b>; FCS thường dùng CRC-CCITT <b>x^16 + x^12 + x^5 + 1</b>."
      ]
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Loại khung HDLC</b>",
      "<b>Bit điều khiển (1→8)</b>",
      "<b>Công dụng</b>",
      "<b>Chi tiết</b>"
     ],
     "r": [
      [
       "<b>I</b> (Information)",
       "0 | N(S) 3 bit | P/F | N(R) 3 bit",
       "Mang thông tin/số liệu (có thể mang ACK)",
       "N(S): số thứ tự khung I gửi đi; N(R): số khung I đang chờ nhận, ngầm báo nhận tốt các khung &lt; N(R)"
      ],
      [
       "<b>S</b> (Supervisor)",
       "1 0 | SS | P/F | N(R)",
       "Điều khiển luồng và lỗi",
       "SS: 00 <b>RR</b>, 01 <b>REJ</b>, 10 <b>RNR</b>, 11 <b>SREJ</b>"
      ],
      [
       "<b>U</b> (Unnumbered)",
       "1 1 | MM | P/F | MMM",
       "Thiết lập/hủy liên kết; khung điều khiển",
       "5 bit M → 2^5 = 32 khung U; phổ biến: SNRM, SARM, SABM, DISC, UA"
      ]
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Khung U</b>",
      "<b>Mã (bit 1–8)</b>",
      "<b>Ý nghĩa</b>"
     ],
     "r": [
      [
       "<b>SNRM</b>",
       "1 1 0 0 P 0 0 1",
       "Set Normal Response Mode – phương thức trả lời chuẩn; cấu hình <b>không cân bằng</b>"
      ],
      [
       "<b>SARM</b>",
       "1 1 1 1 P 0 0 0",
       "Set Asynchronous Response Mode – trạm tớ được thiết lập đường truyền không cần trạm chủ cho phép"
      ],
      [
       "<b>SABM</b>",
       "1 1 1 1 P 1 0 0",
       "Set Asynchronous Balanced Mode – dị bộ <b>cân bằng</b>, điểm–điểm, hai chiều, các trạm <b>tương đương</b>"
      ],
      [
       "<b>DISC</b>",
       "1 1 0 0 P 0 1 0",
       "Disconnect – giải phóng liên kết"
      ],
      [
       "<b>UA</b>",
       "1 1 0 0 F 1 1 0",
       "Unnumbered Acknowledgement – báo nhận"
      ]
     ]
    },
    {
     "t": "ul",
     "i": [
      "<b>P (Poll)</b>: khung yêu cầu; <b>F (Final)</b>: khung trả lời.",
      "<b>RR</b>: sẵn sàng nhận + báo nhận khung &lt; N(R). <b>REJ</b>: yêu cầu truyền lại <b>từ N(R) trở đi</b>. <b>RNR</b>: tạm <b>không</b> sẵn sàng nhận. <b>SREJ</b>: yêu cầu truyền lại <b>đúng một</b> khung N(R).",
      "<b>LAP-B</b>: tập con HDLC, tương ứng SABM, điểm–điểm duplex nối máy tính (DTE) vào mạng chuyển mạch gói công cộng (DCE là tổng đài) – ý nghĩa <b>cục bộ</b>. <b>LAP-D</b>: dùng cho <b>kênh báo hiệu D của ISDN</b>; mở rộng dùng cho Frame Relay."
     ]
    },
    {
     "t": "h3",
     "x": "3. Định nghĩa và bản chất của khái niệm"
    },
    {
     "t": "ul",
     "i": [
      "<b>Bit stuffing</b>: khi phát hiện <b>5 bit 1 liên tiếp</b> → tự động chèn thêm <b>1 bit 0</b>; bên nhận gặp bit 0 sau 5 bit 1 liên tiếp → <b>bỏ</b> bit 0 đó. Mục đích: tránh trùng với cờ 01111110.",
      "<b>BSC – thủ tục</b>: mời truyền tin (<b>EOT &lt;địa chỉ&gt; ENQ</b>; không có tin → trả <b>EOT</b>); mời nhận tin (trả <b>ACK</b> nếu sẵn sàng, <b>NAK</b> nếu không); yêu cầu trả lời (<b>ENQ</b>); ngừng tạm thời (<b>EOT</b>); giải phóng liên kết (<b>DLE EOT</b>). <b>Trạng thái phục hồi</b>: lặp lại lệnh/yêu cầu trả lời n lần hoặc kết thúc bằng EOT."
     ]
    },
    {
     "t": "h2",
     "x": "Phần 2.2 – Tầng mạng: chọn đường, X.25PLP, Frame Relay, ATM"
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm – chọn đường"
    },
    {
     "t": "p",
     "x": "Hai chức năng cơ bản của tầng mạng: <b>chọn đường</b> và <b>chuyển tiếp</b> qua nút trung gian. Một kỹ thuật chọn đường phải thực hiện: (i) quyết định chọn đường theo tiêu chuẩn tối ưu; (ii) <b>cập nhật</b> thông tin chọn đường."
    },
    {
     "t": "tbl",
     "h": [
      "<b>Yếu tố phân biệt</b>",
      "<b>Hai loại</b>",
      "<b>Đặc điểm</b>"
     ],
     "r": [
      [
       "<b>(a) Sự phân tán chức năng chọn đường</b>",
       "<b>Tập trung</b> / <b>Phân tán</b>",
       "Tập trung: một trung tâm điều khiển chọn đường rồi gửi bảng chọn đường tới các nút. Phân tán: mỗi nút tự quyết định, các nút phải trao đổi thông tin."
      ],
      [
       "<b>(b) Sự thích nghi với trạng thái mạng</b>",
       "<b>Tĩnh</b> / <b>Thích nghi</b>",
       "Tĩnh: chọn một lần, không đo lường/trao đổi/cập nhật; đơn giản, dùng cho mạng ổn định. Thích nghi: dựa trạng thái đường truyền, độ trễ, lưu thông, tài nguyên khả dụng."
      ],
      [
       "<b>(c) Tiêu chuẩn tối ưu</b>",
       "Độ trễ TB; số nút trung gian; độ an toàn; cước phí",
       "Do người quản lý/thiết kế mạng quyết định, có thể thay đổi theo bối cảnh."
      ]
     ]
    },
    {
     "t": "call",
     "k": "note",
     "x": "<b>GHI NHỚ: </b>Kỹ thuật chọn đường phân tán + thích nghi: đáp ứng <b>nhanh với “tin lành”, chậm với “tin xấu”</b>; có thể gây <b>quẩn gói</b> (không bao giờ đến đích)."
    },
    {
     "t": "h3",
     "x": "Định tuyến trong mạng TCP/IP"
    },
    {
     "t": "ul",
     "i": [
      "5 thành phần: <b>Router/Gateway</b>, <b>bảng định tuyến</b>, <b>giao thức định tuyến</b> (RIP, IGRP, EIGRP, OSPF, IS-IS), <b>đường kết nối</b>, <b>thiết bị đầu cuối</b>.",
      "Bảng định tuyến gồm: địa chỉ đích mạng, <b>netmask</b>, địa chỉ IP <b>next-hop (gateway)</b>, <b>interface</b>, khoảng cách (<b>hop-count/metric</b>)."
     ]
    },
    {
     "t": "p",
     "x": "<b>Định tuyến tĩnh (Fixed)</b> – bảng do quản trị viên cấu hình, không đổi. Tra cứu: (1) AND địa chỉ đích với netmask của từng route; (2) so với Network Destination của route; (3) nếu nhiều route khớp → chọn <b>khớp dài nhất</b> (mask nhiều bit 1 nhất); nếu vẫn hòa → <b>metric thấp nhất</b>; (4) nếu Gateway trùng một interface của máy (hoặc trống) → gửi <b>trực tiếp</b>, ngược lại gửi tới địa chỉ Gateway. Route <b>0.0.0.0/0</b> là route mặc định."
    },
    {
     "t": "p",
     "x": "<b>Định tuyến thích nghi (Adaptive)</b>: cập nhật bảng theo trạng thái thực. Độ trễ liên kết <b>d = dt + dp + dq</b> (dt: truyền gói; dp: truyền dẫn – hằng số mỗi liên kết; dq: xử lý và đợi ở nút gửi). Độ trễ TB tính <b>sau mỗi 10 giây</b>; gửi thông báo cập nhật nếu khác ngưỡng, hoặc sau thời gian <b>T</b>, hoặc ngay khi liên kết đổi trạng thái. Kỹ thuật truyền cập nhật = <b>Intelligent Flooding</b>; mỗi thông báo có vùng <b>“tuổi”</b> để loại thông báo quá hạn."
    },
    {
     "t": "tbl",
     "h": [
      "",
      "<b>Distance-Vector</b>",
      "<b>Link-State</b>"
     ],
     "r": [
      [
       "<b>Thuật toán</b>",
       "<b>Bellman–Ford</b>",
       "<b>Dijkstra</b> (SPF – Shortest Path First)"
      ],
      [
       "<b>Thông tin trao đổi</b>",
       "Toàn bộ bảng định tuyến cho <b>láng giềng</b> (broadcast); không biết chính xác router bên cạnh",
       "<b>LSA</b> gửi tới <b>mọi router</b> trong vùng (flood); mọi router có cơ sở dữ liệu trạng thái giống nhau (bản đồ mạng)"
      ],
      [
       "<b>Giao thức ví dụ</b>",
       "RIP, IGRP",
       "OSPF, IS-IS"
      ],
      [
       "<b>Cây đường đi</b>",
       "Tính theo láng giềng",
       "Router là <b>gốc</b> của cây; chạy SPF trên bản đồ"
      ],
      [
       "<b>4 bước (Link-State)</b>",
       "–",
       "(1) tìm neighbor; (2) gửi/flood LSA; (3) lưu LSA vào database; (4) chạy Dijkstra → routing table"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "5. Công thức, thông số và điều kiện áp dụng – các thuật toán"
    },
    {
     "t": "pre",
     "x": "BELLMAN-FORD (nguồn S):\n 1. D(S)I = dSI ; P(S)I = I nếu dSI != ∞, ngược lại Null\n 2. D(S)I = min{ dSJ + D(J)I }, với mọi J láng giềng ; P(S)I = J đạt min\n 3. Lặp bước 2 đến khi D(S)I không đổi qua 2 lần liên tiếp\n 4. D(S)I là đường ngắn nhất; P(S)I là láng giềng kế tiếp\n \nDIJKSTRA (nguồn S):\n 1. M = {S}; D(S)I = dSI ; P(S)I = {S,I} nếu dSI != ∞\n 2. Chọn N ∉ M có D(S)N nhỏ nhất ; M = M ∪ {N}\n    D(S)J = min{ D(S)J , D(S)N + dNJ } với J ∉ M ; P(S)J = P(S)N + {J}\n 3. Lặp bước 2 đến khi M = V"
    },
    {
     "t": "call",
     "k": "wrong",
     "x": "<b>GIÁO TRÌNH GHI SAI/NHẦM: </b>Ví dụ Bellman–Ford trong giáo trình ghi “D(A)C qua B = 2 + 2 = 2” – <b>kết quả đúng là 4</b> (không ảnh hưởng kết luận min = 1). Chi tiết giáo trình: các bảng H1→H4 hội tụ sau <b>4 lần</b> trao đổi; khi đứt C–E, khoảng cách A→D = 4 (qua C), A→E = 5 (qua D), A→F = 7 (qua E)."
    },
    {
     "t": "h3",
     "x": "X.25PLP, dịch vụ OSI tầng mạng, Frame Relay, ATM"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Nội dung</b>",
      "<b>Chi tiết</b>"
     ],
     "r": [
      [
       "<b>X.25PLP</b>",
       "CCITT + ISO, <b>1984</b>, tầng 3, mạng chuyển mạch gói; đặc tả giao diện DTE–DTE và DTE–DCE. 2 loại liên kết: <b>VC</b> (tạm thời, thiết lập/xóa bằng thủ tục) và <b>PVC</b> (vĩnh viễn, không cần thủ tục). <b>6 thủ tục</b>: Call Setup, Clearing, Data, Interrupt, Reset, Restart."
      ],
      [
       "<b>Trường X.25</b>",
       "<b>LCI</b> số hiệu liên kết logic; <b>P(S)</b>/<b>P(R)</b>; <b>PTI</b>; <b>Q</b> (định tính dữ liệu người dùng/điều khiển); <b>D</b> (0: báo nhận cục bộ DTE–DCE; 1: <b>end-to-end</b> giữa 2 DTE); <b>M</b> (1: còn gói sau; 0: gói cuối). Dữ liệu người dùng: gói <b>Interrupt ≤ 32 byte</b>, gói dữ liệu <b>≤ 128 byte</b>. Cửa sổ ngầm định <b>= 2</b>."
      ],
      [
       "<b>Dịch vụ tầng mạng OSI</b>",
       "Có liên kết: N-CONNECT (req/ind/resp/conf), N-DISCONNECT (req/ind), N-DATA, N-DATA-ACKNOWLEDGE, N-EXPEDITED-DATA, N-RESET. Không liên kết (ISO 8348/DAD1): chỉ <b>N-UNITDATA.request/indication</b>. <b>QoS</b> gồm 5 tham số: Transit Delay, Protection, Cost Determinants, Residual Error Probability, Priority. Giao thức không liên kết: <b>ISO 8473 (IP)</b>."
      ],
      [
       "<b>Frame Relay</b>",
       "Đơn vị <b>khung kích thước thay đổi</b>; dồn kênh + chọn đường ở <b>tầng 2</b>; <b>không sửa lỗi</b> (để tầng cao). Khung giống HDLC; header có <b>DLCI</b> (ý nghĩa cục bộ, dùng chọn đường), <b>CF</b> (tắc nghẽn phía trước), <b>CB</b> (phía sau), <b>DE</b> (đủ điều kiện bị hủy). CRC chỉ phát hiện lỗi → hủy khung."
      ],
      [
       "<b>ATM (Cell Relay)</b>",
       "Tế bào <b>53 byte = 5 byte header + 48 byte dữ liệu</b>; thông lượng hàng trăm Mbps. Tầng ATM ~ tầng 2–3; <b>AAL</b> ~ tầng 4,5,7 OSI. Vật lý: SDH 155 Mbps, SONET &gt;1 Gbps, DS1 1,554 Mbps, DS3 44,736 Mbps. Giao diện: <b>UNI</b> (quan trọng nhất), <b>NNI</b>, <b>ICI</b>, <b>DXI</b>."
      ],
      [
       "<b>Header ATM</b>",
       "<b>GFC 4 bit</b> (chỉ có ở UNI), <b>VPI</b> (8 bit UNI / <b>12 bit NNI</b>), <b>VCI 16 bit</b>, <b>PT 3 bit</b> (bit đầu: 0 = người dùng, 1 = OAM), <b>C 1 bit</b> (ưu tiên hủy tế bào), <b>HEC</b> (CRC cho 5 byte header, đa thức <b>x^8 + x^2 + x + 1</b>)."
      ]
     ]
    },
    {
     "t": "h2",
     "x": "Phần 2.3 – Các tầng giao vận, phiên, trình diễn, ứng dụng"
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Tầng</b>",
      "<b>Nội dung trọng tâm</b>"
     ],
     "r": [
      [
       "<b>Giao vận (4)</b>",
       "Tầng cao nhất của nhóm 4 tầng thấp; che giấu chi tiết phương tiện bên dưới. <b>QoS</b> gồm: thời gian thiết lập liên kết; xác suất không thành công; lưu lượng (byte/s); tỷ suất lỗi; tỷ suất sự cố; thời gian hủy liên kết; bảo vệ thông tin; độ ưu tiên. <b>3 loại mạng</b>: <b>A</b> (chất lượng chấp nhận, không cần phục hồi), <b>B</b> (lỗi chấp nhận nhưng sự cố có báo hiệu không chấp nhận), <b>C</b> (lỗi không chấp nhận). 1984: dịch vụ <b>X.214</b>, giao thức <b>X.224 / ISO 8072, 8073</b>."
      ],
      [
       "<b>5 lớp giao thức (0–4)</b>",
       "<b>0</b> đơn giản (phát hiện/báo lỗi, không phục hồi) – mạng A; <b>1</b> phục hồi cơ bản (X.25; đánh số, báo nhận, dữ liệu khẩn) – mạng B; <b>2</b> dồn kênh + kiểm soát luồng bằng credit, <b>không</b> phát hiện/phục hồi lỗi – mạng A; <b>3</b> phục hồi lỗi + dồn kênh – mạng B; <b>4</b> phát hiện &amp; phục hồi lỗi, đầy đủ nhất, có <b>checksum</b> – mạng C. Kiểm soát luồng chỉ ở lớp <b>2, 3, 4</b>."
      ],
      [
       "<b>TPDU</b>",
       "<b>CR, CC</b> (kết nối), <b>DR, DC</b> (hủy), <b>DT, ED</b> (dữ liệu/khẩn), <b>AK, EA</b> (báo nhận), <b>RJ, ER</b> (lỗi). TPDU = Fixed header + Variable header + Data; <b>LI</b> = độ dài header không kể byte đầu. <b>CDT</b> 4 bit (credit); Source/Destination Reference 16 bit; TPDU-NR 7 bit (modulo 2^7; mở rộng 2^31); <b>TPDU Size 128…8192</b> (lũy thừa 2)."
      ],
      [
       "<b>Dịch vụ giao vận</b>",
       "Có liên kết: T-CONNECT (req/ind/resp/conf), T-DISCONNECT, T-DATA, T-EXPEDITED-DATA (10 hàm). Không liên kết (ISO 8072/DAD1, giao thức ISO 8602): <b>T-UNITDATA</b> req/ind; QoS gồm Transit Delay, Protection, Residual Error Probability, Priority; đơn vị UD gồm nguồn TSAP, đích TSAP, kiểm tra lỗi, dữ liệu."
      ],
      [
       "<b>Phiên (5)</b>",
       "Tầng thấp nhất của nhóm 3 tầng cao. Chức năng: điều phối trao đổi (thiết lập/giải phóng phiên), <b>điểm đồng bộ</b>, quy ước tương tác, <b>cơ chế lấy lượt (Token)</b>. Ba phương thức: simplex/half-duplex/full-duplex. Ánh xạ phiên–giao vận: nhiều–1, 1–1, 1–nhiều. <b>34 loại SPDU</b> (SI, LI, Parameters, User Data). Dịch vụ: Expedited ≤ <b>14 byte</b>, Capability Data Exchange ≤ <b>512 byte</b>; Token (Give, Please, Give Control); đồng bộ (Minor, Major, Resynchronize); Activity (Start, Resume, Interrupt, Discard, End); hủy (Orderly Release, User/Provider Abort)."
      ],
      [
       "<b>Trình diễn (6)</b>",
       "Bảo đảm truyền thông có kết quả dù hai hệ thống biểu diễn dữ liệu khác nhau. <b>3 dạng cú pháp</b>: nguồn, đích, và <b>cú pháp truyền</b>; thương lượng cú pháp truyền + chuyển đổi. Tổ hợp <b>cú pháp trừu tượng + cú pháp truyền = bối cảnh trình diễn</b>. <b>14 loại PPDU</b>; ISO 8823 / X.226; dịch vụ ISO 8822 / X.216. Hai loại bối cảnh: <b>Defined context set</b>, <b>Default context</b>. Từ tầng trình diễn trở lên <b>không</b> còn luôn tuân nguyên lý “nPDU nhét vào (n−1)PDU”."
      ],
      [
       "<b>Ứng dụng (7)</b>",
       "Ranh giới giữa môi trường OSI và <b>tiến trình ứng dụng (AP)</b>; <b>không cung cấp dịch vụ cho tầng trên</b> và <b>không có SAP</b>. Gồm các <b>AE</b> (thực thể ứng dụng). Chuẩn hóa cấu trúc từ 1987: <b>ISO 9545 / CCITT X.207</b>."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "6. Bảng so sánh các khái niệm dễ nhầm"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Cặp dễ nhầm</b>",
      "<b>A</b>",
      "<b>B</b>"
     ],
     "r": [
      [
       "<b>RS-423-A / RS-422-A</b>",
       "Không cân bằng; 300 Kbps @10 m",
       "<b>Cân bằng</b>; 20 Mbps @12 m"
      ],
      [
       "<b>BSC / HDLC</b>",
       "Hướng <b>ký tự</b>, bán song công, IBM",
       "Hướng <b>bit</b>, hỗ trợ song công, ISO; bit stuffing"
      ],
      [
       "<b>REJ / SREJ</b>",
       "Truyền lại <b>từ N(R) trở đi</b>",
       "Truyền lại <b>một</b> khung N(R)"
      ],
      [
       "<b>RR / RNR</b>",
       "Sẵn sàng nhận",
       "Tạm không sẵn sàng nhận"
      ],
      [
       "<b>Frame Relay / ATM</b>",
       "Khung <b>thay đổi</b>, tầng 2, không sửa lỗi",
       "Tế bào <b>cố định 53 byte</b>"
      ],
      [
       "<b>Bit D=0 / D=1 (X.25)</b>",
       "Báo nhận cục bộ DTE–DCE",
       "Báo nhận end-to-end DTE–DTE"
      ],
      [
       "<b>Lớp giao vận 2 / 3</b>",
       "Dồn kênh, không phục hồi lỗi",
       "Phục hồi lỗi + dồn kênh"
      ],
      [
       "<b>Loại mạng A / B / C</b>",
       "Lỗi chấp nhận, không mất gói",
       "B: lỗi OK, sự cố không OK; C: lỗi không chấp nhận"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "7. Những con số, thuật ngữ cần ghi nhớ"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Con số</b>",
      "<b>Ý nghĩa</b>"
     ],
     "r": [
      [
       "<b>01111110</b>",
       "Cờ HDLC"
      ],
      [
       "<b>x^16+x^12+x^5+1</b>",
       "CRC-CCITT (FCS HDLC)"
      ],
      [
       "<b>x^8+x^2+x+1</b>",
       "HEC của ATM"
      ],
      [
       "<b>25 / 37(+9) / 15 chân</b>",
       "RS-232-C / RS-449 / X.21"
      ],
      [
       "<b>20 Kbps; 15 m</b>",
       "RS-232-C"
      ],
      [
       "<b>53 = 5 + 48</b>",
       "Tế bào ATM"
      ],
      [
       "<b>VPI 8/12; VCI 16; PT 3; GFC 4; C 1</b>",
       "Trường header ATM"
      ],
      [
       "<b>6 thủ tục; 128 / 32 byte; cửa sổ 2</b>",
       "X.25PLP"
      ],
      [
       "<b>5 lớp (0–4); 3 loại mạng (A,B,C)</b>",
       "Giao vận"
      ],
      [
       "<b>34 SPDU; 14 / 512 byte</b>",
       "Tầng phiên"
      ],
      [
       "<b>14 PPDU</b>",
       "Tầng trình diễn"
      ],
      [
       "<b>10 giây</b>",
       "Chu kỳ đo độ trễ trung bình liên kết"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "8. Các bẫy trắc nghiệm thường gặp"
    },
    {
     "t": "ul",
     "i": [
      "Chỉ cần đổi <b>“lớn nhất / nhỏ nhất”</b>: định tuyến chọn route <b>khớp dài nhất</b> (không phải ngắn nhất, không phải đầu tiên).",
      "Link-State dùng <b>Dijkstra</b>; Distance-Vector dùng <b>Bellman–Ford</b> – hay bị đảo. RIP, IGRP thuộc Distance-Vector; OSPF, IS-IS thuộc Link-State.",
      "Cờ HDLC <b>01111110</b> (sáu bit 1 ở giữa) – nhầm với 01111111 / 11111111. Chèn bit <b>0</b> sau <b>5</b> bit 1 (không phải 6, không phải bit 1).",
      "<b>ETX</b> kết thúc vùng dữ liệu, <b>EOT</b> kết thúc truyền tin, <b>ETB</b> kết thúc đoạn tin; <b>ENQ</b> yêu cầu trả lời; <b>DLE</b> đổi ý nghĩa ký tự điều khiển.",
      "ATM <b>53 byte</b> (không 48/64); VPI UNI <b>8</b>, NNI <b>12</b>; GFC chỉ ở <b>UNI</b>.",
      "Tầng ứng dụng <b>không có SAP</b>, không phục vụ tầng trên; tầng <b>phiên</b> có token."
     ]
    },
    {
     "t": "h3",
     "x": "9. Những nội dung dễ bị bỏ sót"
    },
    {
     "t": "ul",
     "i": [
      "Bảng chọn đường tĩnh có cột Gateway/Interface/Hop-count; ví dụ 3 địa chỉ đích tại G1 (198.192.150.24 → entry 2; 168.15.44.39 → entry 5; 193.24.56.149 → mặc định).",
      "Các giao diện ATM (UNI/NNI/ICI/DXI); 3 dạng cú pháp trình diễn; AE/AP; hai loại bối cảnh trình diễn.",
      "Ví dụ HDLC chế độ SABM (trao đổi I, RR) và ví dụ BSC dạng thông thường/hội thoại.",
      "“Tuổi” của thông báo cập nhật và Intelligent Flooding (gửi cả trên liên kết vào để tự động báo nhận)."
     ]
    },
    {
     "t": "h3",
     "x": "10. Checklist kiến thức trước khi thi"
    },
    {
     "t": "ul",
     "i": [
      "☐ Giải mã trường điều khiển HDLC (I/S/U, N(S), N(R), SS, MM).",
      "☐ Thực hiện bit stuffing/destuffing.",
      "☐ Tra bảng định tuyến tĩnh bằng AND netmask + khớp dài nhất.",
      "☐ Chạy Bellman–Ford và Dijkstra trên đồ thị cho trước.",
      "☐ Thuộc 6 thủ tục X.25, bit Q/D/M, 128/32 byte; header ATM; 5 lớp giao vận và 3 loại mạng.",
      "☐ Nêu chức năng và ví dụ của 4 tầng cao."
     ]
    }
   ],
   "short": "Chương 2",
   "name": "Kiến trúc phân tầng OSI"
  },
  {
   "id": "c3",
   "title": "CHƯƠNG 3 – MẠNG CỤC BỘ (LAN)",
   "blocks": [
    {
     "t": "h3",
     "x": "1. Tổng quan và mục tiêu cần nắm"
    },
    {
     "t": "ul",
     "i": [
      "Nắm <b>đặc điểm LAN</b>; 3 topo thường dùng (<b>Star, Bus, Ring</b>) + hỗn hợp; ưu/nhược điểm từng loại.",
      "Phân biệt <b>baseband / broadband</b>; 3 loại đường truyền vật lý của LAN.",
      "<b>3 phương pháp truy cập</b>: CSMA/CD, Token Bus, Token Ring; 3 thuật toán persistent; so sánh CSMA/CD với thẻ bài.",
      "Thuộc <b>họ chuẩn IEEE 802.x</b> (802.1, .2, .3, .4, .5, .6, .9, .10, .11, .12) và ISO 8802.x."
     ]
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Chủ đề</b>",
      "<b>Nội dung trọng tâm</b>"
     ],
     "r": [
      [
       "<b>Đặc điểm LAN</b>",
       "Quy mô nhỏ (<b>bán kính dưới vài km</b>, không cần router phức tạp); thường <b>thuộc sở hữu một tổ chức</b>; <b>tốc độ cao, ít lỗi</b> (10, 100 Mb/s, Gigabit Ethernet 1 Gb/s; xác suất lỗi tới <b>10^-11</b>); quản lý tập trung, thống nhất. Khác mạng công cộng ở <b>3 tầng thấp phụ thuộc mạng</b> (vật lý, liên kết dữ liệu, mạng); các tầng cao (ứng dụng, trình diễn, phiên) thường giống nhau."
      ],
      [
       "<b>Topo Star</b>",
       "Thiết bị trung tâm (switch/router/hub) tạo liên kết điểm–điểm. <b>Ưu</b>: dễ thiết lập, dễ cấu hình lại, dễ kiểm soát/khắc phục sự cố, tận dụng tối đa tốc độ. <b>Nhược</b>: cáp trạm–trung tâm <b>≤ ~100 m</b>."
      ],
      [
       "<b>Topo Bus</b>",
       "Trạm dùng chung một trục (bus), hai đầu có <b>terminator</b>; trạm nối qua <b>T-connector</b> hoặc <b>transceiver</b>; quảng bá (điểm–đa điểm). <b>Ưu</b>: dễ thiết kế, chi phí thấp, dễ mở rộng. <b>Nhược</b>: ổn định kém – <b>hỏng một chỗ trên cáp, cả mạng ngừng</b>."
      ],
      [
       "<b>Topo Ring</b>",
       "Vòng tròn không điểm đầu/cuối, thông tin theo <b>một chiều</b>; tối đa <b>256 nút</b>; server khởi động và điều khiển mạng. <b>Ưu</b>: giảm chồng chéo thông tin; qua mỗi nút tín hiệu được khuếch đại → nút xa nhau được. <b>Nhược</b>: một nút sự cố → vòng bị ảnh hưởng."
      ],
      [
       "<b>Hỗn hợp</b>",
       "Kết hợp các kiểu: ví dụ cây = phân tầng của sao; các HUB nối kiểu bus, từ HUB nối máy kiểu sao."
      ],
      [
       "<b>Đường truyền vật lý</b>",
       "3 loại: <b>cáp đôi xoắn, cáp đồng trục, cáp quang</b>; ngoài ra WLAN (radio, viba). <b>Baseband</b>: toàn bộ giải thông cho <b>một</b> kênh; <b>Broadband</b>: <b>nhiều</b> kênh chia sẻ giải thông bằng <b>FDM</b>, dùng cặp <b>RF Modem</b>, <b>một chiều</b>. Hầu hết LAN dùng baseband (tín hiệu tương tự hoặc số, không điều chế); cáp xoắn đôi chỉ hợp mạng nhỏ, hiệu năng thấp, chi phí thấp. Broadband dùng trong truyền hình an-ten cộng đồng."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "3. Định nghĩa và bản chất của khái niệm"
    },
    {
     "t": "ul",
     "i": [
      "<b>CSMA</b> (Carrier Sense Multiple Access) = <b>LBT</b> (Listen Before Talk – nghe trước khi nói). <b>CSMA/CD</b> (Collision Detection) = <b>LWT</b> (Listen While Talk – vừa nghe vừa nói).",
      "<b>Token (thẻ bài)</b>: cấp phát quyền truy cập đường truyền. <b>Vòng logic</b> (Token Bus): các trạm trên Bus xếp theo thứ tự, trạm cuối nối tiếp trạm đầu."
     ]
    },
    {
     "t": "h3",
     "x": "4. Nguyên lý hoạt động và quy trình thực hiện"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Thuật toán CSMA</b>",
      "<b>Khi đường truyền bận</b>",
      "<b>Nhận xét</b>"
     ],
     "r": [
      [
       "<b>Non-persistent</b>",
       "Rút lui chờ <b>thời gian ngẫu nhiên</b> rồi nghe lại",
       "Tránh xung đột tốt nhưng có <b>thời gian “chết”</b>"
      ],
      [
       "<b>1-persistent</b>",
       "Tiếp tục nghe; khi rỗi <b>truyền với xác suất 1</b>",
       "Giảm thời gian chết nhưng <b>dễ xung đột</b>; <b>được ưa dùng nhất</b> trong CSMA/CD"
      ],
      [
       "<b>p-persistent</b>",
       "Tiếp tục nghe; khi rỗi truyền với xác suất <b>p (0&lt;p&lt;1)</b>",
       "Chọn p hợp lý để tối thiểu cả xung đột lẫn thời gian chết"
      ]
     ]
    },
    {
     "t": "p",
     "x": "<b>CSMA/CD</b> bổ sung 2 quy tắc: (1) đang truyền vẫn nghe; nếu phát hiện xung đột thì <b>ngừng truyền ngay</b> nhưng <b>vẫn phát tín hiệu sóng mang thêm một thời gian</b> để mọi trạm nhận biết; (2) sau đó <b>chờ thời gian ngẫu nhiên</b> rồi thử lại theo quy tắc CSMA. Thời gian chiếm dụng vô ích đường truyền giảm xuống bằng <b>thời gian phát hiện một xung đột</b>."
    },
    {
     "t": "p",
     "x": "<b>Token Bus – duy trì vòng logic</b> gồm 4 chức năng: <b>bổ sung trạm</b>, <b>loại bỏ trạm</b>, <b>quản lý lỗi</b> (trùng địa chỉ: 2 trạm đều nghĩ đến lượt mình; đứt vòng: không trạm nào nghĩ đến lượt mình), <b>khởi tạo vòng</b>. Trạm đang giữ thẻ mà nhận được gói tin → nút khác đã có thẻ → chuyển sang nghe bị động. Gửi thẻ cho nút kế sau; <b>2 lần không được</b> → coi nút kế sau hỏng, gửi gói <b>“Ai đứng sau”</b>."
    },
    {
     "t": "p",
     "x": "<b>Token Ring</b>: các <b>bộ chuyển tiếp (repeater)</b> nối thành vòng, mỗi repeater làm điểm ghép nối cho một trạm, thực hiện <b>3 chức năng: chèn, nhận, hủy bỏ dữ liệu</b>. Thẻ bài có 1 bit trạng thái <b>rỗi/bận</b>. Trạm muốn truyền: đợi thẻ rỗi → đổi sang bận + ghép dữ liệu; trạm đích <b>sao lại</b> dữ liệu; trạm gửi <b>xóa</b> dữ liệu và chuyển thẻ về rỗi. <b>Mất thẻ</b>: trạm điều khiển phát hiện bằng <b>time-out</b>, phục hồi bằng phát <b>thẻ rỗi mới</b>. <b>Thẻ bận không ngừng</b>: trạm điều khiển đặt <b>monitor bit = 1</b>; gặp lại thẻ bận có bit đó → đổi thành rỗi."
    },
    {
     "t": "h3",
     "x": "6. Bảng so sánh các khái niệm dễ nhầm"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Tiêu chí</b>",
      "<b>CSMA/CD</b>",
      "<b>Thẻ bài (Token Bus/Ring)</b>"
     ],
     "r": [
      [
       "<b>Tải nặng</b>",
       "Kém hơn",
       "<b>Hiệu quả</b>"
      ],
      [
       "<b>Tải nhẹ</b>",
       "<b>Hiệu quả hơn</b>",
       "Kém hơn"
      ],
      [
       "<b>Quản lý</b>",
       "Đơn giản",
       "<b>Phức tạp hơn</b>"
      ],
      [
       "<b>Độ dài gói tối thiểu</b>",
       "Có quy định",
       "<b>Không</b> quy định"
      ],
      [
       "<b>Nghe khi nói</b>",
       "Có (LWT)",
       "Không cần"
      ],
      [
       "<b>Điều hòa lưu thông</b>",
       "Khó",
       "Dễ"
      ]
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Chuẩn</b>",
      "<b>Nội dung</b>"
     ],
     "r": [
      [
       "<b>IEEE 802.1</b>",
       "Kiến trúc mạng, <b>kết nối liên mạng, quản trị</b> mạng cục bộ"
      ],
      [
       "<b>IEEE 802.2</b>",
       "Tầng <b>dịch vụ giao thức</b> (LLC) của LAN"
      ],
      [
       "<b>IEEE 802.3</b>",
       "Dựa trên <b>Ethernet</b> (Digital–Intel–Xerox, 1980); CSMA/CD. Biến thể: 10BASE2 (đồng trục mỏng 50 Ω, 200 m [giáo trình], bus); 10BASE5 (đồng trục dày 50 Ω, 10 mm, 500 m, bus); 10BASE-F (cáp quang, 2000 m); 10BASE-T (UTP, hình sao)"
      ],
      [
       "<b>IEEE 802.4</b>",
       "Bus dùng <b>thẻ bài</b> (Token Bus)"
      ],
      [
       "<b>IEEE 802.5</b>",
       "Ring dùng <b>thẻ bài</b> (Token Ring)"
      ],
      [
       "<b>IEEE 802.6</b>",
       "Mạng tốc độ cao nối nhiều LAN trong đô thị (<b>MAN</b>)"
      ],
      [
       "<b>IEEE 802.9</b>",
       "Tích hợp <b>dữ liệu + tiếng nói</b>: <b>1 kênh dị bộ 10 Mb/s + 96 kênh 64 Kb/s</b>"
      ],
      [
       "<b>IEEE 802.10</b>",
       "<b>An toàn thông tin</b> trong LAN liên tác"
      ],
      [
       "<b>IEEE 802.11</b>",
       "LAN <b>không dây</b> (Wireless LAN)"
      ],
      [
       "<b>IEEE 802.12</b>",
       "<b>100VG-AnyLAN</b> (AT&amp;T, IBM, HP); hình sao; truy nhập có điều khiển tranh chấp – trạm truyền khi <b>hub cho phép</b>"
      ]
     ]
    },
    {
     "t": "call",
     "k": "wrong",
     "x": "<b>GIÁO TRÌNH GHI SAI/NHẦM: </b>Giáo trình liệt kê <b>10BASE5 hai lần</b>: lần đầu ghi “cáp UTP, 500 m, hình sao” (mô tả này thực chất là <b>10BASE-T</b>: UTP, hình sao, ~100 m); lần sau ghi đồng trục dày, 500 m, bus. Khi làm trắc nghiệm hãy bám: <b>10BASE5 = đồng trục dày, bus, 500 m</b>; <b>10BASE2 = đồng trục mỏng, bus</b>; <b>10BASE-F = quang, 2000 m</b>."
    },
    {
     "t": "h3",
     "x": "7. Những con số, thuật ngữ cần ghi nhớ"
    },
    {
     "t": "ul",
     "i": [
      "Bán kính <b>&lt; vài km</b>; lỗi <b>10^-11</b>; Ring <b>256</b> nút; Star cáp <b>≈100 m</b>; <b>802.9: 10 Mb/s + 96×64 Kb/s</b>; 10BASE-F <b>2000 m</b>; Ethernet 1980; 3 topo – 3 đường truyền – 3 phương pháp truy cập."
     ]
    },
    {
     "t": "h3",
     "x": "8. Các bẫy trắc nghiệm thường gặp"
    },
    {
     "t": "ul",
     "i": [
      "Token Ring <b>không</b> tự phát hiện bằng xung đột; mất thẻ → <b>time-out</b>, thẻ bận mãi → <b>monitor bit</b>.",
      "CSMA/CD dùng <b>1-persistent</b> là phổ biến (không phải p-persistent).",
      "Thẻ bài <b>tốt khi tải nặng</b>; CSMA/CD <b>tốt khi tải nhẹ</b> – hay bị đảo.",
      "802.3 = Ethernet/CSMA/CD; <b>802.4 = Token Bus; 802.5 = Token Ring</b> – đừng đảo. 802.6 = MAN; 802.11 = WLAN; 802.12 = 100VG-AnyLAN."
     ]
    },
    {
     "t": "h3",
     "x": "9. Những nội dung dễ bị bỏ sót"
    },
    {
     "t": "ul",
     "i": [
      "Hỗn hợp topo; Broadband một chiều + RF Modem; vai trò “Ai đứng sau”; 4 chức năng duy trì vòng logic; chuẩn chính thức vs chuẩn thực tiễn; ISO 8802.x tiếp nhận họ 802 cuối thập niên 80."
     ]
    },
    {
     "t": "h3",
     "x": "10. Checklist kiến thức trước khi thi"
    },
    {
     "t": "ul",
     "i": [
      "☐ Nêu ưu/nhược điểm Star–Bus–Ring.",
      "☐ Phân biệt baseband–broadband (FDM, RF modem).",
      "☐ Mô tả 3 thuật toán persistent và quy tắc CSMA/CD.",
      "☐ Mô tả Token Bus (4 chức năng, “Ai đứng sau”) và Token Ring (time-out, monitor bit).",
      "☐ Thuộc bảng 802.x."
     ]
    }
   ],
   "short": "Chương 3",
   "name": "Mạng cục bộ (LAN)"
  },
  {
   "id": "c4",
   "title": "CHƯƠNG 4 – NHỮNG VẤN ĐỀ CƠ BẢN TRÊN MẠNG",
   "blocks": [
    {
     "t": "h2",
     "x": "Phần 4.1 – Kiểm soát lỗi"
    },
    {
     "t": "h3",
     "x": "1. Tổng quan và mục tiêu cần nắm"
    },
    {
     "t": "ul",
     "i": [
      "<b>Mã dò lỗi</b> (chỉ phát hiện, phải truyền lại) vs <b>mã sửa lỗi</b> (định vị và sửa, không cần truyền lại).",
      "Thành thạo <b>VRC/LRC, CRC, Hamming</b> (có bài tập tính toán).",
      "<b>Kiểm soát luồng</b>: giới hạn tải chung, phân tán chức năng, cửa sổ (cố định/trượt), ARQ, Go-back-N, Selective Repeat; X.25, ARPANET; <b>tắc nghẽn</b>.",
      "<b>An toàn thông tin</b>: 2 loại vi phạm, 5 kiểu tấn công, 5 mức kiểm soát, 5 lớp rào chắn, mật mã (đổi chỗ, thế, RSA); <b>Quản trị mạng</b>: Manager/Agent, MIB/SMI, ISO (5 chức năng, CMIP), IEEE 802.1B, OSF DME."
     ]
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Phương pháp</b>",
      "<b>Nội dung</b>"
     ],
     "r": [
      [
       "<b>VRC</b>",
       "Thêm 1 <b>bit parity</b> cho mỗi ký tự: bằng 0 nếu số bit 1 <b>chẵn</b>, bằng 1 nếu <b>lẻ</b> (quy ước giáo trình). Mạch: các cổng <b>XOR</b> (cộng modulo-2). <b>Không định vị lỗi; không phát hiện lỗi không phải bit đơn</b>."
      ],
      [
       "<b>LRC</b>",
       "Parity cho <b>từng khối ký tự</b> (theo cột). <b>VRC + LRC</b> → kiểm soát lỗi <b>hai chiều</b>, hiệu quả hơn dùng riêng."
      ],
      [
       "<b>CRC</b>",
       "Còn gọi <b>mã đa thức</b>: xâu bit = hệ số đa thức (110001 → x^5+x^4+1). Chọn <b>G(x)</b> với hệ số cao nhất và thấp nhất <b>đều bằng 1</b>. Checksum sao cho xâu ghép <b>chia hết (modulo 2)</b> cho G(x)."
      ],
      [
       "<b>Hamming</b>",
       "<b>Sửa sai 1 bit</b>. R bit kiểm tra, K bit tin, <b>N = K + R</b>; R bit kiểm tra ở vị trí <b>1, 2, 4, 8,… (2^0…2^(R−1))</b>; N ≤ 2^R − 1; <b>K ≤ 2^R − 1 − R</b>. Bit kiểm tra = <b>XOR (cộng modulo 2) giá trị nhị phân vị trí các bit “1”</b>. Bên nhận làm tương tự: kết quả = <b>vị trí bit lỗi</b> (0 nếu không lỗi)."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "5. Công thức, thông số và điều kiện áp dụng"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Dạng</b>",
      "<b>Công thức / quy trình</b>"
     ],
     "r": [
      [
       "<b>CRC – gửi</b>",
       "G(x) bậc r → thêm <b>r bit 0</b> → x^r·M(x) → chia modulo 2 cho G(x) lấy <b>số dư</b> → T(x) = x^r·M(x) <b>trừ (XOR)</b> số dư = M ghép r bit dư. Tổng độ dài = m + r."
      ],
      [
       "<b>CRC – nhận</b>",
       "Chia xâu nhận cho G(x): <b>dư ≠ 0 → chắc chắn có lỗi</b>; <b>dư = 0 → chưa thể khẳng định là không có lỗi</b>."
      ],
      [
       "<b>Hamming – số bit kiểm tra</b>",
       "Tìm <b>R nhỏ nhất</b> sao cho <b>K ≤ 2^R − 1 − R</b> (tương đương 2^R ≥ K + R + 1). K=11 → R=4 (N=15); K=21 → R=5 (N=26); K=7 → R=4 (N=11)."
      ]
     ]
    },
    {
     "t": "call",
     "k": "wrong",
     "x": "<b>GIÁO TRÌNH GHI SAI/NHẦM: </b>Giáo trình viết các bit kiểm tra Hamming ở vị trí “1, 2, 4, 8, …, 2^R − 1”; <b>đúng là 2^(R−1)</b> (R bit kiểm tra → các lũy thừa của 2 từ 2^0 đến 2^(R−1)). Giáo trình cũng ghi Header checksum của IP/TCP là “CRC” – xem Chương 5."
    },
    {
     "t": "h2",
     "x": "Phần 4.2 – Kiểm soát luồng dữ liệu và tắc nghẽn"
    },
    {
     "t": "h3",
     "x": "4. Nguyên lý hoạt động và quy trình thực hiện"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Phương pháp</b>",
      "<b>Nội dung</b>"
     ],
     "r": [
      [
       "<b>Giới hạn tải chung</b>",
       "Giữ tổng số PDU trong mạng <b>&lt; ngưỡng N</b>; tạo <b>N “giấy thông hành”</b> (thẻ bài); PDU vào mạng phải có giấy, ra/đến đích thì trả lại. Khó: xác định N hợp lý; xử lý mất/trùng giấy thông hành."
      ],
      [
       "<b>Phân tán chức năng cho trạm</b>",
       "Mỗi trạm tự kiểm soát theo tài nguyên cục bộ; <b>cấp phát trước</b> tài nguyên theo liên kết logic (ví dụ N-CONNECT.request đăng ký); <b>“đắt”</b> vì cấp phát trội."
      ],
      [
       "<b>Cửa sổ (Window)</b>",
       "Thông số: <b>w</b> (kích thước), <b>P(S)</b> (gói cuối vừa gửi), <b>P(R)</b> (gói mới nhận/ACK sau cùng). <b>X = w − P(S)</b> (còn gửi được), <b>Y = P(S) − P(R)</b> (đang chờ phúc đáp). Ví dụ giáo trình: w=8, P(S)=6, P(R)=2 → X=2, Y=4."
      ]
     ]
    },
    {
     "t": "ul",
     "i": [
      "<b>ARQ</b> (Automatic Repeat Request): bên thu tính lỗi → <b>ACK</b> nếu đúng, <b>NAK</b> (hoặc không gửi ACK sau time-out) nếu sai → bên phát gửi lại. <b>Stop-and-wait = cửa sổ kích thước 1</b>.",
      "<b>Cửa sổ cố định</b>: không dịch cho tới khi nhận ACK của gói cuối cùng trong cửa sổ. <b>Cửa sổ trượt</b>: kích thước không đổi, mỗi ACK làm cạnh dưới dịch lên 1 đơn vị. Bên thu có thể <b>cố ý trễ ACK</b> để hãm bên phát.",
      "<b>Piggyback</b>: hoãn phúc đáp để “móc” vào gói dữ liệu tiếp theo (đi “xe không mất tiền”). Số thứ tự gói: 0 … <b>2^n − 1</b> (trường n bit). Bên phát cần <b>bộ đệm ≥ kích thước cửa sổ</b>. <b>Cửa sổ thu</b> nhận gói <b>đúng thứ tự</b>, gói vượt cửa sổ thì hủy.",
      "<b>Pipelining</b> (không chờ ACK): ví dụ vệ tinh <b>50 Kbps, trễ lan truyền 500 ms, gói 1000 bit</b>: gửi 1 gói mất <b>20 ms</b>, ACK về sau <b>520 ms</b> → stop-and-wait chỉ dùng <b>~4%</b> băng thông (chờ 96%); chọn <b>w = 26</b> (26 × 20 ms = 520 ms)."
     ]
    },
    {
     "t": "tbl",
     "h": [
      "",
      "<b>Go-back-N (gởi lại từ gói hỏng)</b>",
      "<b>Selective Repeat (gởi lại có chọn lọc)</b>"
     ],
     "r": [
      [
       "<b>Bên thu</b>",
       "<b>Hủy</b> các gói sau gói hỏng",
       "<b>Lưu đệm</b> các gói đúng đến sau"
      ],
      [
       "<b>Bên phát</b>",
       "Gửi lại <b>tất cả</b> gói chưa ACK từ gói hỏng",
       "Chỉ gửi lại <b>gói hỏng</b>"
      ],
      [
       "<b>Cửa sổ thu</b>",
       "= 1",
       "<b>&gt; 1</b>"
      ],
      [
       "<b>Nhược điểm</b>",
       "Lãng phí đường truyền",
       "Cần <b>bộ đệm lớn</b> ở tầng LKDL"
      ]
     ]
    },
    {
     "t": "ul",
     "i": [
      "<b>OSI</b>: kiểm soát luồng chủ yếu ở <b>tầng 3 và 4</b>. Giao vận: TPDU-DT đánh số + <b>CDT</b> (credit) nêu trong CR/CC; chỉ lớp <b>2, 3, 4</b>. <b>X.25PLP</b>: cửa sổ trên mỗi VC, <b>mặc định 2</b>, cả hai chiều; bit D xác định P(R) liên quan DCE (D=0) hay DTE xa (D=1). <b>ARPANET</b>: cửa sổ <b>end-to-end</b> giữa nút nguồn–đích cho mỗi cặp Host; có cơ chế phụ đảm bảo bộ nhớ lắp ráp thông báo nhiều gói."
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Khái niệm</b>",
      "<b>Nội dung</b>"
     ],
     "r": [
      [
       "<b>Điều khiển dòng dữ liệu</b>",
       "Xử lý giao thông <b>điểm–điểm</b> (trạm phát – trạm thu)."
      ],
      [
       "<b>Điều khiển tránh tắc nghẽn</b>",
       "Tổng quát hơn: hoạt động hợp lý của máy tính ở các nút, lưu trữ trong nút, mọi yếu tố giảm khả năng vận chuyển của <b>toàn mạng</b>; nhiệm vụ thường dành cho <b>tầng mạng</b>."
      ],
      [
       "<b>Biện pháp chống tắc nghẽn</b>",
       "Dành sẵn bộ đệm (ARPANET, kém hiệu quả); gắn <b>thời gian sống</b> cho gói; loại bỏ gói đi qua liên kết quá tải (tầng giao vận truyền lại); <b>đóng bớt VC</b> (X.25); dư thừa khả năng mạng; hạn chế gói vào mạng bằng cửa sổ; chặn đường vào khi quá tải."
      ]
     ]
    },
    {
     "t": "h2",
     "x": "Phần 4.3 – An toàn thông tin trên mạng"
    },
    {
     "t": "h3",
     "x": "3. Định nghĩa và bản chất của khái niệm"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Khái niệm</b>",
      "<b>Nội dung</b>"
     ],
     "r": [
      [
       "<b>Vi phạm thụ động</b>",
       "Lấy nội dung thông tin (hoặc dò người gửi/nhận qua header, số lượng, độ dài, tần số trao đổi); <b>không làm sai/hủy</b> nội dung; <b>khó phát hiện, dễ ngăn chặn</b>."
      ],
      [
       "<b>Vi phạm chủ động</b>",
       "<b>Biến đổi</b> nội dung, chèn thông tin giả, hoặc <b>vô hiệu hóa chức năng</b> phục vụ; <b>dễ phát hiện, khó ngăn chặn</b>."
      ],
      [
       "<b>5 kiểu tấn công thường gặp</b>",
       "Thủ thuật quan hệ (mạo nhận để lấy mật khẩu); <b>bẻ mật khẩu</b>; <b>virus</b> và chương trình tấn công từ bên trong; <b>IP spoofing</b>; <b>DoS</b> (phong tỏa dịch vụ)."
      ],
      [
       "<b>5 mức kiểm soát an toàn</b>",
       "Mạng → Server → Cơ sở dữ liệu → Trường thông tin → <b>Mật mã</b>."
      ],
      [
       "<b>5 lớp rào chắn (trong → ngoài)</b>",
       "<b>Quyền truy nhập</b> → <b>Đăng ký tên/mật khẩu</b> → <b>Mã hóa</b> → <b>Bảo vệ vật lý</b> → <b>Tường lửa (Firewall)</b>."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "Mật mã"
    },
    {
     "t": "ul",
     "i": [
      "Hệ mật mã: văn bản gốc <b>M</b>, văn bản mã <b>C</b>, tập khóa <b>K</b>, ánh xạ mã hóa <b>E: M×K→C</b>, giải mã <b>D: C×K→M</b>; <b>C = E(M), M = D(C)</b>. <b>Mã cổ điển</b>: cùng một khóa (giữ bí mật tuyệt đối). <b>Mã công khai</b>: hai khóa khác nhau, không suy ra khóa này từ khóa kia.",
      "<b>Đổi chỗ</b>: đảo ngược (INFOR → ROFNI, không an toàn); <b>mã hóa hình học</b> (xếp ma trận rồi lấy theo cột, ví dụ thứ tự cột 3 2 1 5 4); <b>đổi chỗ cột</b> (hoán vị cột rồi lấy theo hàng, ví dụ thứ tự 2 3 1 5 4). <b>Thế</b>: thay mỗi ký tự bằng ký tự khác (B→K: BCDE → KLMN)."
     ]
    },
    {
     "t": "pre",
     "x": "RSA (Rivest–Shamir–Adleman, 1978):\n 1. Chọn 2 số nguyên tố lớn p, q ;  n = p·q\n 2. φ(n) = (p-1)(q-1)\n 3. Chọn E: 3 < E < φ(n)-1, UCLN(E, φ(n)) = 1        → khóa công khai (E, n)\n 4. Tìm D: E·D mod φ(n) = 1                          → khóa bí mật D\n Mã hóa: C = M^E mod n        Giải mã: M = C^D mod n\n Ví dụ giáo trình: p=7, q=17 → n=119, φ=96, E=5, D=77; M=19 → C=66 ; 66^77 mod 119 = 19"
    },
    {
     "t": "p",
     "x": "Độ an toàn: với máy 10^12 phép tính/giây, phân tích số <b>100 chữ số ≈ 1 tuần</b>, <b>150 chữ số ≈ 1 năm</b>, <b>200 chữ số ≈ hàng nghìn năm</b> → chọn n <b>≈ 150 chữ số</b>. Trạng thái: p, q, φ(n), D <b>bí mật</b>; n, E <b>công khai</b>; M <b>bí mật</b>; C <b>công khai</b>."
    },
    {
     "t": "h2",
     "x": "Phần 4.4 – Quản trị mạng"
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề – Quản trị mạng"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Nội dung</b>",
      "<b>Chi tiết</b>"
     ],
     "r": [
      [
       "<b>Mô hình Manager/Agent</b>",
       "<b>Hệ quản trị (manager)</b> – giao diện với người quản trị; <b>hệ bị quản trị (managed system)</b> = tiến trình <b>Agent</b> + các đối tượng quản trị; <b>CSDL thông tin quản trị MIB</b> (tổ chức cây <b>SMI</b>, từ gốc root) và <b>giao thức quản trị mạng</b>."
      ],
      [
       "<b>Kiến trúc ISO</b>",
       "Giao thức <b>CMIP</b>; SMAP ↔ MIB ↔ 7 tầng; giao diện SMI (quản trị hệ thống) và LMI (quản trị tầng); <b>LME</b> (thực thể quản trị tầng). <b>5 chức năng</b>: <b>Fault</b> (sự cố), <b>Accounting</b> (kế toán), <b>Configuration</b> (cấu hình), <b>Performance</b> (hiệu năng), <b>Security</b> (an toàn)."
      ],
      [
       "<b>Kiến trúc IEEE</b>",
       "IEEE <b>802.1B</b>; dùng CMIP/CMIS của ISO; 3 thành phần: <b>LMMS, LMMPE, CPE</b>; CPE bổ sung phân phối dữ liệu tuần tự, tin cậy trên tầng con LLC Type 1 (802.2)."
      ],
      [
       "<b>OSF DCE/DME</b>",
       "<b>DCE</b> (Distributed Computing Environment) của Open Software Foundation; trong đó <b>DME</b> (Distributed Management Environment): MUI/MP, DS, MS, OS, DT; từ 1990."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "8. Các bẫy trắc nghiệm thường gặp"
    },
    {
     "t": "ul",
     "i": [
      "<b>CRC</b>: dư <b>khác 0 → chắc chắn lỗi</b>; dư <b>bằng 0 → chưa chắc không lỗi</b> (hay bị chọn nhầm “chắc chắn không lỗi”).",
      "Hamming: bit kiểm tra ở vị trí <b>lũy thừa của 2</b>, đếm vị trí <b>từ phải sang trái</b>; kết quả XOR = <b>vị trí</b> lỗi (không phải số bit lỗi).",
      "<b>Go-back-N</b> gửi lại <b>mọi</b> gói từ gói hỏng; <b>Selective Repeat</b> chỉ gói hỏng. Stop-and-wait = cửa sổ <b>1</b>.",
      "Passive: <b>khó phát hiện, dễ ngăn</b>; Active: <b>dễ phát hiện, khó ngăn</b>.",
      "RSA: <b>E công khai, D bí mật</b>; φ(n) = (p−1)(q−1), <b>không phải</b> p·q."
     ]
    },
    {
     "t": "h3",
     "x": "9. Những nội dung dễ bị bỏ sót"
    },
    {
     "t": "ul",
     "i": [
      "Đổi chỗ cột/mã hóa hình học (ma trận 3×5), mã thế; số liệu độ an toàn RSA (100/150/200 chữ số); LMMS/LMMPE/CPE; OSF DME; ARPANET end-to-end; piggyback; “giấy thông hành”."
     ]
    },
    {
     "t": "h3",
     "x": "10. Checklist kiến thức trước khi thi"
    },
    {
     "t": "ul",
     "i": [
      "☐ Tính VRC/LRC, CRC (gửi và nhận), Hamming (mã hóa và sửa lỗi).",
      "☐ Tính X, Y của cửa sổ; chọn w cho pipelining; phân biệt GBN/SR.",
      "☐ Phân biệt điều khiển dòng – chống tắc nghẽn; kể biện pháp chống tắc nghẽn.",
      "☐ Phân loại vi phạm; 5 tấn công; 5 lớp bảo vệ; mật mã cổ điển vs công khai; RSA đủ 4 bước.",
      "☐ Manager/Agent, MIB/SMI; 5 chức năng ISO; CMIP; IEEE 802.1B; OSF DME."
     ]
    }
   ],
   "short": "Chương 4",
   "name": "Những vấn đề cơ bản trên mạng"
  },
  {
   "id": "c5",
   "title": "CHƯƠNG 5 – MẠNG INTERNET VÀ HỌ GIAO THỨC TCP/IP",
   "blocks": [
    {
     "t": "h2",
     "x": "Phần 5.1 – Internet, kiến trúc TCP/IP và giao thức IP"
    },
    {
     "t": "h3",
     "x": "1. Tổng quan và mục tiêu cần nắm"
    },
    {
     "t": "ul",
     "i": [
      "Lịch sử Internet; <b>mô hình 4 tầng TCP/IP</b> đối chiếu OSI; đơn vị dữ liệu mỗi tầng.",
      "<b>Khuôn dạng gói IP</b>, phân mảnh/hợp nhất; <b>địa chỉ IPv4</b>, lớp A–E, subnet mask; <b>chia subnet FLSM/VLSM</b>; ICMP, ARP/RARP.",
      "<b>TCP</b> (header, SYN/ACK, kết nối), <b>UDP</b>; dịch vụ <b>Telnet, FTP, Email, DNS</b>."
     ]
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Chủ đề</b>",
      "<b>Nội dung trọng tâm</b>"
     ],
     "r": [
      [
       "<b>Lịch sử</b>",
       "<b>ARPANET 1969</b> (Bộ Quốc phòng Mỹ; thiết kế WAN chống phá hoại – sinh ra giao thức IP). <b>1983</b>: tách <b>MILNET</b>; phần còn lại <b>NSFnet</b> (NSF; 5 siêu máy tính làm router). <b>1987</b> mở cho cá nhân/công ty (BITnet); <b>1988</b> mang tên <b>INTERNET</b>; 1988 <b>WWW</b> tại <b>CERN</b> (Pháp); <b>1994–1995</b> <b>Java</b> (Sun). Internet = <b>liên mạng của các mạng</b>."
      ],
      [
       "<b>4 tầng TCP/IP</b>",
       "<b>Network Access</b> (≈ vật lý + LKDL: truy cập đường truyền, đóng gói, ánh xạ IP–MAC) → <b>Internet</b> (≈ mạng: định nghĩa gói/địa chỉ IP, định tuyến, phân mảnh/hợp nhất; <b>datagram</b>) → <b>Transport</b> (TCP, UDP) → <b>Application</b> (Telnet, FTP, SMTP, DNS, SNMP…). Ứng dụng + trình diễn + phiên của OSI → tầng <b>Application</b>."
      ],
      [
       "<b>Đơn vị dữ liệu</b>",
       "TCP: <b>stream</b> (ứng dụng) / <b>segment</b> (gói TCP); UDP: <b>message</b> / <b>packet</b>; tầng Internet: <b>datagram</b>. TCP/IP hoạt động theo mô hình <b>Client/Server</b>."
      ],
      [
       "<b>Giao thức đi kèm</b>",
       "<b>Telnet</b> (gọi từ xa), <b>FTP</b>, <b>SMTP</b>, <b>DNS</b>, <b>SNMP</b> (quản lý mạng), <b>RIP</b> (định tuyến), <b>ARP</b>, <b>ICMP</b>."
      ],
      [
       "<b>Gateway</b>",
       "Nối các mạng vật lý; chuyển gói <b>đến mạng đích</b> (không phải đến máy đích); phân tích <b>header</b> để chọn đường."
      ]
     ]
    },
    {
     "t": "tbl",
     "h": [
      "<b>Trường header IP</b>",
      "<b>Bit</b>",
      "<b>Ý nghĩa</b>"
     ],
     "r": [
      [
       "<b>VER</b>",
       "4",
       "Phiên bản IP"
      ],
      [
       "<b>IHL</b>",
       "4",
       "Độ dài header, đơn vị <b>từ 32 bit</b>; header ≥ 20 byte (IHL ≥ 5)"
      ],
      [
       "<b>Type of Service</b>",
       "8",
       "<b>Precedence 3 bit</b> (111 Network Control cao nhất … 000 Routine thấp nhất) + <b>D</b> (trễ), <b>T</b> (thông lượng), <b>R</b> (tin cậy)"
      ],
      [
       "<b>Total Length</b>",
       "16",
       "Độ dài <b>toàn bộ datagram</b> (cả header), <b>byte</b>; tối đa 65535"
      ],
      [
       "<b>Identification</b>",
       "16",
       "Định danh duy nhất datagram (cùng nguồn/đích) – các đoạn của cùng gói giống nhau"
      ],
      [
       "<b>Flags</b>",
       "3",
       "Bit 0 dự trữ = 0; <b>DF</b> (1: không phân đoạn); <b>MF</b> (1: còn đoạn sau; 0: đoạn cuối)"
      ],
      [
       "<b>Fragment Offset</b>",
       "13",
       "Vị trí đoạn trong gói gốc, đơn vị <b>64 bit = 8 byte</b>"
      ],
      [
       "<b>TTL</b>",
       "8",
       "Thời gian sống; giảm mỗi router; = 0 thì hủy"
      ],
      [
       "<b>Protocol</b>",
       "8",
       "Giao thức tầng giao vận: <b>TCP = 6, UDP = 17</b>"
      ],
      [
       "<b>Header checksum</b>",
       "16",
       "Kiểm tra lỗi <b>header</b>; sai thì hủy (giáo trình ghi “CRC”)"
      ],
      [
       "<b>Source / Destination Address</b>",
       "32 + 32",
       "Địa chỉ nguồn / đích"
      ],
      [
       "<b>Options + Padding</b>",
       "đổi",
       "Ít dùng; padding đệm cho header kết thúc ở mốc <b>32 bit</b>"
      ]
     ]
    },
    {
     "t": "call",
     "k": "wrong",
     "x": "<b>GIÁO TRÌNH GHI SAI/NHẦM: </b>Giáo trình ghi “T=1 thông lượng bình thường, T=1 thông lượng cao” – <b>đúng: T=0 bình thường, T=1 cao</b> (giống D và R). Giáo trình ghi MF “=1 nếu là gói đầu” – đúng hơn: <b>MF = 1 với mọi đoạn trừ đoạn cuối</b>. Header checksum thực tế là <b>checksum bù 1</b>, giáo trình gọi là CRC: nếu đề bám giáo trình thì chọn “CRC”."
    },
    {
     "t": "h3",
     "x": "4. Nguyên lý hoạt động và quy trình thực hiện"
    },
    {
     "t": "p",
     "x": "<b>Phân mảnh</b>: IP gói vào khung LKDL; Ethernet MTU = <b>1500 byte</b>. Gói 2000 byte (header 20, data 1980) → <b>Fragment 1</b>: Total Length 1500 (data 1480), offset <b>0</b>, MF = 1; <b>Fragment 2</b>: Total Length 520 (data 500), offset <b>185</b> (= 1480/8), MF = 0. Mỗi đoạn (trừ cuối) mang data là <b>bội của 8 byte</b>. Bên nhận giữ các đoạn trong bộ đệm tới khi đủ các gói cùng <b>Identification</b> rồi <b>hợp nhất</b>."
    },
    {
     "t": "h3",
     "x": "Địa chỉ IP"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Lớp</b>",
      "<b>Bit đầu</b>",
      "<b>Byte đầu (chuẩn)</b>",
      "<b>Subnet mask mặc định</b>",
      "<b>Mạng × host</b>"
     ],
     "r": [
      [
       "<b>A</b>",
       "0",
       "1–126 (127: loopback)",
       "255.0.0.0",
       "126 mạng × ~16 triệu host"
      ],
      [
       "<b>B</b>",
       "10",
       "128–191",
       "255.255.0.0",
       "16384 mạng × 65534 host"
      ],
      [
       "<b>C</b>",
       "110",
       "<b>192–223</b>",
       "255.255.255.0",
       "~2 triệu mạng × 254 host"
      ],
      [
       "<b>D</b>",
       "1110",
       "224–239 (multicast)",
       "–",
       "Gửi cho nhóm host"
      ],
      [
       "<b>E</b>",
       "11110",
       "240–255",
       "–",
       "Dự phòng"
      ]
     ]
    },
    {
     "t": "call",
     "k": "wrong",
     "x": "<b>GIÁO TRÌNH GHI SAI/NHẦM: </b>Giáo trình ghi lớp C “từ 129 đến 233”, lớp D “lớn hơn 233”, lớp B “65535 host” – <b>không đúng chuẩn</b>. Dùng: <b>B 128–191; C 192–223; D 224–239; E 240–255</b>; số host/mạng = 2^m − 2 (B: 65534). Ví dụ giáo trình đúng: 192.1.1.1 (C, mạng 192.1.1.0, host 1); 150.150.5.6 (B, mạng 150.150.0.0, host 5.6); 9.6.7.8 (A, mạng 9.0.0.0, host 6.7.8). Địa chỉ mạng do <b>NIC</b> cấp nếu nối Internet; host ID do quản trị mạng."
    },
    {
     "t": "p",
     "x": "<b>Subnet mask</b>: 32 bit, bit <b>Network ID = 1</b>, bit <b>Host ID = 0</b>. Vùng <b>subnet ID lấy từ vùng host ID</b>."
    },
    {
     "t": "h2",
     "x": "Phần 5.2 – Chia mạng con (Subnetting)"
    },
    {
     "t": "h3",
     "x": "5. Công thức, thông số và điều kiện áp dụng"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Đại lượng (n bit mượn, m bit host còn lại, n + m = số bit host gốc)</b>",
      "<b>Công thức</b>"
     ],
     "r": [
      [
       "<b>Số subnet</b>",
       "<b>2^n</b> (hỗ trợ subnet zero – mặc định hiện nay, đề không nói thì dùng); <b>2^n − 2</b> nếu không hỗ trợ subnet zero"
      ],
      [
       "<b>Số host / subnet</b>",
       "<b>2^m − 2</b>"
      ],
      [
       "<b>Bước nhảy</b>",
       "= 2^m (byte bị chia cắt); tra bảng: mượn 1,2,3,4,5,6,7 bit → <b>128, 64, 32, 16, 8, 4, 2</b>"
      ],
      [
       "<b>Network address</b>",
       "Bội số của bước nhảy"
      ],
      [
       "<b>Host đầu</b>",
       "Network + 1"
      ],
      [
       "<b>Broadcast</b>",
       "Network kế tiếp − 1"
      ],
      [
       "<b>Host cuối</b>",
       "Broadcast − 1"
      ],
      [
       "<b>Chọn bit mượn VLSM</b>",
       "Với mỗi mạng (xét từ <b>host nhiều → ít</b>): <b>2^m − 2 ≥ số host cần</b>, tìm m nhỏ nhất; mặt nạ = 32 − m; cấp từ địa chỉ thấp nhất còn trống"
      ]
     ]
    },
    {
     "t": "p",
     "x": "Chi tiết quy trình và ví dụ FLSM (192.168.1.0/24 mượn 2 bit → /26, 255.255.255.192) và VLSM (79, 51, 21, 11, 6, 2, 2 host) được trình bày trong <b>Sổ tay công thức và bài tập</b>."
    },
    {
     "t": "h2",
     "x": "Phần 5.3 – ICMP, ARP/RARP, TCP, UDP và dịch vụ Internet"
    },
    {
     "t": "h3",
     "x": "2. Hệ thống kiến thức trọng tâm theo chủ đề – tiếp"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Giao thức</b>",
      "<b>Nội dung</b>"
     ],
     "r": [
      [
       "<b>ICMP</b>",
       "Giao thức điều khiển của mức IP: <b>điều khiển lưu lượng</b> (yêu cầu bên gửi tạm ngừng), <b>thông báo lỗi</b> (Destination Unreachable), <b>định hướng lại tuyến</b> (Redirect – chỉ khi nguồn cùng mạng với cả hai router), <b>kiểm tra trạm ở xa</b> (Echo)."
      ],
      [
       "<b>ARP / RARP</b>",
       "ARP: ánh xạ <b>IP (32 bit) → MAC (48 bit)</b>; dùng <b>bảng ARP cache</b>; không thấy → tạo gói ARP yêu cầu <b>gửi tới tất cả các trạm</b>. RARP: ngược lại <b>MAC → IP</b>. Gói ARP: Data link type (Ethernet = 01), Network type (IPv4 = 0800), <b>Hlen = 6</b>, <b>Plen = 4</b>, Opcode, Sender/Target data link &amp; network."
      ],
      [
       "<b>TCP</b>",
       "<b>Có liên kết</b>, tin cậy, full-duplex; dùng <b>cổng</b>; <b>socket = IP + port</b>. Header: Source/Dest port <b>16</b>, Sequence <b>32</b>, ACK <b>32</b>, Data offset <b>4</b> (đơn vị 32 bit), Reserved <b>6</b>, bit <b>URG ACK PSH RST SYN FIN</b>, Window <b>16</b> (credit: số byte sẵn sàng nhận từ byte ACK), Checksum <b>16</b> (cả segment), Urgent pointer <b>16</b>, Options, Padding. <b>SYN=1</b> → Sequence là <b>ISN</b>, byte dữ liệu đầu tiên là <b>ISN + 1</b>. <b>ACK number = byte cuối nhận đúng + 1</b> (số byte đang chờ). TCP data mặc định tối đa <b>536 byte</b>."
      ],
      [
       "<b>UDP</b>",
       "<b>Không liên kết</b>, không báo nhận, không sắp xếp, có thể mất/trùng không báo lỗi (~90% bản tin được giao). Header: <b>Source Port, Destination Port, Length, Checksum</b> + Data."
      ],
      [
       "<b>Telnet</b>",
       "Truy cập từ xa; lệnh `Telnet &lt;IP&gt;`; yêu cầu Login/Password."
      ],
      [
       "<b>FTP</b>",
       "Có kết nối; <b>2 kênh: điều khiển cổng 21, dữ liệu cổng 20</b>; truyền <b>ASCII hoặc nhị phân</b>; lệnh dir, mkdir, get (tải về), put (gửi lên), ascii, help, quit; truy cập <b>Anonymous</b>."
      ],
      [
       "<b>Email</b>",
       "Nghi thức: <b>SMTP, POP3, UUCP</b>; địa chỉ dạng tên account @ tên máy; trường subject, cc, send."
      ],
      [
       "<b>DNS</b>",
       "Phân giải <b>tên ↔ IP</b>; cấu trúc <b>cây</b> theo vùng; dạng Tên máy.Tên tổ chức.Tên miền (nước), ví dụ Dhsp.dng.edu.Vn; lưu <b>bản ghi tài nguyên RR</b> ở Name Server. Thay thế: <b>file Host</b> (ít máy) hoặc <b>NIS</b>."
      ]
     ]
    },
    {
     "t": "h3",
     "x": "6. Bảng so sánh các khái niệm dễ nhầm"
    },
    {
     "t": "tbl",
     "h": [
      "<b>Cặp dễ nhầm</b>",
      "<b>A</b>",
      "<b>B</b>"
     ],
     "r": [
      [
       "<b>TCP / UDP</b>",
       "Có liên kết, tin cậy, báo nhận, <b>segment</b>",
       "Không liên kết, không báo nhận, <b>packet</b>/message"
      ],
      [
       "<b>IP / TCP</b>",
       "Không liên kết, tầng Internet, <b>datagram</b>",
       "Có liên kết, tầng Transport"
      ],
      [
       "<b>ARP / RARP</b>",
       "IP → MAC",
       "MAC → IP"
      ],
      [
       "<b>IHL / Data offset</b>",
       "Header IP (từ 32 bit)",
       "Header TCP (từ 32 bit)"
      ],
      [
       "<b>Total Length / Fragment Offset</b>",
       "<b>Byte</b>, cả header",
       "Đơn vị <b>8 byte</b>"
      ],
      [
       "<b>Cổng FTP 21 / 20</b>",
       "21 = điều khiển",
       "20 = dữ liệu"
      ],
      [
       "<b>Sequence / Acknowledgment</b>",
       "Số byte đầu (hoặc ISN)",
       "Byte cuối nhận đúng <b>+1</b>"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "7. Những con số, thuật ngữ cần ghi nhớ"
    },
    {
     "t": "ul",
     "i": [
      "TCP = <b>6</b>, UDP = <b>17</b> (trường Protocol); FTP <b>21/20</b>; MTU Ethernet <b>1500</b>; offset đơn vị <b>8 byte</b>; IP <b>32 bit</b>, MAC <b>48 bit</b>; ARP Hlen <b>6</b>, Plen <b>4</b>; TCP data <b>536</b>; header TCP/IP tối thiểu 20 byte; Precedence 111 = Network Control, 000 = Routine; <b>ARPANET 1969; MILNET/NSFnet 1983; WWW 1988; Java 1994–95</b>."
     ]
    },
    {
     "t": "h3",
     "x": "8. Các bẫy trắc nghiệm thường gặp"
    },
    {
     "t": "ul",
     "i": [
      "Đổi một từ: <b>“Acknowledgment = byte cuối nhận đúng”</b> (sai; đúng: <b>+1</b>). <b>“Sequence của SYN là byte dữ liệu đầu”</b> (sai: là <b>ISN</b>, dữ liệu đầu là ISN+1).",
      "<b>Fragment Offset</b> đo bằng <b>8 byte</b>, <b>Total Length</b> bằng <b>byte</b>, <b>IHL</b> bằng <b>từ 32 bit</b>.",
      "Mạng <b>/24 mượn 2 bit</b> → 4 subnet, <b>62</b> host (không phải 64); số host luôn <b>trừ 2</b>. Subnet zero: có hỗ trợ → <b>2^n</b>.",
      "<b>ICMP Redirect</b> chỉ gửi khi nguồn cùng mạng với <b>cả hai</b> router. ARP <b>không</b> dịch tên miền (đó là DNS).",
      "IP <b>không</b> có kiểm soát lỗi dữ liệu, không kiểm soát luồng, không báo nhận."
     ]
    },
    {
     "t": "h3",
     "x": "9. Những nội dung dễ bị bỏ sót"
    },
    {
     "t": "ul",
     "i": [
      "Lịch sử Internet (CERN, Java); chức năng 4 tầng TCP/IP; datagram/segment/packet/stream/message; ToS (Precedence); Options/Padding; NIC; khuôn dạng ARP; FTP lệnh và Anonymous; POP3/SMTP/UUCP; DNS/NIS/file Host."
     ]
    },
    {
     "t": "h3",
     "x": "10. Checklist kiến thức trước khi thi"
    },
    {
     "t": "ul",
     "i": [
      "☐ Đối chiếu 4 tầng TCP/IP với 7 tầng OSI; nêu đơn vị dữ liệu mỗi tầng.",
      "☐ Đọc/tính các trường header IP; phân mảnh (Total Length, offset, MF).",
      "☐ Xác định lớp, network ID, host ID, broadcast từ IP + mask.",
      "☐ Chia FLSM và VLSM (network, mask, dải host, broadcast, gateway).",
      "☐ Giải thích SYN/ACK/ISN; header TCP/UDP.",
      "☐ Thuộc cổng FTP, số hiệu giao thức, ICMP/ARP."
     ]
    }
   ],
   "short": "Chương 5",
   "name": "Mạng Internet và họ giao thức TCP/IP"
  }
 ]
};
