
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

app.get('/skills', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'skills.html'));
});

app.get('/hobbies', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'hobbies.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Không tìm thấy trang</h1>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Website đang chạy tại http://localhost:${PORT}`);
});
