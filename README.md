# Vnedu Pro – Nhập Nhận Xét Hàng Loạt (Thông Tư 27) (v2.2.0)

Chrome Extension (Manifest V3) chuyên dụng tự động hóa dành riêng cho Giáo viên Tiểu học Việt Nam khi sử dụng hệ thống quản lý học tập **Vnedu**.

---

## 📌 Tính Năng Nổi Bật (Phiên bản 2.2.0)

1. **✨ MỚI (v2.2.0) - Tự động nhận diện thông minh 1 chạm cho cả "Nhận xét định kỳ" & "Nhận xét tháng" (KHÔNG CẦN EXCEL):**
   - **Nhận xét định kỳ (Sổ điểm chi tiết):**
     * Tự động quét 100% Môn học (bao gồm tên viết tắt như TN - XH, ĐĐ,...), Lớp học, Đợt đánh giá, Sĩ số thực tế chính xác (khắc phục hoàn toàn lỗi lệch 39 vs 40 học sinh).
     * Bảng xem trước hiển thị trực quan rõ ràng: STT, Họ và tên đầy đủ, Mức (T/H/C) và Câu nhận xét chuẩn YCCĐ Thông tư 27.
     * Nút **⚡ TỰ ĐỘNG ĐIỀN 1 CHẠM** điền cả lớp trong 5-10 giây.
   - **Nhận xét tháng (Sổ theo dõi chất lượng):**
     * Tự động quét và nhận diện lớp, thời gian (tháng) và danh sách học sinh bên cột trái với thuật toán **Dual-strategy extraction** và cơ chế chống treo tiến trình thông minh.
     * Tự động tạo câu nhận xét cho 3 mục Thông tư 27: *1. Môn học và HĐGD*, *2. Năng lực*, *3. Phẩm chất*.
     * Nút **⚡ TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (1 CHẠM KHÔNG CẦN EXCEL)** tự động chọn từng em, điền 3 ô, lưu và đóng hộp thoại thông báo.

2. **Nhiệm vụ 1: Nhập nhận xét kiểm tra định kỳ (Giữa kỳ / Cuối kỳ)**
   - Nhập hàng loạt Lời nhận xét + Xếp loại (T, H, C) từ màn hình Vnedu hoặc từ file Excel (.xlsx, .xls, .csv).
   - Tự động so khớp học sinh thông minh: Hỗ trợ tìm kiếm theo Họ và tên tiếng Việt chuẩn hóa (kể cả không dấu), Mã học sinh hoặc STT.
   - Hỗ trợ tùy chọn ghi đè hoặc chỉ điền vào các ô trống.

3. **Nhiệm vụ 2: Nhập nhận xét tháng trong "Sổ theo dõi chất lượng"**
   - Tự động duyệt từng học sinh trong danh sách lớp bên trái.
   - Điền cùng lúc 3 mục nhận xét bên phải:
     1. Môn học và hoạt động giáo dục (Kiến thức, kĩ năng).
     2. Năng lực (Tự chủ, tự học, giao tiếp, hợp tác, giải quyết vấn đề...).
     3. Phẩm chất (Chăm chỉ, trung thực, trách nhiệm, nhân ái, yêu nước).
   - Hỗ trợ cơ chế tự động cuộn bảng ảo ExtJS bên trái vượt giới hạn 21 em lên 39+ em và tự động đóng hộp thoại "Lưu dữ liệu thành công" của Vnedu.

4. **Tích hợp Ngân hàng hơn 400 câu nhận xét phân hóa 5 Khối lớp & Môn học chuyên biệt (Thông tư 27 & GDPT 2018)**
   - Đầy đủ các môn học: Đạo đức, Tiếng Việt, Toán, Tự nhiên & Xã hội, Khoa học, Lịch sử & Địa lí, Tin học, Công nghệ, Tiếng Anh, Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm.
   - Phân hóa chi tiết từ Khối 1 đến Khối 5 với đầy đủ mức Tốt (T), Hoàn thành (H), Chưa hoàn thành (C).
   - Thuật toán xoay vòng Round-robin chống trùng lặp nhận xét giữa các học sinh trong cùng lớp.

5. **Quản lý kho mẫu nhận xét cá nhân & Khôi phục mẫu gốc**
   - Lưu trữ sẵn ngân hàng mẫu nhận xét chuẩn Thông tư 27 của Bộ GD&ĐT.
   - Cho phép giáo viên tự thêm, chỉnh sửa, xóa và copy nhanh vào clipboard.

