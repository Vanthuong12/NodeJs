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
├── README.md             # Tài liệu tổng hợp toàn bộ bài thực hành & minh chứng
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
    ├── bai03.js
    ├── thongtin.txt
    ├── bai04.js
    ├── bai05.js
    ├── bai06.js
    ├── xulyDiem.js
    ├── bai07.js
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
    │   └── bai04.js      # Chạy trên database riêng qlsinhvien_bt04
    ├── Bt05/
    │   ├── node_modules/ # Bản MongoDB độc lập
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── README.md
    │   ├── bai05.js      # Chạy trên database riêng qlsinhvien_bt05
    │   ├── Picture2.png  # Ảnh lọc điểm >= 7
    │   ├── Picture3.png  # Ảnh cập nhật điểm sinh viên
    │   └── Picture4.png  # Ảnh kiểm tra lại dữ liệu sau cập nhật
    ├── Bt06/
    │   ├── bai06.js
    │   ├── xulyDiem.js
    │   └── README.md
    └── Bt07/
        ├── bai07.js
        └── README.md
```

---

## 📖 MÔ TẢ CÁC LỆNH VÀ KẾT QUẢ TỪNG BÀI

### 1. Bài 01: Cài đặt Node.js LTS và chạy `hello.js`
- **Thư mục:** `Bai01/`
- **Các lệnh thực hiện:**
  ```bash
  node -v
  npm -v
  node hello.js
  ```
- **Ảnh minh chứng:**  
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
- **Ảnh minh chứng:**  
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
- **Giao diện & Chức năng:** Trang chủ thiết kế dạng Card CSS hiện đại, có nút click chuyển tiếp trang trực tiếp đến `/hello` và `/sum`, kèm form nhập liệu linh hoạt.
- **Lệnh thực hiện:**
  ```bash
  cd Bai03/Bt07
  node bai07.js
  ```
- **Ảnh minh chứng giao diện:**  
  ![Giao diện Web Server Bt07](Bai03/Bt07/Picture19.png)
- **Kết quả cuối cùng khi kiểm thử:**
  - `http://localhost:3001/` -> Giao diện điều hướng Card, click để chuyển trang.
  - `http://localhost:3001/hello?name=Minh` -> Thẻ kết quả nổi bật `Xin chào Minh` kèm nút quay lại trang chủ.
  - `http://localhost:3001/sum?a=10&b=20` -> Thẻ kết quả nổi bật `Tổng = 30` kèm nút quay lại trang chủ.
  - Khi thiếu tham số hoặc sai kiểu số: Thẻ báo lỗi mã 400 rõ ràng.
