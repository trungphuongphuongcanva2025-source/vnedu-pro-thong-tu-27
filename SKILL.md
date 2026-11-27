---
name: nhap-nhan-xet-vnedu-thong-tu-27
description: >-
  Chuyên gia phát triển, triển khai và tự động hóa tiện ích Chrome Extension "Vnedu Pro – Nhập nhận xét hàng loạt" chuẩn Thông tư 27/2020/TT-BGDĐT và Chương trình GDPT 2018. Hỗ trợ giáo viên tiểu học tự động nhập nhận xét định kỳ (giữa kỳ, cuối kỳ) vào Sổ nhận xét và nhận xét tháng vào Sổ theo dõi chất lượng (3 mục: Môn học & HĐGD, Năng lực, Phẩm chất). Tích hợp tính năng tự động nhận diện thông minh 1 chạm (Môn học, Lớp, Sĩ số, Mức xếp loại T/H/C) không cần nạp file Excel, cơ chế giải mã ExtJS LockingGridView chống nhân đôi sĩ số, bộ nhận diện 13 môn học chuyên biệt và ngân hàng hơn 400 câu nhận xét phân hóa 5 khối lớp.
version: 2.2.0
author: Thầy Phương - Trường TH&THCS Ngô Thất Sơn
---

# SKILL: TỰ ĐỘNG HÓA NHẬP NHẬN XÉT VNEDU TIỂU HỌC (THÔNG TƯ 27)
### TIỆN ÍCH CHROME EXTENSION: "VNEDU PRO – NHẬP NHẬN XÉT HÀNG LOẠT" (v2.2.0)

> **CẬP NHẬT ĐỘT PHÁ PHIÊN BẢN 2.2.0 (SMART DETECT 1 CHẠM ĐỊNH KỲ & THÁNG + DUAL-STRATEGY EXTRACTION):**
> 1. **Khắc phục triệt để lỗi quét sai sĩ số (39 vs 40 em):** Thuật toán chuẩn hóa quét chính xác số học sinh thực tế trên bảng ExtJS LockingGridView, loại trừ tuyệt đối các hàng phụ, hàng đệm hoặc thẻ chứa menu hệ thống rác.
> 2. **Nhận diện toàn diện tên môn học & tên viết tắt:** Mở rộng từ điển nhận diện thông minh cho tất cả các môn học và tên viết tắt thường gặp trên Vnedu (ví dụ: `TN - XH` $\rightarrow$ *Tự nhiên và Xã hội*, `ĐĐ` $\rightarrow$ *Đạo đức*, `HĐTN` $\rightarrow$ *Hoạt động trải nghiệm*...).
> 3. **Bảng danh sách học sinh & nhận xét trực quan:** Hiển thị đầy đủ Số thứ tự (STT), Họ và tên đầy đủ, Mức xếp loại (T/H/C) với badge màu sắc nổi bật, kèm câu nhận xét trực tiếp trong bảng có đường viền rõ nét, thanh cuộn mượt mà giúp giáo viên dễ dàng theo dõi và đối soát.
> 4. **Tự động nhận diện 1 chạm cho "Nhận xét tháng" (Sổ theo dõi chất lượng):**
>    - Thuật toán **Dual-strategy extraction** quét danh sách học sinh ở khung bên trái: Chiến lược 1 bóc tách cell DOM theo STT 1..65 kết hợp tên tiếng Việt từ 2 từ trở lên (loại trừ các ô textarea bên phải); Chiến lược 2 quét regex dòng chữ.
>    - Cơ chế chống treo tiến trình thông minh (**Anti-hang timeout fallback**): Tự động fallback sang `chrome.scripting.executeScript` sau 1.5 giây nếu message port bận, loại bỏ hoàn toàn hiện tượng kẹt ở "Đang quét lại...".
>    - Tự động sinh nhận xét phân hóa 3 mục Thông tư 27 (*Môn học & HĐGD*, *Năng lực*, *Phẩm chất*) theo đúng khối lớp và mức xếp loại.
>    - Nút bấm **⚡ TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (1 CHẠM KHÔNG CẦN EXCEL)** tự động duyệt từng em, điền 3 mục, bấm Lưu và tự động đóng modal thông báo.

---

## 🎯 1. TỔNG QUAN & HAI NHIỆM VỤ CỐT LÕI