6. **An toàn & Bảo mật tuyệt đối**
   - Chạy 100% Offline cục bộ trên máy tính cá nhân.
   - Tuyệt đối không gửi họ tên, mã số hay dữ liệu học sinh ra máy chủ bên ngoài.

---

## 📂 Cấu Trúc Thư Mục Extension

```text
vnedu-pro-nhap-nhan-xet/
├── manifest.json              # Khai báo cấu hình Manifest V3
├── popup.html                 # Giao diện chính của tiện ích (4 tab)
├── popup.css                  # Định dạng style giao diện thân thiện
├── popup.js                   # Xử lý tương tác, sự kiện giao diện
├── content.js                 # Script chạy trực tiếp trên Vnedu để quét & điền DOM
├── background.js              # Service Worker nền, lưu trữ dữ liệu mẫu nhận xét
├── libs/
│   └── xlsx.full.min.js       # Thư viện đọc file Excel ngoại tuyến (SheetJS)
├── utils/
│   ├── comments-bank.js       # Ngân hàng 412+ câu nhận xét phân hóa 5 khối lớp
│   ├── excel.js               # Xử lý phân tích, chuẩn hóa cột file Excel
│   └── matcher.js             # Thuật toán so khớp họ tên & tiếng Việt
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── templates/
│   ├── mau_nhan_xet_dinh_ky.xlsx # File Excel mẫu định kỳ
│   └── mau_nhan_xet_thang.xlsx   # File Excel mẫu tháng
└── README.md                  # Hướng dẫn chi tiết
```

---

## 🛠 Hướng Dẫn Cài Đặt Chi Tiết (Cho Giáo Viên Không Biết Lập Trình)

Thầy cô chỉ cần làm theo 4 bước cực kỳ đơn giản sau trên trình duyệt Google Chrome (hoặc Cốc Cốc, Microsoft Edge):

### Bước 1: Mở trang quản lý Tiện ích mở rộng
- Mở trình duyệt Google Chrome.
- Trên thanh địa chỉ (nơi gõ link trang web), gõ: `chrome://extensions/` rồi nhấn **Enter**  
  *(Nếu dùng Cốc Cốc, gõ `coccoc://extensions/` ; Edge gõ `edge://extensions/`)*.

### Bước 2: Bật chế độ dành cho nhà phát triển (Developer mode)
- Nhìn lên góc trên cùng bên phải màn hình, gạt công tắc **"Chế độ dành cho nhà phát triển"** (Developer mode) sang màu xanh (Bật).

### Bước 3: Nạp tiện ích vào trình duyệt
- Nhìn sang góc trên bên trái, nhấn vào nút: **"Tải tiện ích đã giải nén"** *(Load unpacked)*.
- Một cửa sổ chọn thư mục hiện ra, thầy cô tìm và chọn đúng thư mục:
  `vnedu-pro-nhap-nhan-xet`
- Nhấn nút **"Select Folder"** (hoặc *Chọn thư mục*).

### Bước 4: Ghim tiện ích lên thanh công cụ
- Nhấn vào biểu tượng **Mảnh ghép xếp hình** 🧩 ở góc trên bên phải trình duyệt.
- Tìm tiện ích **"Vnedu Pro – Nhập nhận xét hàng loạt"** và nhấn vào biểu tượng **Ghim** 📌 để tiện ích luôn hiển thị sẵn sàng khi cần dùng.

---

## 📖 Hướng Dẫn Sử Dụng Chi Tiết Từng Nhiệm Vụ

### 🎯 Nhiệm vụ 1: Nhập nhận xét Kiểm tra định kỳ (Giữa kỳ / Cuối kỳ)

1. **Chuẩn bị trên Vnedu:**
   - Đăng nhập vào trang quản trị Vnedu trường mình.
   - Vào menu: **Quản lý học sinh / Sổ đánh giá / Sổ nhận xét học sinh**.
   - Chọn đúng: **Khối**, **Lớp**, **Môn học**, **Học kỳ** (Giữa HK1, Cuối HK1, Giữa HK2, Cuối HK2).
   - Nhấn nút **Tìm kiếm / Lấy danh sách** để bảng danh sách học sinh hiện ra trên màn hình.

