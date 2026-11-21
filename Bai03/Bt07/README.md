# BÀI THỰC HÀNH 03 - BT07: WEB SERVER XỬ LÝ QUERY PARAMETERS

## 1. Thông tin sinh viên
- **Họ và tên:** Cao Văn Thượng
- **Mã sinh viên:** CDCNTT18B29
- **Lớp:** CĐ-CNTT18B

---

## 2. Yêu cầu bài thực hành
- Tạo tập tin `bai07.js`:
  - Sử dụng module `http` và đối tượng `URL`.
  - Tạo Web Server tại cổng `3001`.
  - Khi truy cập `/hello?name=Minh`, hiển thị `Xin chào Minh`.
  - Khi truy cập `/sum?a=10&b=20`, hiển thị `Tổng = 30`.
  - Trả về thông báo lỗi nếu thiếu tham số hoặc giá trị không hợp lệ.

---

## 3. Các lệnh thực hiện
1. **Di chuyển vào thư mục bài tập:**
   ```bash
   cd Bai03/Bt07
   ```
2. **Khởi chạy Web Server:**
   ```bash
   node bai07.js
   ```
3. **Mở trình duyệt hoặc dùng curl kiểm thử các endpoint:**
   - **Test 1 - Chào hỏi:**
     ```
     http://localhost:3001/hello?name=Minh
     ```
   - **Test 2 - Tính tổng:**
     ```
     http://localhost:3001/sum?a=10&b=20
     ```
   - **Test 3 - Lỗi thiếu tham số:**
     ```
     http://localhost:3001/hello
     ```
   - **Test 4 - Lỗi tham số không phải là số:**
     ```
     http://localhost:3001/sum?a=abc&b=20
     ```

---

## 4. Kết quả cuối cùng
- **Truy cập `/hello?name=Minh`:**
  ```
  Xin chào Minh
  ```
- **Truy cập `/sum?a=10&b=20`:**
  ```
  Tổng = 30
  ```
- **Truy cập `/hello` (thiếu tham số):**
  ```
  HTTP 400 Bad Request
  Lỗi: Vui lòng cung cấp tham số "name". Ví dụ: /hello?name=Minh
  ```
- **Truy cập `/sum?a=abc&b=20` (giá trị không hợp lệ):**
  ```
  HTTP 400 Bad Request
  Lỗi: Tham số "a" và "b" phải là giá trị số hợp lệ. Ví dụ: /sum?a=10&b=20
  ```
