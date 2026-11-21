# BÀI THỰC HÀNH 03: NODE.JS CƠ BẢN VÀ MONGODB

**Sinh viên thực hiện:** Nguyễn Văn Thưởng  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CB261018B01  

---

## Danh sách các bài tập:

### 1. Bài 03 / Bt03: Thao tác tập tin với module `fs` (`bai03.js`)
- **Yêu cầu:**
  - Tạo tập tin `thongtin.txt` chứa Họ tên và Mã sinh viên.
  - Đọc và hiển thị nội dung ra Terminal.
  - Sử dụng `appendFile()` để ghi nối thêm Tên lớp vào cuối tập tin.
  - Đọc lại tập tin để chứng minh nội dung đã được cập nhật thành công.
- **Lệnh chạy:**
  ```bash
  node bai03.js
  ```
- **Kết quả minh chứng:**
  - Tập tin `thongtin.txt` được tạo và cập nhật đầy đủ:
    ```
    Họ và tên: Nguyễn Văn Thưởng
    Mã sinh viên: CB261018B01
    Lớp: CĐ-CNTT18B
    ```

---

### 2. Bài 03 / Bt04: Kết nối và thêm dữ liệu vào MongoDB (`bai04.js`)
- **Yêu cầu & Cấu hình:**
  - Kết nối MongoDB đang chạy trên máy (`mongodb://127.0.0.1:27017`).
  - **Bản Database riêng:** `qlsinhvien_bt04`, Collection: `students`.
  - Thêm ít nhất 3 sinh viên bằng `insertMany()`, mỗi sinh viên gồm `masv`, `hoten`, `tuoi`, `diem`.
  - Sử dụng `find()` hiển thị danh sách sinh viên lên Terminal và đóng kết nối sau khi hoàn thành.
- **Lệnh chạy:**
  ```bash
  node bai04.js
  ```
- **Kết quả minh chứng:**
  - Đã tạo database `qlsinhvien_bt04` độc lập.
  - Terminal hiển thị bảng danh sách sinh viên trực quan bằng `console.table()`.

---

### 3. Bài 03 / Bt05: Truy vấn và cập nhật dữ liệu MongoDB (`bai05.js`)
- **Yêu cầu & Cấu hình:**
  - **Bản Database riêng:** `qlsinhvien_bt05`, Collection: `students` (chạy độc lập, không phụ thuộc hay ảnh hưởng đến bài 4).
  - Tự khởi tạo dữ liệu mẫu độc lập cho bài 5.
  - Tìm các sinh viên có `diem >= 7` bằng `find()` và toán tử `$gte`.
  - Sắp xếp kết quả theo điểm giảm dần bằng `.sort({ diem: -1 })`.
  - Cập nhật điểm của một sinh viên theo `masv` bằng `updateOne()` và toán tử `$set`.
  - Hiển thị lại thông tin sau cập nhật để kiểm tra kết quả.
- **Lệnh chạy:**
  ```bash
  node bai05.js
  ```
- **Kết quả minh chứng:**
  - Lọc và hiển thị chính xác các sinh viên điểm cao sắp xếp từ cao xuống thấp.
  - Cập nhật thành công điểm cho sinh viên (ví dụ mã SV02 lên điểm 8.0).

---

### 4. Bài 03 / Bt06: Module xử lý điểm và xếp loại (`bai06.js` và `xulyDiem.js`)
- **Yêu cầu:**
  - Trong `xulyDiem.js`: Xây dựng hàm `tinhDiemTrungBinh(m1, m2, m3)` và `xepLoai(dtb)`:
    - Giỏi: từ 8.0 trở lên
    - Khá: từ 6.5 đến dưới 8.0
    - Trung bình: từ 5.0 đến dưới 6.5
    - Yếu: dưới 5.0
  - Xuất các hàm bằng `module.exports`.
  - Trong `bai06.js`: Dùng `require('./xulyDiem')` để gọi hàm.
  - Tạo dữ liệu sinh viên và hiển thị họ tên, điểm trung bình và xếp loại lên Terminal.
- **Lệnh chạy:**
  ```bash
  node bai06.js
  ```

---

### 5. Bài 03 / Bt07: Web Server xử lý Query Parameters với module `http` và `URL` (`bai07.js`)
- **Yêu cầu:**
  - Tạo Web Server lắng nghe tại cổng `3001`.
  - Sử dụng module `http` và đối tượng `URL`.
  - Endpoint `/hello?name=Minh`: Hiển thị `Xin chào Minh`.
  - Endpoint `/sum?a=10&b=20`: Hiển thị `Tổng = 30`.
  - Trả về thông báo lỗi (mã 400) nếu thiếu tham số hoặc giá trị không hợp lệ.
- **Lệnh chạy:**
  ```bash
  node bai07.js
  ```
- **Kiểm thử trên trình duyệt / curl:**
  - `http://localhost:3001/hello?name=Minh` -> `Xin chào Minh`
  - `http://localhost:3001/sum?a=10&b=20` -> `Tổng = 30`
  - `http://localhost:3001/hello` -> `Lỗi: Vui lòng cung cấp tham số "name"...`
  - `http://localhost:3001/sum?a=abc&b=20` -> `Lỗi: Tham số "a" và "b" phải là giá trị số hợp lệ...`