2. **Chuẩn bị file Excel:**
   - Bấm vào biểu tượng tiện ích Vnedu Pro, tại tab **Nhận xét định kỳ**, nhấn **"⬇ Tải file mẫu"**.
   - Mở file vừa tải về (`Mau_Nhan_Xet_Dinh_Ky_Vnedu.xlsx`), điền họ tên học sinh và câu nhận xét tương ứng.
   - Cột Xếp loại có thể điền: `T` (Hoàn thành tốt), `H` (Hoàn thành), `C` (Chưa hoàn thành).

3. **Thực hiện điền:**
   - Kéo thả hoặc bấm chọn file Excel vừa chuẩn bị vào khung tiện ích.
   - Tiện ích sẽ hiển thị xem trước 5 học sinh đầu tiên để kiểm tra.
   - Chọn tốc độ điền (Khuyến nghị để *Bình thường*).
   - Nhấn nút lớn màu xanh: **"🚀 BẮT ĐẦU ĐIỀN NHẬN XÉT ĐỊNH KỲ"**.
   - Quan sát thanh tiến độ chạy từ 0% đến 100%. Khi hoàn thành, nhấn nút **Lưu** trên Vnedu để hoàn tất!

---

### 🎯 Nhiệm vụ 2: Nhập nhận xét Tháng trong "Sổ theo dõi chất lượng"

1. **Chuẩn bị trên Vnedu:**
   - Vào menu: **Sổ theo dõi chất lượng giáo dục** (theo tháng).
   - Chọn: **Khối**, **Lớp**, **Tháng** cần đánh giá và bấm **Lấy danh sách**.
   - Đảm bảo danh sách học sinh hiển thị ở cột bên trái và form nhập nhận xét 3 mục hiển thị ở bên phải.

2. **Chuẩn bị file Excel:**
   - Mở tiện ích Vnedu Pro, chuyển sang tab **"📅 Nhận xét tháng"**.
   - Nhấn **"⬇ Tải file mẫu"** (`Mau_Nhan_Xet_Thang_Vnedu.xlsx`).
   - Điền nội dung cho 3 cột:
     - *Nhận xét Môn học & HĐGD*
     - *Nhận xét Năng lực*
     - *Nhận xét Phẩm chất*

3. **Thực hiện điền tự động:**
   - Tải file Excel vào tiện ích.
   - Tích chọn: **"Tự động bấm nút Lưu sau mỗi học sinh"** (giúp không lo mất dữ liệu nếu rớt mạng).
   - Thời gian chuyển học sinh: chọn **1.2 giây** (giúp trang web có đủ thời gian phản hồi máy chủ Vnedu).
   - Nhấn **"🚀 BẮT ĐẦU ĐIỀN NHẬN XÉT THÁNG"**.
   - Tiện ích sẽ tự động bấm vào từng bạn học sinh bên trái, điền 3 ô bên phải, bấm Lưu rồi tự chuyển sang bạn tiếp theo cho đến hết lớp!

---

## 🔍 Ghi Chú Kỹ Thuật: Bộ Selector Cần Kiểm Tra Khi Vnedu Đổi Giao Diện

