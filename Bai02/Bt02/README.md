# BÀI THỰC HÀNH 02 - BT02: HIỂN THỊ HỌ TÊN VÀ MÃ SINH VIÊN

## 1. Thông tin sinh viên
- **Họ và tên:** Cao Văn Thượng
- **Mã sinh viên:** CDCNTT18B29
- **Lớp:** CĐ-CNTT18B

---

## 2. Yêu cầu bài thực hành
- Tạo ứng dụng Node.js sử dụng module `http`.
- Server chạy tại cổng `3000`.
- Khi người dùng truy cập trang chủ (`/`), trả về trang HTML có hiển thị đầy đủ:
  - **Họ và tên:** Cao Văn Thượng
  - **Mã sinh viên:** CDCNTT18B29
  - **Lớp:** CĐ-CNTT18B
- Nộp liên kết GitHub và mô tả cách chạy.

---

## 3. Các lệnh thực hiện
1. **Di chuyển vào thư mục bài tập:**
   ```bash
   cd Bai02/Bt02
   ```
2. **Khởi chạy ứng dụng:**
   ```bash
   node server.js
   ```
3. **Mở trình duyệt web truy cập trang chủ:**
   ```
   http://localhost:3000
   ```

---

## 4. Ảnh minh chứng các bước và kết quả
- **Ảnh chạy lệnh trên Terminal:**  
  ![Chạy server trên terminal](Picture10.png)

- **Ảnh kết quả trang Profile trên trình duyệt:**  
  ![Kết quả hiển thị trên trình duyệt](Picture11.png)

---

## 5. Kết quả cuối cùng
- **Terminal:**
  ```
  Server Bt02 đang chạy tại http://localhost:3000/
  Truy cập trang chủ để xem Họ tên và Mã sinh viên.
  ```
- **Trình duyệt Web (`http://localhost:3000`):**  
  Hiển thị thẻ hồ sơ sinh viên gồm:
  - Avatar: **CT**
  - Tiêu đề: **HỒ SƠ SINH VIÊN**
  - Họ và tên: **Cao Văn Thượng**
  - Mã sinh viên: **CDCNTT18B29**
  - Lớp: **CĐ-CNTT18B**
  - Cổng kết nối: **3000**
  - Trạng thái: **Server đang chạy ổn định**
