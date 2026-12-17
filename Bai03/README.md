# BÀI THỰC HÀNH 03: NODE.JS CƠ BẢN VÀ MONGODB

**Sinh viên thực hiện:** Cao Văn Thượng  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B29  

---

## Danh sách các bài tập & Minh chứng chi tiết:

### 1. Bài 03 / Bt03: Thao tác tập tin với module `fs` (`bai03.js`)
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt03
  node bai03.js
  ```
- **Ảnh minh chứng:**  
  ![Minh chứng Bt03](Bt03/Picture12.png)
- **Kết quả cuối cùng trên Terminal:**
  ```
  Nội dung tập tin ban đầu:
  Họ và tên: Cao Văn Thượng
  Mã sinh viên: CDCNTT18B29

  Nội dung tập tin sau cập nhật:
  Họ và tên: Cao Văn Thượng
  Mã sinh viên: CDCNTT18B29
  Lớp: CĐ-CNTT18B
  ```

---

### 2. Bài 03 / Bt04: Kết nối và thêm dữ liệu vào MongoDB (`bai04.js`)
- **Cấu hình độc lập:** Bản database riêng `qlsinhvien_bt04`, thư mục `node_modules` và `package.json` riêng.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt04
  node bai04.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Chạy lệnh trên Terminal:*  
    ![Chạy lệnh bai04.js](Bt04/Picture13.png)  
  - *Dữ liệu lưu trong MongoDB:*  
    ![Kết quả MongoDB Bt04](Bt04/Picture14.png)
- **Kết quả cuối cùng trên Terminal:**
  ```
  Danh sách sinh viên trong MongoDB:
  ┌─────────┬────────┬──────────────────┬──────┬──────┐
  │ (index) │ Mã SV  │ Họ và Tên        │ Tuổi │ Điểm │
  ├─────────┼────────┼──────────────────┼──────┼──────┤
  │ 0       │ 'SV01' │ 'Cao Văn Thượng' │ 20   │ 8.5  │
  │ 1       │ 'SV02' │ 'Trần Thị Mai'   │ 19   │ 6.8  │
  │ 2       │ 'SV03' │ 'Lê Hoàng Nam'   │ 21   │ 7.5  │
  │ 3       │ 'SV04' │ 'Phạm Minh Tuấn' │ 20   │ 5    │
  └─────────┴────────┴──────────────────┴──────┴──────┘
  ```

---

### 3. Bài 03 / Bt05: Truy vấn và cập nhật dữ liệu MongoDB (`bai05.js`)
- **Cấu hình độc lập:** Bản database riêng `qlsinhvien_bt05`, thư mục `node_modules` và `package.json` riêng.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt05
  node bai05.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Lọc sinh viên điểm >= 7 & sắp xếp giảm dần:*  
    ![Lọc sinh viên điểm >= 7](Bt05/Picture17.png)  
  - *Cập nhật điểm và kiểm tra kết quả:*  
    ![Cập nhật điểm sinh viên](Bt05/Picture18.png)
- **Kết quả cuối cùng trên Terminal:**
  ```
  Danh sách sinh viên có điểm >= 7 (sắp xếp giảm dần):
  ┌─────────┬────────┬──────────────────┬──────┬──────┐
  │ (index) │ Mã SV  │ Họ và Tên        │ Tuổi │ Điểm │
  ├─────────┼────────┼──────────────────┼──────┼──────┤
  │ 0       │ 'SV01' │ 'Cao Văn Thượng' │ 20   │ 8.5  │
  │ 1       │ 'SV03' │ 'Lê Hoàng Nam'   │ 21   │ 7.5  │
  └─────────┴────────┴──────────────────┴──────┴──────┘

  Danh sách sinh viên sau khi cập nhật:
  ┌─────────┬────────┬──────────────────┬──────┬──────┐
  │ (index) │ Mã SV  │ Họ và Tên        │ Tuổi │ Điểm │
  ├─────────┼────────┼──────────────────┼──────┼──────┤
  │ 0       │ 'SV01' │ 'Cao Văn Thượng' │ 20   │ 8.5  │
  │ 1       │ 'SV02' │ 'Trần Thị Mai'   │ 19   │ 8    │
  │ 2       │ 'SV03' │ 'Lê Hoàng Nam'   │ 21   │ 7.5  │
  │ 3       │ 'SV04' │ 'Phạm Minh Tuấn' │ 20   │ 5    │
  └─────────┴────────┴──────────────────┴──────┴──────┘
  ```

---

### 4. Bài 03 / Bt06: Module tính điểm và xếp loại (`bai06.js`, `xulyDiem.js`)
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt06
  node bai06.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Thực thi tập tin:*  
    ![Chạy bai06.js](Bt06/Picture15.png)  
  - *Bảng xếp loại học tập:*  
    ![Bảng xếp loại học tập](Bt06/Picture16.png)
- **Kết quả cuối cùng trên Terminal:**
  ```
  BẢNG TỔNG HỢP KẾT QUẢ HỌC TẬP:
  ┌─────────┬─────┬──────────────────┬────────────┬────────────┬────────────┬─────────┬──────────────┐
  │ (index) │ STT │ Họ và tên        │ Điểm Môn 1 │ Điểm Môn 2 │ Điểm Môn 3 │ Điểm TB │ Xếp loại     │
  ├─────────┼─────┼──────────────────┼────────────┼────────────┼────────────┼─────────┼──────────────┤
  │ 0       │ 1   │ 'Cao Văn Thượng' │ 8.5        │ 9          │ 8.5        │ 8.67    │ 'Giỏi'       │
  │ 1       │ 2   │ 'Trần Thị Mai'   │ 7          │ 7.5        │ 6.5        │ 7       │ 'Khá'        │
  │ 2       │ 3   │ 'Lê Hoàng Nam'   │ 5.5        │ 5          │ 5.5        │ 5.33    │ 'Trung bình' │
  │ 3       │ 4   │ 'Phạm Minh Tuấn' │ 4          │ 4.5        │ 3.5        │ 4       │ 'Yếu'        │
  └─────────┴─────┴──────────────────┴────────────┴────────────┴────────────┴─────────┴──────────────┘

  DANH SÁCH CHI TIẾT SINH VIÊN:
  - Sinh viên: Cao Văn Thượng       | Điểm TB: 8.67  | Xếp loại: Giỏi
  - Sinh viên: Trần Thị Mai         | Điểm TB: 7     | Xếp loại: Khá
  - Sinh viên: Lê Hoàng Nam         | Điểm TB: 5.33  | Xếp loại: Trung bình
  - Sinh viên: Phạm Minh Tuấn       | Điểm TB: 4     | Xếp loại: Yếu
  ```

---

### 5. Bài 03 / Bt07: Web Server cổng 3001 xử lý URL query & Điều hướng trang (`bai07.js`)
- **Giao diện & Chức năng:** Trang chủ thiết kế dạng Card CSS hiện đại, có nút click chuyển tiếp trang trực tiếp đến `/hello` và `/sum`.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt07
  node bai07.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Khởi chạy Web Server:*  
    ![Khởi chạy server bai07.js](Bt07/Picture20.png)  
  - *Giao diện trang chủ điều hướng:*  
    ![Giao diện trang chủ](Bt07/Picture21.png)  
  - *Kết quả trang Lời chào (/hello?name=Minh):*  
    ![Kết quả Lời chào](Bt07/Picture22.png)  
  - *Kết quả trang Phép tính (/sum?a=10&b=20):*  
    ![Kết quả Phép tính](Bt07/Picture23.png)  
  - *Kiểm thử lỗi thiếu tham số (/hello):*  
    ![Kiểm thử lỗi thiếu tham số](Bt07/Picture24.png)  
  - *Kiểm thử lỗi sai định dạng số (/sum?a=abc&b=20):*  
    ![Kiểm thử lỗi không phải số](Bt07/Picture25.png)
- **Kết quả cuối cùng:**
  - `http://localhost:3001/` -> Giao diện điều hướng Card, click để chuyển trang.
  - `http://localhost:3001/hello?name=Minh` -> Thẻ kết quả nổi bật `Xin chào Minh` kèm nút quay lại.
  - `http://localhost:3001/sum?a=10&b=20` -> Thẻ kết quả nổi bật `Tổng = 30` kèm nút quay lại.
  - Thiếu tham số hoặc sai định dạng: Thẻ thông báo lỗi mã 400 rõ ràng.

