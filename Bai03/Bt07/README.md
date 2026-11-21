# BÀI THỰC HÀNH 03 - BT07: WEB SERVER XỬ LÝ QUERY PARAMETERS & ĐIỀU HƯỚNG

## 1. Thông tin sinh viên
- **Họ và tên:** Cao Văn Thượng
- **Mã sinh viên:** CDCNTT18B29
- **Lớp:** CĐ-CNTT18B

---

## 2. Yêu cầu bài thực hành
- Tạo tập tin `bai07.js`:
  - Sử dụng module `http` và đối tượng `URL`.
  - Tạo Web Server tại cổng `3001`.
  - Trang chủ (`/`): Giao diện hiện đại có các nút và liên kết click chuyển tiếp trang trực tiếp đến `/hello` và `/sum`, kèm form nhập liệu linh hoạt.
  - Khi truy cập `/hello?name=Minh`: Hiển thị giao diện thẻ Card có `Xin chào Minh` và nút quay về trang chủ.
  - Khi truy cập `/sum?a=10&b=20`: Hiển thị giao diện thẻ Card có `Tổng = 30` và nút quay về trang chủ.
  - Trả về thông báo lỗi định dạng thẻ Card (mã HTTP 400) nếu thiếu tham số hoặc giá trị không hợp lệ.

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
3. **Mở trình duyệt web truy cập trang chủ:**
   ```
   http://localhost:3001/
   ```

---

## 4. Ảnh minh chứng giao diện và kết quả
![Giao diện Web Server Bài 07](Picture19.png)

---

## 5. Các tính năng tương tác trên trang Web:
- **Click chuyển tiếp trang:**
  - Nút **"Chuyển tiếp: Xin chào Minh →"** dẫn trực tiếp đến `/hello?name=Minh`.
  - Nút **"Chuyển tiếp: Tổng = 30 →"** dẫn trực tiếp đến `/sum?a=10&b=20`.
  - Các liên kết nhanh dưới chân trang: Chào Cao Văn Thượng, Chào Minh, Tổng 10 + 20, v.v.
- **Form nhập liệu:**
  - Nhập tên bất kỳ và bấm **"Gửi lời chào"** để chuyển đến trang chào cá nhân hóa.
  - Nhập 2 số `a` và `b` rồi bấm **"Tính tổng"** để thực hiện phép tính.
- **Nút quay về:** Tất cả các trang kết quả và trang lỗi đều có nút **"← Quay lại trang chủ"**.

---

## 5. Kết quả kiểm thử các trường hợp
- **Trang chủ (`http://localhost:3001/`):** Giao diện điều hướng Card hiện đại, hỗ trợ click chuyển tiếp.
- **Truy cập `/hello?name=Minh`:** Hiển thị thẻ màu xanh lá nổi bật với dòng chữ **Xin chào Minh**.
- **Truy cập `/sum?a=10&b=20`:** Hiển thị thẻ màu xanh lá nổi bật với dòng chữ **Tổng = 30** (chi tiết `10 + 20 = 30`).
- **Truy cập `/hello` (thiếu tham số):** Thẻ màu đỏ báo lỗi HTTP 400: *Vui lòng cung cấp tham số name trên URL*.
- **Truy cập `/sum?a=abc&b=20` (sai kiểu):** Thẻ màu đỏ báo lỗi HTTP 400: *Tham số a và b phải là giá trị số*.
