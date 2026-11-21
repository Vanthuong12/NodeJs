# BÀI THỰC HÀNH 02 - BT01: TẠO HTTP SERVER BẰNG NODE.JS THUẦN

## 1. Thông tin sinh viên
- **Họ và tên:** Cao Văn Thượng
- **Mã sinh viên:** CDCNTT18B29
- **Lớp:** CĐ-CNTT18B

---

## 2. Yêu cầu bài thực hành
- Tạo HTTP server bằng Node.js thuần (sử dụng module có sẵn `http`).
- Server lắng nghe tại cổng `3000`.
- Khi người dùng truy cập `http://localhost:3000`, trả về trang HTML chứa tên sinh viên.
- Đẩy mã nguồn lên GitHub.

---

## 3. Các lệnh thực hiện
1. **Di chuyển vào thư mục bài tập:**
   ```bash
   cd Bai02/Bt01
   ```
2. **Khởi chạy HTTP Server:**
   ```bash
   node server.js
   ```
3. **Mở trình duyệt web và truy cập:**
   ```
   http://localhost:3000
   ```

---

## 4. Ảnh minh chứng các bước và kết quả
- **Ảnh chạy lệnh trên Terminal:**  
  ![Chạy lệnh khởi động server](Picture8.png)

- **Ảnh kết quả hiển thị trên trình duyệt Web:**  
  ![Kết quả hiển thị trên trình duyệt](Picture9.png)

---

## 5. Kết quả cuối cùng
- **Terminal:**
  ```
  Server đang lắng nghe tại: http://localhost:3000/
  Nhấn Ctrl + C để dừng server.
  ```
- **Trình duyệt Web (`http://localhost:3000`):**  
  Hiển thị trang giao diện HTML với tiêu đề bài thực hành, kèm dòng chữ:
  ```
  Sinh viên: Cao Văn Thượng
  Lớp: CĐ-CNTT18B
  Truy cập cổng 3000 thành công!
  ```
