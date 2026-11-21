const http = require('http');
const { URL } = require('url');

const hostname = 'localhost';
const port = 3001;

// Tạo Web Server tại cổng 3001 sử dụng module http và đối tượng URL
const server = http.createServer((req, res) => {
    // Tránh lỗi khi request không có host header
    const baseUrl = `http://${req.headers.host || `${hostname}:${port}`}`;
    const myUrl = new URL(req.url, baseUrl);

    const pathname = myUrl.pathname;
    const searchParams = myUrl.searchParams;

    // Thiết lập Header trả về dạng văn bản UTF-8
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    // 1. Endpoint /hello?name=...
    if (pathname === '/hello') {
        const name = searchParams.get('name');

        if (!name || name.trim() === '') {
            res.statusCode = 400;
            return res.end('Lỗi: Vui lòng cung cấp tham số "name". Ví dụ: /hello?name=Minh');
        }

        res.statusCode = 200;
        return res.end(`Xin chào ${name.trim()}`);
    }

    // 2. Endpoint /sum?a=...&b=...
    if (pathname === '/sum') {
        const aParam = searchParams.get('a');
        const bParam = searchParams.get('b');

        // Kiểm tra xem có thiếu tham số không
        if (aParam === null || bParam === null || aParam.trim() === '' || bParam.trim() === '') {
            res.statusCode = 400;
            return res.end('Lỗi: Thiếu tham số "a" hoặc "b". Ví dụ hợp lệ: /sum?a=10&b=20');
        }

        // Ép kiểu sang số
        const a = Number(aParam);
        const b = Number(bParam);

        // Kiểm tra xem giá trị có hợp lệ (phải là số) hay không
        if (isNaN(a) || isNaN(b)) {
            res.statusCode = 400;
            return res.end('Lỗi: Tham số "a" và "b" phải là giá trị số hợp lệ. Ví dụ: /sum?a=10&b=20');
        }

        const tong = a + b;
        res.statusCode = 200;
        return res.end(`Tổng = ${tong}`);
    }

    // 3. Trang chủ /
    if (pathname === '/' || pathname === '') {
        res.statusCode = 200;
        return res.end(
            '=== WEB SERVER BÀI 07 (CỔNG 3001) ===\n' +
            'Hướng dẫn sử dụng:\n' +
            '1. Lời chào:  http://localhost:3001/hello?name=Minh\n' +
            '2. Phép tính: http://localhost:3001/sum?a=10&b=20\n' +
            '3. Báo lỗi khi thiếu tham số: http://localhost:3001/sum?a=10\n'
        );
    }

    // 4. Các đường dẫn không tồn tại
    res.statusCode = 404;
    res.end('Lỗi 404: Đường dẫn không tồn tại trên hệ thống.');
});

// Khởi chạy server tại cổng 3001
server.listen(port, hostname, () => {
    console.log(`=======================================================`);
    console.log(`Web Server Bài 07 đang chạy tại: http://${hostname}:${port}/`);
    console.log(`Các endpoint thử nghiệm:`);
    console.log(`  - Chào hỏi: http://${hostname}:${port}/hello?name=Minh`);
    console.log(`  - Tính tổng: http://${hostname}:${port}/sum?a=10&b=20`);
    console.log(`Nhấn Ctrl + C để dừng server.`);
    console.log(`=======================================================`);
});
