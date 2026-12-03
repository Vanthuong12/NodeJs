const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ file tĩnh từ thư mục public (bao gồm public/css/styles.css)
app.use(express.static(path.join(__dirname, 'public')));

function renderPage({ title, pageHeading, contentHtml, statusCode = 200 }) {
  return `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Express App</title>
  <link rel="stylesheet" href="/css/styles.css" />
</head>
<body>
  <header>
    <nav>
      <a class="brand" href="/">ExpressDemo</a>
      <ul class="nav-links">
        <li><a href="/">Trang chủ</a></li>
        <li><a href="/about">Giới thiệu</a></li>
        <li><a href="/skills">Kỹ năng</a></li>
        <li><a href="/hobbies">Sở thích</a></li>
        <li><a href="/contact">Liên hệ</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section class="card">
      <h1>${pageHeading}</h1>
      ${contentHtml}
    </section>
  </main>

  <footer>
    Bài 4 - Xây dựng web với Express Framework (Node.js)
  </footer>
</body>
</html>
  `;
}

app.get('/', (req, res) => {
  res.status(200).send(
    renderPage({
      title: 'Trang chủ',
      pageHeading: 'Xin chào! Chào mừng đến với ứng dụng Express',
      contentHtml: `
        <span class="badge">Node.js + Express</span>
        <p>Đây là trang chủ được xây dựng bằng Express Framework.</p>
        <p>Sử dụng thanh điều hướng phía trên để truy cập các route <strong>/</strong>, <strong>/about</strong>, <strong>/skills</strong>, <strong>/hobbies</strong>, <strong>/contact</strong> hoặc thử một đường dẫn lạ để kiểm tra trang <strong>404</strong>.</p>
      `
    })
  );
});

app.get('/about', (req, res) => {
  res.status(200).send(
    renderPage({
      title: 'Giới thiệu',
      pageHeading: 'Giới thiệu bản thân',
      contentHtml: `
        <p>Tôi là sinh viên đang học phát triển phần mềm và quản trị cơ sở dữ liệu.</p>
        <p>Ứng dụng thực hành tạo server, định tuyến, phục vụ file tĩnh và xử lý mã lỗi HTTP 404 bằng Express.</p>
      `
    })
  );
});

app.get('/skills', (req, res) => {
  res.status(200).send(
    renderPage({
      title: 'Kỹ năng',
      pageHeading: 'Kỹ năng chuyên môn',
      contentHtml: `
        <ul class="styled-list">
          <li><strong>Backend:</strong> Node.js, Express Framework</li>
          <li><strong>Frontend cơ bản:</strong> HTML5, CSS3, JavaScript</li>
          <li><strong>Cơ sở dữ liệu:</strong> SQL Server (T-SQL, Stored Procedure, View, Function)</li>
          <li><strong>Công cụ:</strong> Git, GitHub, Terminal / CLI</li>
        </ul>
      `
    })
  );
});

app.get('/hobbies', (req, res) => {
  res.status(200).send(
    renderPage({
      title: 'Sở thích',
      pageHeading: 'Sở thích cá nhân',
      contentHtml: `
        <ul class="styled-list">
          <li>Lập trình và giải bài tập thuật toán</li>
          <li>Tìm hiểu cấu trúc dự án web và công cụ phát triển</li>
          <li>Nghe nhạc và thư giãn sau giờ học</li>
        </ul>
      `
    })
  );
});

app.get('/contact', (req, res) => {
  res.status(200).send(
    renderPage({
      title: 'Liên hệ',
      pageHeading: 'Thông tin liên hệ',
      contentHtml: `
        <p>Thông tin liên hệ và mã nguồn dự án:</p>
        <ul class="styled-list">
          <li><strong>Email:</strong> sinhvien.example@gmail.com</li>
          <li><strong>GitHub:</strong> https://github.com/your-username/NodeJS</li>
        </ul>
      `
    })
  );
});

// Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).send(
    renderPage({
      title: '404 - Không tìm thấy trang',
      pageHeading: 'Không tìm thấy trang yêu cầu',
      statusCode: 404,
      contentHtml: `
        <div class="error-code">404</div>
        <p>Đường dẫn <strong>${req.originalUrl}</strong> không tồn tại.</p>
        <a class="btn-home" href="/">Quay về Trang chủ</a>
      `
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});