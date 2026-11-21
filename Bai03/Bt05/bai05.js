const { MongoClient } = require('mongodb');

// Chuỗi kết nối MongoDB
const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

// Sử dụng bản Database MongoDB riêng biệt cho Bài 05: qlsinhvien_bt05
const DB_NAME = 'qlsinhvien_bt05';
const COLLECTION_NAME = 'students';

async function main() {
    try {
        console.log("====================================================");
        console.log("   BÀI 03 - BT05: TRUY VẤN VÀ CẬP NHẬT MONGODB      ");
        console.log("   (Sử dụng bản Database riêng: " + DB_NAME + ")    ");
        console.log("====================================================\n");

        // 1. Kết nối MongoDB
        await client.connect();
        console.log("[Bước 1] Đã kết nối thành công tới MongoDB.");

        const db = client.db(DB_NAME);
        const studentsCollection = db.collection(COLLECTION_NAME);
        console.log(`[Bước 2] Sử dụng Database riêng: '${DB_NAME}', Collection: '${COLLECTION_NAME}'`);

        // Khởi tạo bản dữ liệu độc lập cho Bài 05 (giúp bài 05 có thể chạy độc lập, không phụ thuộc bài 04)
        await studentsCollection.deleteMany({});
        const initialStudents = [
            { masv: "SV01", hoten: "Nguyễn Văn Thưởng", tuoi: 20, diem: 8.5 },
            { masv: "SV02", hoten: "Trần Thị Mai", tuoi: 19, diem: 6.8 },
            { masv: "SV03", hoten: "Lê Hoàng Nam", tuoi: 21, diem: 7.5 },
            { masv: "SV04", hoten: "Phạm Minh Tuấn", tuoi: 20, diem: 5.0 }
        ];
        await studentsCollection.insertMany(initialStudents);
        console.log(" -> Đã khởi tạo bản dữ liệu riêng cho Bài 05 thành công.");

        // 2. Tìm các sinh viên có diem >= 7 bằng find() và $gte
        // 3. Sắp xếp kết quả theo điểm giảm dần bằng sort({ diem: -1 })
        console.log("\n[Bước 3] Tìm sinh viên có diem >= 7 và sắp xếp giảm dần theo điểm:");
        console.log("Query: find({ diem: { $gte: 7 } }).sort({ diem: -1 })");
        console.log("----------------------------------------------------------------------");

        const filteredStudents = await studentsCollection
            .find({ diem: { $gte: 7 } })
            .sort({ diem: -1 })
            .toArray();

        console.table(filteredStudents.map(s => ({
            "Mã SV": s.masv,
            "Họ và Tên": s.hoten,
            "Tuổi": s.tuoi,
            "Điểm": s.diem
        })));
        console.log("----------------------------------------------------------------------");

        // 4. Cập nhật điểm của một sinh viên theo masv bằng updateOne() và $set
        const maCanCapNhat = 'SV02';
        const diemMoi = 8.0;

        console.log(`\n[Bước 4] Cập nhật điểm cho sinh viên [${maCanCapNhat}] lên ${diemMoi}:`);
        console.log(`Query: updateOne({ masv: '${maCanCapNhat}' }, { $set: { diem: ${diemMoi} } })`);

        const updateResult = await studentsCollection.updateOne(
            { masv: maCanCapNhat },
            { $set: { diem: diemMoi } }
        );

        console.log(`=> Kết quả updateOne: matchedCount = ${updateResult.matchedCount}, modifiedCount = ${updateResult.modifiedCount}`);

        // 5. Hiển thị lại thông tin sau cập nhật để kiểm tra kết quả
        console.log(`\n[Bước 5] KIỂM TRA LẠI: Toàn bộ danh sách sinh viên trong '${DB_NAME}' sau cập nhật:`);
        console.log("----------------------------------------------------------------------");
        const updatedList = await studentsCollection.find({}).sort({ masv: 1 }).toArray();
        console.table(updatedList.map(s => ({
            "Mã SV": s.masv,
            "Họ và Tên": s.hoten,
            "Tuổi": s.tuoi,
            "Điểm": s.diem
        })));
        console.log("----------------------------------------------------------------------");

        const updatedStudent = await studentsCollection.findOne({ masv: maCanCapNhat });
        console.log(`\nChi tiết sinh viên vừa cập nhật:`, updatedStudent);

    } catch (error) {
        console.error("Đã xảy ra lỗi:", error);
    } finally {
        await client.close();
        console.log("\n[Bước 6] Đã đóng kết nối MongoDB an toàn.");
    }
}

main();
