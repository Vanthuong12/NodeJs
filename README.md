# BÀI TẬP THỰC HÀNH NODE.JS & MONGODB

**Họ và tên:** Cao Văn Thượng  
**Mã sinh viên:** CDCNTT18B29  
**Lớp:** CĐ-CNTT18B  
**Môn học:** Lập trình Node.js  

---

## 📁 CẤU TRÚC THƯ MỤC DỰ ÁN

```
VanThuong/
├── package.json          # Quản lý dependencies chung
├── README.md             # Tài liệu tổng hợp toàn bộ bài thực hành & minh chứng hình ảnh
├── .gitignore
├── Bai01/                # Cài đặt và làm quen Node.js LTS
│   ├── hello.js
│   ├── README.md
│   └── Picture7.png      # Ảnh minh chứng chạy lệnh Node.js & npm
├── Bai02/                # Tạo HTTP Server với Node.js thuần
│   ├── Bt01/
│   │   ├── server.js     # Trả về HTML chứa tên sinh viên (port 3000)
│   │   ├── README.md
│   │   ├── Picture8.png  # Ảnh chạy server cổng 3000 trên Terminal
│   │   └── Picture9.png  # Ảnh trang web hiển thị tên sinh viên
│   └── Bt02/
│       ├── server.js     # Trả về HTML chứa Họ tên & MSSV (port 3000)
│       ├── README.md
│       ├── Picture10.png # Ảnh chạy server cổng 3000 trên Terminal
│       └── Picture11.png # Ảnh trang web hiển thị profile sinh viên
└── Bai03/                # Thao tác file, MongoDB, Module và Web Server
    ├── README.md
    ├── Bt03/
    │   ├── bai03.js
    │   ├── thongtin.txt
    │   ├── README.md
    │   └── Picture12.png # Ảnh minh chứng nội dung tập tin sau cập nhật
    ├── Bt04/
    │   ├── node_modules/ # Bản MongoDB độc lập
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── README.md
    │   ├── bai04.js      # Chạy trên database riêng qlsinhvien_bt04
    │   ├── Picture13.png # Ảnh chạy lệnh bai04.js trên Terminal
    │   └── Picture14.png # Ảnh kết quả dữ liệu lưu trong MongoDB
    ├── Bt05/
    │   ├── node_modules/ # Bản MongoDB độc lập
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── README.md
    │   ├── bai05.js      # Chạy trên database riêng qlsinhvien_bt05
    │   ├── Picture17.png # Ảnh lọc điểm >= 7 và sắp xếp giảm dần
    │   └── Picture18.png # Ảnh cập nhật điểm sinh viên và kiểm tra
    ├── Bt06/
    │   ├── bai06.js
    │   ├── xulyDiem.js
    │   ├── README.md
    │   ├── Picture15.png # Ảnh chạy lệnh bai06.js trên Terminal
    │   └── Picture16.png # Ảnh bảng xếp loại học tập
    └── Bt07/
        ├── bai07.js
        ├── README.md
        ├── Picture20.png # Ảnh chạy server bai07.js trên Terminal
        ├── Picture21.png # Ảnh giao diện trang chủ điều hướng
        ├── Picture22.png # Ảnh kết quả trang Lời chào (/hello?name=Minh)
        ├── Picture23.png # Ảnh kết quả trang Phép tính (/sum?a=10&b=20)
        ├── Picture24.png # Ảnh kiểm thử lỗi thiếu tham số (/hello)
        └── Picture25.png # Ảnh kiểm thử lỗi không phải số (/sum?a=abc&b=20)
    └── Bt10/
        ├── node_modules/ # Bản MongoDB độc lập
        ├── package.json
        ├── package-lock.json
        ├── README.md
        ├── bai10.js      # Chạy trên database riêng qlsinhvien_bt10 (aggregate & $lookup)
        ├── anh1.png      # Ảnh thực thi lệnh bai10.js trên Terminal
        ├── anh2.png      # Ảnh dữ liệu collection trong MongoDB
        └── anh3.png      # Ảnh kết quả liên kết hai collection
```

---

## 📖 MÔ TẢ CÁC LỆNH, ẢNH MINH CHỨNG & KẾT QUẢ TỪNG BÀI

### 1. Bài 01: Cài đặt Node.js LTS và chạy `hello.js`
- **Thư mục:** `Bai01/`
- **Các lệnh thực hiện:**
  ```bash
  node -v
  npm -v
  node hello.js
  ```
- **Ảnh minh chứng các bước:**  
  ![Minh chứng Bài 01](Bai01/Picture7.png)
- **Kết quả cuối cùng trên Terminal:**
  ```
  Xin chào! Tôi là: Cao Văn Thượng
  Mã sinh viên: CDCNTT18B29
  Lớp: CĐ-CNTT18B
  Phiên bản Node.js: v26.13.0
  ```

---

### 2. Bài 02 / Bt01: HTTP Server trả về tên sinh viên
- **Thư mục:** `Bai02/Bt01/`
- **Lệnh thực hiện:**
  ```bash
  cd Bai02/Bt01
  node server.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Chạy server trên Terminal:*  
    ![Chạy server Bt01](Bai02/Bt01/Picture8.png)
  - *Giao diện trình duyệt `http://localhost:3000`:*  
    ![Kết quả trình duyệt Bt01](Bai02/Bt01/Picture9.png)
- **Kết quả cuối cùng:** Trình duyệt hiển thị HTML chứa tên sinh viên: **Cao Văn Thượng**.

---

