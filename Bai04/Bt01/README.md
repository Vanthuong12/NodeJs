# BÀI 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN BẰNG EXPRESS

## 1. Thông tin bài tập

- **Môn học:** Node.js
- **Chủ đề:** Xây dựng web với nền tảng Express (Express Framework)
- **Tên bài:** Bài 01 – Xây dựng website giới thiệu cá nhân
- **Công nghệ sử dụng:** Node.js, Express, HTML, CSS

## 2. Mục tiêu bài tập

- Khởi tạo dự án Node.js và cài đặt Express.
- Xây dựng các Route `/`, `/about`, `/skills`, `/hobbies`, `/contact`.
- Thiết kế giao diện HTML/CSS đơn giản, có menu điều hướng.
- Xử lý đường dẫn không tồn tại bằng HTTP 404.
- Khảo sát các dịch vụ hosting miễn phí hỗ trợ Node.js.
- Triển khai website lên hosting.

## 3. Cấu trúc thư mục

```text
Bt01/
│
├── node_modules/
├── public/
│   └── style.css
│
├── views/
│   ├── index.html
│   ├── about.html
│   ├── skills.html
│   ├── hobbies.html
│   └── contact.html
│
├── app.js
├── package.json
├── package-lock.json
└── Readme.md
```

## 4. Các bước thực hiện trên máy cá nhân

### Bước 1: Khởi tạo dự án Node.js

Mở Terminal tại thư mục Bt01 và chạy lệnh:

```bash
npm init -y
```

Lệnh này tạo file `package.json` để quản lý thông tin dự án.

### Bước 2: Cài đặt Express

```bash
npm install express
```

Cài đặt thư viện Express để xây dựng ứng dụng web bằng Node.js.

### Bước 3: Xây dựng website

Tạo file `app.js` để cấu hình Express và xử lý các Route.

Tạo thư mục `views` chứa các trang HTML:

- `index.html`: Trang chủ.
- `about.html`: Trang giới thiệu.
- `skills.html`: Trang kỹ năng.
- `hobbies.html`: Trang sở thích.
- `contact.html`: Trang liên hệ.

Tạo thư mục `public` chứa file `style.css` để thiết kế giao diện website.

### Bước 4: Cấu hình lệnh chạy

Trong file `package.json`, cấu hình:

```json
"scripts": {
  "start": "node app.js"
}
```

### Bước 5: Chạy chương trình

Sử dụng lệnh:

```bash
node app.js
```

Hoặc:

```bash
npm start
```

Sau khi chạy thành công, truy cập:

http://localhost:3000

## 5. Các Route của website

| Route | Chức năng |
|---|---|
| `/` | Trang chủ |
| `/about` | Giới thiệu cá nhân |
| `/skills` | Các kỹ năng |
| `/hobbies` | Sở thích |
| `/contact` | Thông tin liên hệ |

Website có menu điều hướng giúp người dùng di chuyển giữa các trang.

### Xử lý lỗi HTTP 404

Khi người dùng truy cập đường dẫn không tồn tại, website hiển thị thông báo:

**404 - Không tìm thấy trang**

Đồng thời cung cấp liên kết quay lại trang chủ.

## 6. Kết quả chạy trên localhost

Website đã chạy thành công trên máy tính cá nhân tại:

http://localhost:3000

Các trang đã kiểm tra:

- Trang chủ hoạt động.
- Trang giới thiệu hoạt động.
- Trang kỹ năng hoạt động.
- Trang sở thích hoạt động.
- Trang liên hệ hoạt động.
- Đường dẫn không tồn tại hiển thị lỗi HTTP 404.

### Hình ảnh kết quả

**Hình 1: Giao diện trang chủ**

Chèn ảnh chụp màn hình trang chủ tại đây.

**Hình 2: Trang giới thiệu**

Chèn ảnh chụp màn hình trang About tại đây.

**Hình 3: Trang kỹ năng**

Chèn ảnh chụp màn hình trang Skills tại đây.

**Hình 4: Trang sở thích**

Chèn ảnh chụp màn hình trang Hobbies tại đây.

**Hình 5: Trang liên hệ**

Chèn ảnh chụp màn hình trang Contact tại đây.

**Hình 6: Kết quả xử lý lỗi HTTP 404**

Chèn ảnh chụp màn hình thông báo 404 tại đây.

**Hình 7: Kết quả chạy npm start**

Chèn ảnh chụp màn hình Terminal tại đây.

## 7. Khảo sát các dịch vụ hosting

### 7.1. Render

- Hỗ trợ triển khai ứng dụng Node.js và Express.
- Có gói miễn phí với giới hạn tài nguyên.
- Có thể kết nối trực tiếp với GitHub.
- Phù hợp để triển khai website Express.

Website: https://render.com/

### 7.2. Railway

- Hỗ trợ ứng dụng Node.js.
- Có công cụ triển khai từ GitHub.
- Có chính sách dùng thử hoặc tín dụng miễn phí tùy thời điểm và tài khoản.

Website: https://railway.com/

### 7.3. Vercel

- Có gói Hobby miễn phí.
- Hỗ trợ Node.js thông qua Serverless Functions.
- Phù hợp với ứng dụng web và API được thiết kế theo mô hình serverless.
- Cần điều chỉnh cấu trúc nếu muốn triển khai Express theo cách thông thường.

Website: https://vercel.com/

### 7.4. Dịch vụ được lựa chọn

Lựa chọn Render để triển khai website vì hỗ trợ ứng dụng Node.js và Express, đồng thời có thể kết nối trực tiếp với repository GitHub.

## 8. Triển khai website lên Render

1. Truy cập https://render.com/
2. Đăng ký hoặc đăng nhập tài khoản.
3. Kết nối tài khoản GitHub.
4. Chọn New và tạo Web Service.
5. Chọn repository chứa mã nguồn website.
6. Cấu hình:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
7. Nhấn Deploy Web Service.
8. Chờ quá trình triển khai hoàn tất.
9. Mở đường link website do Render cung cấp để kiểm tra.

### Kết quả triển khai

- **Hosting:** Render
- **Link website:** Bổ sung đường link Render sau khi triển khai thành công.
- **Ảnh triển khai:** Chèn ảnh website chạy thành công trên Render tại đây.

## 9. Kết luận

Qua bài thực hành, em đã biết cách khởi tạo dự án Node.js, cài đặt Express, xây dựng các Route, thiết kế giao diện HTML/CSS, xử lý lỗi HTTP 404 và tìm hiểu cách triển khai ứng dụng lên dịch vụ hosting.

Bài tập giúp em hiểu rõ hơn về cách xây dựng một website cơ bản bằng Express Framework.