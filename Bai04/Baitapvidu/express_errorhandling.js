const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  throw new Error('BROKEN'); // Express sẽ tự bắt lỗi này
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  console.log(`Ứng dụng đang chạy tại http://localhost:${port}`);
});