### 3. Bài 02 / Bt02: HTTP Server trả về Họ tên & Mã sinh viên
- **Thư mục:** `Bai02/Bt02/`
- **Lệnh thực hiện:**
  ```bash
  cd Bai02/Bt02
  node server.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Chạy server trên Terminal:*  
    ![Chạy server Bt02](Bai02/Bt02/Picture10.png)
  - *Giao diện trình duyệt `http://localhost:3000`:*  
    ![Kết quả trình duyệt Bt02](Bai02/Bt02/Picture11.png)
- **Kết quả cuối cùng:** Giao diện hồ sơ sinh viên hiển thị đầy đủ:
  - **Họ và tên:** Cao Văn Thượng
  - **Mã sinh viên:** CDCNTT18B29
  - **Lớp:** CĐ-CNTT18B

---

### 4. Bài 03 / Bt03: Thao tác file bằng module `fs` (`bai03.js`)
- **Thư mục:** `Bai03/Bt03/`
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt03
  node bai03.js
  ```
- **Ảnh minh chứng:**  
  ![Minh chứng Bt03](Bai03/Bt03/Picture12.png)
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

### 5. Bài 03 / Bt04: Kết nối MongoDB và thêm sinh viên (`bai04.js`)
- **Thư mục:** `Bai03/Bt04/`
- **Cấu hình độc lập:** Bản database riêng `qlsinhvien_bt04`, `node_modules` riêng.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt04
  node bai04.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Chạy lệnh trên Terminal:*  
    ![Chạy lệnh Bt04](Bai03/Bt04/Picture13.png)  
  - *Dữ liệu MongoDB lưu trữ:*  
    ![Kết quả MongoDB Bt04](Bai03/Bt04/Picture14.png)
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

### 6. Bài 03 / Bt05: Truy vấn và cập nhật dữ liệu MongoDB (`bai05.js`)
- **Thư mục:** `Bai03/Bt05/`
- **Cấu hình độc lập:** Bản database riêng `qlsinhvien_bt05`, `node_modules` riêng.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt05
  node bai05.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Lọc sinh viên điểm >= 7 & sắp xếp giảm dần:*  
    ![Lọc sinh viên](Bai03/Bt05/Picture17.png)  
  - *Cập nhật điểm và kiểm tra kết quả:*  
    ![Cập nhật điểm](Bai03/Bt05/Picture18.png)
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

### 7. Bài 03 / Bt06: Module tính điểm và xếp loại học tập
- **Thư mục:** `Bai03/Bt06/`
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt06
  node bai06.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Thực thi lệnh:*  
    ![Chạy bai06.js](Bai03/Bt06/Picture15.png)  
  - *Bảng xếp loại:*  
    ![Bảng xếp loại](Bai03/Bt06/Picture16.png)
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

### 8. Bài 03 / Bt07: Web Server cổng 3001 xử lý URL Query Parameters & Điều hướng
- **Thư mục:** `Bai03/Bt07/`
- **Giao diện & Chức năng:** Trang chủ thiết kế dạng Card CSS hiện đại, có 2 thẻ định danh hỗ trợ click chuyển tiếp trang trực tiếp đến `/hello` và `/sum`.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt07
  node bai07.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Khởi chạy Web Server:*  
    ![Khởi chạy server bai07.js](Bai03/Bt07/Picture20.png)  
  - *Giao diện trang chủ điều hướng:*  
    ![Giao diện trang chủ Bt07](Bai03/Bt07/Picture21.png)  
  - *Kết quả trang Lời chào (/hello?name=Minh):*  
    ![Kết quả Lời chào Bt07](Bai03/Bt07/Picture22.png)  
  - *Kết quả trang Phép tính (/sum?a=10&b=20):*  
    ![Kết quả Phép tính Bt07](Bai03/Bt07/Picture23.png)  
  - *Kiểm thử lỗi thiếu tham số (/hello):*  
    ![Kiểm thử lỗi thiếu tham số Bt07](Bai03/Bt07/Picture24.png)  
  - *Kiểm thử lỗi không phải số (/sum?a=abc&b=20):*  
    ![Kiểm thử lỗi không phải số Bt07](Bai03/Bt07/Picture25.png)
- **Kết quả cuối cùng khi kiểm thử:**
  - `http://localhost:3001/` -> Giao diện điều hướng Card, click chuyển tiếp trang.
  - `http://localhost:3001/hello?name=Minh` -> Thẻ kết quả nổi bật `Xin chào Minh` kèm nút quay lại trang chủ.
  - `http://localhost:3001/sum?a=10&b=20` -> Thẻ kết quả nổi bật `Tổng = 30` kèm nút quay lại trang chủ.
  - Khi thiếu tham số hoặc sai kiểu số: Thẻ báo lỗi mã 400 rõ ràng.

---

### 9. Bài 03 / Bt10: Liên kết hai Collection trong MongoDB ($lookup)
- **Thư mục:** `Bai03/Bt10/`
- **Cấu hình độc lập:** Bản database riêng `qlsinhvien_bt10`, `node_modules` riêng.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt10
  node bai10.js
  ```
- **Ảnh minh chứng các bước:**  
  - *Thực thi lệnh trên Terminal:*  
    ![Chạy lệnh bai10.js](Bai03/Bt10/anh1.png)  
  - *Dữ liệu collection trong MongoDB:*  
    ![Dữ liệu MongoDB](Bai03/Bt10/anh2.png)  
  - *Kết quả liên kết hai collection:*  
    ![Kết quả aggregate](Bai03/Bt10/anh3.png)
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

---

## 🚀 HƯỚNG DẪN NỘP BÀI LÊN GITHUB

Toàn bộ dự án đã được khởi tạo và commit đầy đủ:
```bash
git remote add origin <URL_REPOSITORY_GITHUB_CỦA_BẠN>
git branch -M main
git push -u origin main
```
