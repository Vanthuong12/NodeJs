# Bài 01: Xây dựng website giới thiệu cá nhân (Express Framework)

- **Sinh viên:** Cao Văn Thượng
- **Lớp:** CĐ-CNTT18B
- **Học phần:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)
- **Repository:** `NodeJs/Bai04/Bt01`

## Yêu cầu đã hoàn thành
- Khởi tạo dự án Node.js và cài đặt **Express**.
- Xây dựng đầy đủ 5 route: `/`, `/about`, `/skills`, `/hobbies`, `/contact`.
- Thiết kế giao diện HTML/CSS hiện đại (phục vụ file tĩnh qua `express.static`), có thanh menu điều hướng.
- Xử lý đường dẫn không tồn tại trả về mã **HTTP 404**.
- Khảo sát 3 dịch vụ hosting miễn phí hỗ trợ Node.js và triển khai ứng dụng thành công.

## Cấu trúc thư mục
```text
NodeJs/Bai04/Bt01/
├── public/
│   └── style.css
├── images/
│   ├── 01-npm-init-install.png
│   ├── 02-npm-start-localhost.png
│   ├── 03-home.png
│   ├── 04-about-skills-hobbies-contact.png
│   ├── 05-404.png
│   └── 06-render-deployed.png
├── package.json
├── server.js
└── README.md
```

---

## Phần 1: Thực hiện và chạy trên máy cá nhân (`localhost`)

### Các lệnh thực hiện (PowerShell)
```powershell
cd NodeJs
mkdir Bai04\Bt01\public, Bai04\Bt01\images -Force
cd Bai04\Bt01

npm init -y
npm install express
npm pkg set scripts.start="node server.js"
npm start
```

### Ảnh chạy các bước và kết quả cuối cùng
1. **Khởi tạo dự án và cài đặt Express:**
   ![Khởi tạo và cài đặt Express](./images/01-npm-init-install.png)



   
3. **Khởi chạy server trên `localhost`:**
   ![Khởi chạy server localhost](./images/02-npm-start-localhost.png)




   
5. **Giao diện trang chủ (`/`):**
   ![Trang chủ localhost](./images/03-home.png)




   
7. **Các trang điều hướng (`/about`, `/skills`, `/hobbies`, `/contact`):**
   ![Các trang giới thiệu, kỹ năng, sở thích, liên hệ](./images/04-about-skills-hobbies-contact.png)




   
9. **Xử lý đường dẫn không tồn tại (HTTP 404):**
   ![Trang lỗi 404](./images/05-404.png)

### Kết quả đạt được
- Server chạy ổn định tại `http://localhost:3000`.
- Các route `/`, `/about`, `/skills`, `/hobbies`, `/contact` hoạt động đúng, chuyển trang mượt và đánh dấu mục đang xem.
- Khi truy cập đường dẫn không tồn tại (ví dụ `/abc`), server trả về mã **HTTP 404** kèm nút quay về trang chủ.

---

## Phần 2: Khảo sát Free Host & Triển khai ứng dụng

### Khảo sát 3 dịch vụ hosting miễn phí hỗ trợ Node.js

| Dịch vụ | Hỗ trợ Node.js / GitHub | Đặc điểm gói miễn phí | Lựa chọn |
| :--- | :--- | :--- | :--- |
| **Render** | Tốt (auto-deploy từ GitHub, hỗ trợ thư mục con) | Có Web Service miễn phí; sleep khi không có truy cập (cold start) | **Đã chọn** — dễ cấu hình |
| **Railway** | Tốt (deploy từ GitHub/CLI) | Giới hạn credit/trial theo chu kỳ | Dự phòng |
| **Fly.io** | Tốt (container/CLI) | Có thể yêu cầu thông tin thanh toán để kích hoạt | Ít phù hợp hơn |

### Cách triển khai trên Render
1. Đẩy mã nguồn `Bai04/Bt01` lên GitHub repository (`Vanthuong12/NodeJs`).
2. Đăng nhập **Render** → **New +** → **Web Service** → chọn repository GitHub.
3. Thiết lập thông số:
   - **Root Directory:** `Bai04/Bt01`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Nhấn **Create Web Service**, chờ deploy sang trạng thái **Live** và kiểm tra lại toàn bộ 5 route + trang `404`.
5. Ảnh xác nhận triển khai thành công:
   ![Ứng dụng đã triển khai trên Render](./images/06-render-deployed.png)

### Đường link ứng dụng đã triển khai thành công
- **Live URL:** `https://<ten-service-cua-ban>.onrender.com`
