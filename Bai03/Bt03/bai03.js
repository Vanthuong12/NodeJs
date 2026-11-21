const fs = require('fs');
const path = require('path');

// Đường dẫn file thongtin.txt nằm cùng thư mục với script
const filePath = path.join(__dirname, 'thongtin.txt');

console.log("====================================================");
console.log("   BÀI 03 - BT03: THAO TÁC FILE VỚI MODULE FS       ");
console.log("====================================================\n");

// 1. Tạo tập tin thongtin.txt chứa họ tên và mã sinh viên
const thongTinBanDau = "Họ và tên: Nguyễn Văn Thưởng\nMã sinh viên: CB261018B01\n";

fs.writeFile(filePath, thongTinBanDau, 'utf8', (err) => {
    if (err) {
        return console.error("Lỗi khi tạo file:", err);
    }
    console.log("[Bước 1] Đã tạo tập tin 'thongtin.txt' thành công.");

    // 2. Đọc và hiển thị nội dung tập tin lên Terminal
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return console.error("Lỗi khi đọc file lần 1:", err);
        }
        console.log("\n[Bước 2] Nội dung file thongtin.txt vừa tạo:");
        console.log("----------------------------------------------------");
        console.log(data.trim());
        console.log("----------------------------------------------------");

        // 3. Ghi nối thêm tên lớp vào cuối tập tin bằng appendFile()
        const thongTinLop = "Lớp: CĐ-CNTT18B\n";
        fs.appendFile(filePath, thongTinLop, 'utf8', (err) => {
            if (err) {
                return console.error("Lỗi khi ghi nối nội dung:", err);
            }
            console.log("\n[Bước 3] Đã ghi nối thêm tên lớp bằng appendFile().");

            // 4. Đọc lại tập tin để chứng minh nội dung đã được cập nhật
            fs.readFile(filePath, 'utf8', (err, updatedData) => {
                if (err) {
                    return console.error("Lỗi khi đọc file lần 2:", err);
                }
                console.log("\n[Bước 4] NỘI DUNG FILE SAU KHI CẬP NHẬT (MINH CHỨNG):");
                console.log("====================================================");
                console.log(updatedData.trim());
                console.log("====================================================");
                console.log("\n=> KẾT LUẬN: Tập tin đã được tạo, cập nhật và hiển thị đầy đủ!");
            });
        });
    });
});
