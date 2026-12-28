const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const navItems = [
  { href: '/', label: 'Trang chủ' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/skills', label: 'Kỹ năng' },
  { href: '/hobbies', label: 'Sở thích' },
  { href: '/contact', label: 'Liên hệ' },
];

function renderPage({ title, activePath, badge, heading, bodyHtml }) {
  const navHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}" class="${item.href === activePath ? 'active' : ''}">${item.label}</a>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Cao Văn Thượng</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header>
    <nav>
      <a href="/" class="brand">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>Cao Văn Thượng</span>
      </a>
      <div class="links">${navHtml}</div>
    </nav>
  </header>
  <main>
    <section class="hero-card">
      ${badge ? `<span class="badge">${badge}</span>` : ''}
      <h1>${heading}</h1>
      ${bodyHtml}
    </section>
  </main>
  <footer>
    <span>Bài 4 · Bt01 — Express Framework</span>
    <span>Node.js &amp; Express Portfolio</span>
  </footer>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(
    renderPage({
      title: 'Trang chủ',
      activePath: '/',
      badge: 'Sinh viên CNTT',
      heading: 'Xin chào, mình là Cao Văn Thượng',
      bodyHtml: `
        <p class="lead">
          Website giới thiệu cá nhân xây dựng bằng Node.js và Express — tối ưu bố cục rõ ràng,
          điều hướng nhanh giữa hồ sơ, kỹ năng, sở thích và kênh liên hệ.
        </p>
        <div class="actions">
          <a class="btn btn-primary" href="/about">Xem giới thiệu</a>
          <a class="btn btn-ghost" href="/contact">Liên hệ</a>
        </div>
        <div class="grid">
          <div class="tile">
            <h2>Backend &amp; API</h2>
            <p>Node.js, Express routing, static middleware, thao tác File System.</p>
          </div>
          <div class="tile">
            <h2>Database</h2>
            <p>Thiết kế và truy vấn dữ liệu với SQL Server.</p>
          </div>
          <div class="tile">
            <h2>Triển khai</h2>
            <p>Quản lý mã nguồn Git/GitHub và đưa ứng dụng lên cloud hosting.</p>
          </div>
        </div>
      `,
    })
  );
});

app.get('/about', (req, res) => {
  res.send(
    renderPage({
      title: 'Giới thiệu',
      activePath: '/about',
      badge: 'Hồ sơ cá nhân',
      heading: 'Giới thiệu bản thân',
      bodyHtml: `
        <p class="lead">Sinh viên ngành Công nghệ thông tin, tập trung vào xây dựng sản phẩm web gọn gàng và dễ bảo trì.</p>
        <ul class="info-list">
          <li><strong>Họ và tên</strong><span>Cao Văn Thượng</span></li>
          <li><strong>Vai trò</strong><span>Sinh viên CNTT</span></li>
          <li><strong>Định hướng</strong><span>Backend Node.js / Express &amp; ứng dụng di động</span></li>
        </ul>
      `,
    })
  );
});

app.get('/skills', (req, res) => {
  res.send(
    renderPage({
      title: 'Kỹ năng',
      activePath: '/skills',
      badge: 'Tech Stack',
      heading: 'Kỹ năng chuyên môn',
      bodyHtml: `
        <p class="lead">Các công nghệ và công cụ thường dùng trong học tập và làm đồ án.</p>
        <div class="grid">
          <div class="tile">
            <h2>Node.js &amp; Express</h2>
            <p>Xây dựng server, route, phục vụ file tĩnh và xử lý lỗi HTTP.</p>
          </div>
          <div class="tile">
            <h2>Frontend cơ bản</h2>
            <p>HTML5 ngữ nghĩa, CSS3 hiện đại, responsive và JavaScript ES6+.</p>
          </div>
          <div class="tile">
            <h2>Cơ sở dữ liệu</h2>
            <p>SQL Server, chuẩn hóa bảng và tối ưu câu truy vấn.</p>
          </div>
          <div class="tile">
            <h2>Git &amp; Cloud</h2>
            <p>Quản lý nhánh trên GitHub, viết README và deploy dịch vụ web.</p>
          </div>
        </div>
      `,
    })
  );
});

app.get('/hobbies', (req, res) => {
  res.send(
    renderPage({
      title: 'Sở thích',
      activePath: '/hobbies',
      badge: 'Đời sống',
      heading: 'Sở thích cá nhân',
      bodyHtml: `
        <p class="lead">Những hoạt động giúp cân bằng nhịp học tập và giữ tư duy sáng tạo.</p>
        <div class="grid">
          <div class="tile">
            <h2>Mini Project</h2>
            <p>Thử nghiệm component, giao diện và luồng API mới.</p>
          </div>
          <div class="tile">
            <h2>Đọc tài liệu</h2>
            <p>Tìm hiểu cách hệ thống vận hành và tối ưu hiệu năng.</p>
          </div>
          <div class="tile">
            <h2>Thư giãn</h2>
            <p>Nghe nhạc và nghỉ ngơi sau các buổi code dài.</p>
          </div>
        </div>
      `,
    })
  );
});

app.get('/contact', (req, res) => {
  res.send(
    renderPage({
      title: 'Liên hệ',
      activePath: '/contact',
      badge: 'Kết nối',
      heading: 'Thông tin liên hệ',
      bodyHtml: `
        <p class="lead">Kết nối qua GitHub hoặc cập nhật địa chỉ email học tập của bạn.</p>
        <ul class="info-list">
          <li>
            <strong>GitHub</strong>
            <a href="https://github.com/Vanthuong12" target="_blank" rel="noreferrer">github.com/Vanthuong12</a>
          </li>
          <li>
            <strong>Email</strong>
            <span>cập nhật email liên hệ của bạn</span>
          </li>
        </ul>
      `,
    })
  );
});

app.use((req, res) => {
  res.status(404).send(
    renderPage({
      title: '404 - Không tìm thấy trang',
      activePath: '',
      badge: 'HTTP 404',
      heading: '404 — Đường dẫn không tồn tại',
      bodyHtml: `
        <p class="lead">Không tìm thấy tài nguyên cho đường dẫn <code>${req.originalUrl}</code>.</p>
        <div class="actions">
          <a class="btn btn-primary" href="/">Quay về trang chủ</a>
        </div>
      `,
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});