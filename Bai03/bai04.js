const { MongoClient } = require('mongodb');

// Chuỗi kết nối MongoDB đang chạy trên máy (cổng mặc định 27017)
const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

// Sử dụng bản Database MongoDB riêng biệt cho Bài 04: qlsinhvien_bt04
const DB_NAME = 'qlsinhvien_bt04';
const COLLECTION_NAME = 'students';

async function main() {
    try {
        console.log("====================================================");
        console.log("   BÀI 03 - BT04: THÊM DỮ LIỆU VÀO MONGODB           ");
        console.log("   (Sử dụng bản Database riêng: " + DB_NAME + ")    ");
        console.log("====================================================\n");

        // 1. Kết nối MongoDB đang chạy trên máy
        await client.connect();
        console.log("[Bước 1] Đã kết nối thành công đến MongoDB tại: " + uri);

        // 2. Sử dụng database qlsinhvien_bt04, collection students
        const db = client.db(DB_NAME);
        const studentsCollection = db.collection(COLLECTION_NAME);
        console.log(`[Bước 2] Sử dụng Database: '${DB_NAME}', Collection: '${COLLECTION_NAME}'`);

        // Làm sạch dữ liệu cũ trong collection của bài 4
        await studentsCollection.deleteMany({});
        console.log(" -> Đã làm sạch dữ liệu cũ trong collection.");

        // 3. Thêm ít nhất 3 sinh viên bằng insertMany()
        // Mỗi sinh viên gồm: masv, hoten, tuoi, diem
        const danhSachSinhVien = [
            {
                masv: "SV01",
                hoten: "Nguyễn Văn Thưởng",
                tuoi: 20,
                diem: 8.5
            },
            {
                masv: "SV02",
                hoten: "Trần Thị Mai",
                tuoi: 19,
                diem: 6.8
            },
            {
                masv: "SV03",
                hoten: "Lê Hoàng Nam",
                tuoi: 21,
                diem: 7.5
            },
            {
                masv: "SV04",
                hoten: "Phạm Minh Tuấn",
                tuoi: 20,
                diem: 5.0
            }
        ];

        const result = await studentsCollection.insertMany(danhSachSinhVien);
        console.log(`\n[Bước 3] Đã thêm thành công ${result.insertedCount} sinh viên bằng insertMany()!`);

        // 4. Sử dụng find() hiển thị danh sách sinh viên
        console.log(`\n[Bước 4] Danh sách sinh viên từ MongoDB (Database: '${DB_NAME}'):`);
        console.log("----------------------------------------------------------------------");
        const list = await studentsCollection.find({}).toArray();
        console.table(list.map(s => ({
            "Mã SV": s.masv,
            "Họ và Tên": s.hoten,
            "Tuổi": s.tuoi,
            "Điểm": s.diem
        })));
        console.log("----------------------------------------------------------------------");

    } catch (error) {
        console.error("Đã xảy ra lỗi:", error);
    } finally {
        // Đóng kết nối sau khi hoàn thành
        await client.close();
        console.log("\n[Bước 5] Đã đóng kết nối MongoDB an toàn.");
    }
}

main();
