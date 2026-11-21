# BÀI TẬP THỰC HÀNH NODE.JS & MONGODB

**Họ và tên:** Nguyễn Văn Thưởng  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CB261018B01  
**Môn học:** Lập trình Node.js  

---

## CẤU TRÚC THƯ MỤC DỰ ÁN

```
VanThuong/
├── package.json          # Quản lý dependencies (mongodb, etc.)
├── README.md             # Tài liệu tổng hợp toàn bộ bài thực hành
├── Bai01/                # Cài đặt và làm quen Node.js LTS
│   ├── hello.js
│   └── README.md
├── Bai02/                # Tạo HTTP Server với Node.js thuần
│   ├── Bt01/
│   │   ├── server.js     # Trả về HTML chứa tên sinh viên (port 3000)
│   │   └── README.md
│   └── Bt02/
│       ├── server.js     # Trả về HTML chứa Họ tên & MSSV (port 3000)
│       └── README.md
└── Bai03/                # Thao tác file, MongoDB, Module và Web Server
    ├── package.json
    ├── README.md
    ├── bai03.js          # Thao tác file thongtin.txt bằng module fs
    ├── thongtin.txt
    ├── bai04.js          # Thêm sinh viên vào MongoDB (qlsinhvien/students)
    ├── bai05.js          # Lọc điểm >= 7, sắp xếp và cập nhật điểm MongoDB
    ├── bai06.js          # Tính ĐTB và xếp loại học lực
    ├── xulyDiem.js       # Module xuất các hàm tính điểm và xếp loại
    ├── bai07.js          # HTTP Server tại port 3001 xử lý URL query params
    ├── Bt03/
    │   ├── bai03.js
    │   └── thongtin.txt
    ├── Bt04/
    │   └── bai04.js
    ├── Bt05/
    │   └── bai05.js
    ├── Bt06/
    │   ├── bai06.js
    │   └── xulyDiem.js
    └── Bt07/
        └── bai07.js
```

---

## HƯỚNG DẪN CÀI ĐẶT VÀ CHẠY TỪNG BÀI

### 1. Cài đặt thư viện cần thiết
Tại thư mục gốc `VanThuong/`:
```bash
npm install
```

### 2. Chạy Bài 01:
```bash
cd Bai01
node hello.js
```

### 3. Chạy Bài 02:
- **Bài 02 - Bt01:**
  ```bash
  cd Bai02/Bt01
  node server.js
  # Mở trình duyệt truy cập: http://localhost:3000
  ```
- **Bài 02 - Bt02:**
  ```bash
  cd Bai02/Bt02
  node server.js
  # Mở trình duyệt truy cập: http://localhost:3000
  ```

### 4. Chạy Bài 03:
- **Bài 03 - Bt03 (Module fs):**
  ```bash
  node Bai03/bai03.js
  ```
- **Bài 03 - Bt04 (Thêm dữ liệu MongoDB):**
  ```bash
  node Bai03/bai04.js
  ```
- **Bài 03 - Bt05 (Truy vấn & cập nhật MongoDB):**
  ```bash
  node Bai03/bai05.js
  ```
- **Bài 03 - Bt06 (Xử lý điểm & Xếp loại):**
  ```bash
  node Bai03/bai06.js
  ```
- **Bài 03 - Bt07 (Web Server cổng 3001):**
  ```bash
  node Bai03/bai07.js
  # Truy cập:
  # http://localhost:3001/hello?name=Minh
  # http://localhost:3001/sum?a=10&b=20
  ```

---

## HƯỚNG DẪN ĐẨY LÊN GITHUB

1. Khởi tạo Git repository (nếu chưa có):
   ```bash
   git init
   git add .
   git commit -m "Nop bai thuc hanh Node.js - Nguyen Van Thuong"
   ```
2. Tạo repository mới trên GitHub (ví dụ: `NodeJS-VanThuong`).
3. Liên kết và đẩy mã nguồn lên:
   ```bash
   git remote add origin <URL_REPOSITORY_CUA_BAN>
   git branch -M main
   git push -u origin main
   ```