---

### 6. Bài 03 / Bt10: Liên kết hai Collection trong MongoDB (`bai10.js`)
- **Cấu hình độc lập:** Bản database riêng `qlsinhvien_bt10`, thư mục `node_modules` và `package.json` riêng.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt10
  node bai10.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Thực thi lệnh trên Terminal:*  
    ![Chạy lệnh bai10.js](Bt10/anh1.png)  
  - *Dữ liệu collection trong MongoDB:*  
    ![Dữ liệu MongoDB](Bt10/anh2.png)  
  - *Kết quả liên kết hai collection:*  
    ![Kết quả aggregate](Bt10/anh3.png)
- **Kết quả cuối cùng trên Terminal:**
  ```
  Danh sách sinh viên kèm tên khoa tương ứng:
  ┌─────────┬────────┬──────────────────┬─────────┬───────────────────────┐
  │ (index) │ Mã SV  │ Họ và Tên        │ Mã Khoa │ Tên Khoa              │
  ├─────────┼────────┼──────────────────┼─────────┼───────────────────────┤
  │ 0       │ 'SV01' │ 'Cao Văn Thượng' │ 'CNTT'  │ 'Công nghệ thông tin' │
  │ 1       │ 'SV02' │ 'Trần Thị Mai'   │ 'QTKD'  │ 'Quản trị kinh doanh' │
  │ 2       │ 'SV03' │ 'Lê Hoàng Nam'   │ 'CNTT'  │ 'Công nghệ thông tin' │
  │ 3       │ 'SV04' │ 'Phạm Minh Tuấn' │ 'DTVT'  │ 'Điện tử viễn thông'  │
  └─────────┴────────┴──────────────────┴─────────┴───────────────────────┘
  ```