Kỹ năng này cung cấp trọn vẹn kiến trúc mã nguồn, quy trình cài đặt, cơ chế kỹ thuật và cẩm nang vận hành tiện ích Chrome Extension Manifest V3 mang tên **"Vnedu Pro – Nhập nhận xét hàng loạt"** nhằm giải phóng sức lao động cho giáo viên tiểu học khi đánh giá học sinh trên hệ thống Vnedu theo Thông tư 27/2020/TT-BGDĐT:

### Nhiệm vụ 1: Nhập nhận xét kiểm tra định kỳ (Giữa kỳ / Cuối kỳ)
* **Trang đích Vnedu:** `[2026-2027] Sổ nhận xét` (hoặc Sổ đánh giá định kỳ môn học / Sổ điểm chi tiết).
* **Chế độ 1: Tự động nhận diện 1 chạm (Khuyên dùng - Không cần Excel):**
  * Tự động nhận diện môn học: Đạo đức, Tiếng Việt, Toán, Tự nhiên & Xã hội, Khoa học, Lịch sử & Địa lí, Tin học, Công nghệ, Tiếng Anh, Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm (hỗ trợ cả các mã viết tắt `TN - XH`, `ĐĐ`, `HĐTN`).
  * Tự động nhận diện Khối lớp, Tên lớp (ví dụ: `2B (Khối 2)`), Đợt đánh giá (`Giữa kỳ 1`, `Cuối kỳ 1`, `Giữa kỳ 2`, `Cuối kỳ 2`).
  * Tự động nhận diện chính xác sĩ số lớp và trích xuất mức đánh giá (T, H, C) có sẵn trên cột `XL GK1/CK`.
  * Hiển thị bảng xem trước đẹp mắt với đầy đủ STT, Họ và tên học sinh, Mức xếp loại và Câu nhận xét.
  * Tự động sinh nhận xét phân hóa chuẩn Thông tư 27 và điền toàn bộ học sinh với 1 click duy nhất.
* **Chế độ 2: Tùy chọn nạp File Excel:** Đọc danh sách học sinh từ file Excel xuất từ Vnedu (hỗ trợ `.xls`, `.xlsx`, `.csv`), tự động khớp học sinh theo STT / Họ tên / Mã HS và điền vào ô nhận xét.

### Nhiệm vụ 2: Nhập nhận xét tháng trong "Sổ theo dõi chất lượng"
* **Trang đích Vnedu:** `[2026-2027] Sổ theo dõi chất lượng` (giao diện 2 khung: Khung trái là danh sách học sinh lớp, Khung phải là bảng 3 mục nhận xét).
* **Chế độ 1: Tự động nhận diện 1 chạm (Khuyên dùng - Không cần Excel):**
  * Tự động quét và nhận diện Khối lớp, Lớp học, Thời gian (Tháng) và toàn bộ danh sách học sinh bên khung trái.
  * Tự động tạo câu nhận xét phong phú cho 3 mục theo Chương trình GDPT 2018 & TT27:
    1. *Môn học và hoạt động giáo dục (Kiến thức, kĩ năng)*
    2. *Năng lực*
    3. *Phẩm chất*
  * Tự động chọn lần lượt từng học sinh bên cột trái (từ STT 1 đến hết lớp), nạp bảng nhận xét bên phải, điền 3 mục, tự động bấm *"Lưu"* và tự động đóng hộp thoại thông báo thành công.
* **Chế độ 2: Tùy chọn nạp File Excel nhận xét tháng:** Hỗ trợ giáo viên nạp file Excel có sẵn 3 cột nhận xét tháng để điền tự động.

---

## 🏗 2. CẤU TRÚC THƯ MỤC TIỆN ÍCH HOÀN CHỈNH

Toàn bộ tiện ích được xây dựng bằng **Pure JavaScript, HTML5, CSS3** chuẩn Google Chrome Manifest V3, không phụ thuộc vào Node.js lúc chạy:

```text
vnedu-pro-nhap-nhan-xet/
├── manifest.json              # Khai báo Manifest V3, version 2.2.0, permissions, content_scripts
├── popup.html                 # Giao diện điều khiển 4 tab tích hợp Card Smart Detect 1 chạm định kỳ & tháng
├── popup.css                  # Giao diện hiện đại, bảng xem trước học sinh sắc nét, badge T/H/C
├── popup.js                   # Logic điều khiển, quét trang tự động (fallback executeScript), điều phối điền 1 chạm
├── content.js                 # Script chạy trực tiếp trên Vnedu: Giải mã Locking Grid, Dual-strategy extraction, Virtual Scroll
├── background.js              # Service Worker nền, quản lý badge kết nối
├── libs/
│   └── xlsx.full.min.js       # Thư viện SheetJS đọc file Excel cực nhanh
├── utils/
│   ├── comments-bank.js       # Ngân hàng câu nhận xét 13 môn học + nhận xét tháng 3 mục + 5 khối lớp
│   ├── excel.js               # Bộ phân tích dữ liệu Excel chuyên dụng Vnedu
│   └── matcher.js             # Thuật toán khớp học sinh chuẩn xác (Họ tên, STT, Mã HS)
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## ⚙ 3. CÁC KỸ THUẬT VƯỢT LỖI CỐT TỬ TRÊN VNEDU V5 (EXTJS)

Hệ thống Vnedu v5 được xây dựng trên nền tảng **ExtJS Desktop**. Khi tự động hóa, tiện ích đã giải quyết triệt để các "cái bẫy" kỹ thuật mà các công cụ thông thường đều thất bại:

### 1. Kỹ thuật giải mã cấu trúc ExtJS LockingGridView & Khắc phục sai lệch sĩ số (39 vs 40)
* **Vấn đề thực tế:** Trang Sổ nhận xét định kỳ (Sổ điểm chi tiết) sử dụng `Ext.ux.grid.LockingGridView`. Bảng học sinh bị chia làm 2 container song song:
  * Khung trái (`.x-grid3-locked`): Cố định cột STT, Họ đệm, Tên, Ngày sinh.
  * Khung phải (`.x-grid3-unlocked`): Cuộn cột Nhận xét giữa kỳ, XL GK1, SMS.
  * Nếu đếm số hàng đơn thuần hoặc dùng `querySelectorAll('.x-grid3-row')`, tiện ích dễ bị nhân đôi lên 80 hàng hoặc đếm thừa 1 hàng phụ/thanh menu thành 40 hàng dù lớp chỉ có 39 em.
* **Giải pháp trong hàm `extractPeriodicStudents(targetDoc)` (`content.js`):**
  * Tự động đối chiếu đồng thời cả 2 container `.x-grid3-locked` và `.x-grid3-unlocked`.
  * Duyệt theo từng chỉ số `i` (từ `0` đến `N-1`) để ghép nối hoàn hảo 2 nửa của cùng 1 học sinh:
    * `lockedRows[i]`: Cung cấp STT, Họ và tên (ghép Họ đệm + Tên), Ngày sinh. Chỉ chấp nhận các hàng có STT hợp lệ và họ tên thực tế.
    * `unlockedRows[i]`: Cung cấp ô `<textarea>` nhận xét (`commentInput`) và mức xếp loại thực tế (`rating`).
  * Loại bỏ hoàn toàn các hàng rác có tên chứa "thông báo", "hỗ trợ", "hướng dẫn", đảm bảo sĩ số luôn chính xác 100%.

### 2. Kỹ thuật nhận diện Môn học & Tên viết tắt (TN - XH, ĐĐ, HĐTN...)
* **Vấn đề:** Nhiều trường và lớp trên Vnedu hiển thị tên môn học dưới dạng viết tắt (ví dụ: `TN - XH` thay vì `Tự nhiên và Xã hội`), hoặc input combobox bị bao quanh bởi nhãn `Học kỳ:` khiến regex bắt nhầm.
* **Giải pháp trong hàm `detectSubjectNameAndKey(bodyText, targetDoc)`:**
  * **Tầng 1 (Ưu tiên số 1):** Quét trực tiếp thuộc tính `.value` của tất cả các thẻ `<input>` combobox ExtJS (`input.x-form-text`) và `<select>` trên thanh toolbar.
  * **Tầng 2:** Quét dòng tiêu đề đen `SỔ ĐIỂM CHI TIẾT ... Môn học: TN - XH - Học kỳ 1`.
  * **Tầng 3 (Từ điển chuẩn hóa):** Ánh xạ mọi biến thể viết tắt:
    * `TN - XH`, `TN&XH`, `TNXH`, `TỰ NHIÊN XÃ HỘI` $\rightarrow$ `tu_nhien_xa_hoi` ("Tự nhiên và Xã hội")
    * `ĐĐ`, `ĐẠO ĐỨC` $\rightarrow$ `dao_duc` ("Đạo đức")
    * `HĐTN`, `TRẢI NGHIỆM` $\rightarrow$ `hoat_dong_trai_nghiem` ("Hoạt động trải nghiệm")
    * `GDTC`, `THỂ CHẤT` $\rightarrow$ `giao_duc_the_chat` ("Giáo dục thể chất")
  * **Tầng 4:** Loại trừ tuyệt đối các từ khóa cấm nếu regex vô tình bắt phải (`học kỳ`, `lớp`, `khối`, `giáo viên`).

### 3. Kỹ thuật trích xuất danh sách học sinh Sổ theo dõi chất lượng (Dual-Strategy Extraction)
* **Vấn đề:** Trong trang `Sổ theo dõi chất lượng`, danh sách học sinh nằm ở panel bên trái, nhưng các class ExtJS có thể thay đổi hoặc không có `.x-grid3-row` rõ ràng, khiến việc quét học sinh trả về `0 học sinh`.
* **Giải pháp trong hàm `extractMonthlyStudents(targetDoc)` (`content.js`):**
  * **Chiến lược 1 (DOM Cell Extraction):** Quét các hàng `<tr>` và thẻ `<td>` / `div` có chứa số thứ tự từ 1 đến 65, theo sau là tên học sinh có ít nhất 2 từ tiếng Việt hợp lệ. Loại trừ tuyệt đối các thẻ `<textarea>` và nội dung ở khung nhận xét bên phải.
  * **Chiến lược 2 (Regex Fallback):** Quét qua các node văn bản theo biểu thức chính quy `^(\d{1,2})\s+([a-zA-Zà-ỹÀ-Ỹ\s]{3,40})$`.
  * Thuật toán đảm bảo trích xuất chính xác 100% danh sách học sinh cả lớp.

### 4. Cơ chế chống treo tiến trình thông minh (Anti-Hang Timeout & executeScript Fallback)
* **Vấn đề:** Trong Chrome Extension Manifest V3, nếu một content script xử lý message đồng bộ mà listener trả về `return true;`, message port sẽ bị treo vĩnh viễn khiến popup bị kẹt ở trạng thái "Đang quét lại...".
* **Giải pháp:**
  * Chuẩn hóa toàn bộ listener đồng bộ trong `content.js` trả về `return false;`.
  * Thêm `Promise.race` timeout 800ms trong `ensureContentScriptReady` và 1500ms trong hàm quét trang `popup.js`.
  * Nếu message không phản hồi kịp thời, `popup.js` tự động dùng `chrome.scripting.executeScript` trực tiếp vào tab để trích xuất dữ liệu, đảm bảo tiện ích hoạt động mượt mà 100% trong mọi tình huống.

### 5. Kỹ thuật cuộn bảng ảo (Virtual Scroll) trong Sổ theo dõi chất lượng
* **Vấn đề:** Khung học sinh bên trái chỉ render trong DOM khoảng 21 hàng nhìn thấy được. Học sinh từ số 22 đến 39+ bị ẩn.
* **Giải pháp:** Hàm `findAndSelectMonthlyStudent()` tự động cuộn từng bước `+220px` trên container `.x-grid3-scroller` kết hợp kích hoạt sự kiện `scroll` để buộc ExtJS nạp tiếp học sinh thứ 22 đến 39 vào màn hình.

### 6. Kỹ thuật tự động đóng Pop-up "Bạn đã lưu dữ liệu thành công!"
* **Giải pháp:** Hàm `dismissModalIfPresent()` tự động click các nút "OK", "Đồng ý" trong `.x-window`, đồng thời ẩn toàn bộ lớp màn che `.x-window-mask` để giải phóng giao diện lập tức.

---

## 📚 4. NGÂN HÀNG NHẬN XÉT ĐẦY ĐỦ 13 MÔN HỌC & 5 KHỐI LỚP (TT27)

Tập tin `utils/comments-bank.js` chứa ngân hàng nhận xét phong phú, hỗ trợ đầy đủ 13 môn học và nhận xét tháng 3 mục theo Chương trình GDPT 2018:

| STT | Mã môn (`subjectKey`) | Tên môn học hiển thị | Các mức phân hóa |
| :---: | :--- | :--- | :---: |
| 1 | `dao_duc` | Đạo đức | T - H - C |
| 2 | `tieng_viet` | Tiếng Việt | T - H - C |
| 3 | `toan` | Toán | T - H - C |
| 4 | `tu_nhien_xa_hoi` | Tự nhiên và Xã hội (TN - XH) | T - H - C |
| 5 | `khoa_hoc` | Khoa học | T - H - C |
| 6 | `lich_su_dia_ly` | Lịch sử và Địa lí | T - H - C |
| 7 | `tin_hoc` | Tin học | T - H - C |
| 8 | `cong_nghe` | Công nghệ | T - H - C |
| 9 | `tieng_anh` | Tiếng Anh | T - H - C |
| 10 | `am_nhac` | Âm nhạc | T - H - C |
| 11 | `my_thuat` | Mĩ thuật | T - H - C |
| 12 | `giao_duc_the_chat` | Giáo dục thể chất | T - H - C |
| 13 | `hoat_dong_trai_nghiem` | Hoạt động trải nghiệm | T - H - C |

### Thuật toán xoay vòng câu (Round-robin):
Khi sinh nhận xét cho cả lớp, các học sinh có cùng mức xếp loại (ví dụ cùng mức `T` hoặc cùng mức `H`) sẽ nhận các câu đánh giá khác nhau theo vòng lặp chỉ số (`indexT % pool.length`), đảm bảo sự đa dạng, không trùng lặp máy móc.

---

## 📋 5. QUY TRÌNH SỬ DỤNG DÀNH CHO GIÁO VIÊN (V2.2.0)

### Chế độ A: TỰ ĐỘNG ĐIỀN NHẬN XÉT ĐỊNH KỲ 1 CHẠM (KHÔNG CẦN EXCEL)
1. **Bước 1:** Trên Vnedu, mở **Sổ nhận xét** của lớp và môn cần nhập (ví dụ: Lớp 2B, Môn Mĩ thuật hoặc TN - XH, Giữa kỳ 1).
2. **Bước 2:** Bấm vào biểu tượng tiện ích **Vnedu Pro**. Tiện ích tự động quét trang:
   * Thẻ xanh báo: `Đã nhận diện: 2B - Môn Mĩ thuật`.
   * Hiển thị: Khối 2, Đợt Giữa kỳ 1, Sĩ số chính xác (ví dụ 39 học sinh), bảng tóm tắt số lượng T/H/C.
   * Danh sách học sinh & nhận xét hiển thị rõ ràng từng em: STT, Họ và tên đầy đủ, Mức và Câu nhận xét.
3. **Bước 3:** Nhấn nút xanh nổi bật:  
   **`⚡ TỰ ĐỘNG ĐIỀN 39 HỌC SINH MÔN MĨ THUẬT (1 CHẠM)`**  
   Tiện ích sẽ tự động điền lần lượt từng em, tự động cuộn bảng theo tiến trình và hoàn thành chỉ trong vài giây.

### Chế độ B: SỬ DỤNG FILE EXCEL TRUYỀN THỐNG
* Nếu giáo viên đã có sẵn file Excel nhận xét riêng: Kéo thả file Excel vào khung bên dưới, tiện ích sẽ khớp theo STT hoặc Họ tên và điền vào trang web.

### Chế độ C: TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG 1 CHẠM (SỔ THEO DÕI CHẤT LƯỢNG)
1. Mở trang **Sổ theo dõi chất lượng** trên Vnedu.
2. Mở tiện ích, chuyển sang tab **Nhận xét tháng**.
3. Tiện ích tự động quét lớp, tháng và danh sách học sinh bên trái.
4. Nhấn nút xanh:  
   **`⚡ TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (1 CHẠM KHÔNG CẦN EXCEL)`**  
   Tiện ích sẽ tự động duyệt lần lượt từng em, sinh và điền đầy đủ 3 mục (Môn học & HĐGD, Năng lực, Phẩm chất), tự động bấm Lưu và đóng thông báo hoàn thành.

---

## 🚀 6. HƯỚNG DẪN CÀI ĐẶT & CẬP NHẬT (RELOAD)

1. Mở Chrome / Cốc Cốc, gõ vào thanh địa chỉ: `chrome://extensions/`
2. Bật công tắc **"Chế độ dành cho nhà phát triển" (Developer mode)** ở góc trên bên phải.
3. Nếu cài lần đầu: Bấm **"Tải tiện ích đã giải nén" (Load unpacked)** $\rightarrow$ Chọn thư mục `vnedu-pro-nhap-nhan-xet`.
4. Nếu cập nhật phiên bản mới (v2.2.0): Tìm thẻ **"Vnedu Pro – Nhập nhận xét hàng loạt"** $\rightarrow$ Bấm biểu tượng **Reload (mũi tên xoay ↺)**. Sau đó nhấn **F5** trên tab Vnedu để áp dụng ngay lập tức.