Toàn bộ các bộ chọn CSS (Selectors) được tập trung tại đầu file [content.js](file:///e:/TI%E1%BB%86N%20%C3%8DCH%20%C4%90%C3%81NH%20GI%C3%81%20TH%C3%94NG%20T%C6%AF%2027/vnedu-pro-nhap-nhan-xet/content.js#L11-L105) trong biến `VNEDU_SELECTORS`:

```javascript
const VNEDU_SELECTORS = {
  // 1. Nhận diện trang
  detectors: {
    periodicKeywords: ['sổ nhận xét', 'nhận xét định kỳ', 'kiểm tra định kỳ', 'giữa kỳ', 'cuối kỳ'],
    monthlyKeywords: ['sổ theo dõi chất lượng', 'theo dõi chất lượng', 'nhận xét tháng']
  },

  // 2. Sổ nhận xét định kỳ (Dạng bảng hàng loạt)
  periodic: {
    tableRows: ['.x-grid3-row', 'tr.student-row', 'tbody tr'], // Hàng chứa từng học sinh
    nameCell: ['td.x-grid3-td-fullname', 'td.col-hoten', 'td[class*="hoten"]'], // Ô họ tên
    idCell: ['td.x-grid3-td-code', 'td.col-mahs', 'td[class*="ma"]'],          // Ô mã học sinh
    commentInput: ['textarea.txt-nhanxet', 'input.txt-nhanxet', 'textarea[name*="nhanxet"]'], // Ô nhập nhận xét
    ratingInput: ['select.sl-xeploai', 'select[name*="xeploai"]', 'select']     // Ô chọn xếp loại (T/H/C)
  },

  // 3. Sổ theo dõi chất lượng (Nhận xét tháng)
  monthly: {
    studentItems: ['#ds-hoc-sinh li', '.student-list .student-item', 'table.student-grid tbody tr'], // Danh sách học sinh bên trái
    commentSubject: ['textarea[name*="mon_hoc"]', 'textarea[placeholder*="Môn học"]', '#txtMonHoc'], // Ô nhận xét Môn học
    commentCompetence: ['textarea[name*="nang_luc"]', 'textarea[placeholder*="Năng lực"]', '#txtNangLuc'], // Ô nhận xét Năng lực
    commentQuality: ['textarea[name*="pham_chat"]', 'textarea[placeholder*="Phẩm chất"]', '#txtPhamChat'],  // Ô nhận xét Phẩm chất
    saveButton: ['button.btn-save', 'button:contains("Lưu")', 'input[value*="Lưu"]'] // Nút Lưu nhận xét
  }
};
```

### Cách kiểm tra & cập nhật khi Vnedu đổi mã giao diện:
1. Mở trang Vnedu, nhấn phím **F12** (hoặc chuột phải chọn **Kiểm tra / Inspect**).
2. Dùng con trỏ kiểm tra bấm vào ô Nhận xét hoặc ô Xếp loại trên Vnedu để xem thẻ đó có `class`, `id` hay `name` là gì.
3. Mở file `content.js`, thêm tên selector mới vào danh sách mảng tương ứng. Lưu file và tải lại extension tại `chrome://extensions/` (bấm nút xoay tròn Reload).

---

## 📊 Mô Tả Cấu Trúc Cột Của 2 File Excel Mẫu

### 1. File mẫu Nhận xét định kỳ: `Mau_Nhan_Xet_Dinh_Ky_Vnedu.xlsx`
| Cột | Tiêu đề | Ý nghĩa | Dữ liệu mẫu |
|---|---|---|---|
| A | **STT** | Số thứ tự học sinh trong danh sách lớp | 1, 2, 3... |
| B | **Mã học sinh** | Mã định danh của học sinh trên Vnedu | HS001, 2100892... |
| C | **Họ và tên** | Họ và tên đầy đủ của học sinh (Bắt buộc) | Nguyễn Văn An |
| D | **Ngày sinh** | Ngày tháng năm sinh (tùy chọn) | 12/05/2017 |
| E | **Xếp loại** | Mức đạt được theo Thông tư 27 | T (hoặc H, C) |
| F | **Nhận xét giữa kỳ/cuối kỳ** | Nội dung nhận xét giáo viên dành cho học sinh | Nắm vững kiến thức kĩ năng môn học, làm bài cẩn thận, chữ viết đẹp. |

### 2. File mẫu Nhận xét tháng: `Mau_Nhan_Xet_Thang_Vnedu.xlsx`
| Cột | Tiêu đề | Ý nghĩa | Dữ liệu mẫu |
|---|---|---|---|
| A | **STT** | Số thứ tự học sinh trong danh sách | 1, 2, 3... |
| B | **Mã học sinh** | Mã định danh học sinh | HS001, 2100892... |
| C | **Họ và tên** | Họ và tên đầy đủ của học sinh (Bắt buộc) | Nguyễn Văn An |
| D | **Nhận xét Môn học & HĐGD** | Đánh giá kiến thức, kĩ năng các môn học trong tháng | Hoàn thành tốt nội dung các môn học trong tháng, chữ viết sạch đẹp. |
| E | **Nhận xét Năng lực** | Đánh giá năng lực cốt lõi (tự chủ, giao tiếp, hợp tác) | Tự chủ và tự học tốt, biết phối hợp nhóm hiệu quả. |
| F | **Nhận xét Phẩm chất** | Đánh giá phẩm chất (chăm chỉ, trung thực, trách nhiệm) | Chăm chỉ, trung thực, luôn có ý thức giữ gìn vệ sinh lớp học. |
