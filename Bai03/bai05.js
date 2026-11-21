const { MongoClient } = require('mongodb');

// Chuỗi kết nối MongoDB
const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function main() {
    try {
        console.log("====================================================");
        console.log("   BÀI 03 - BT05: TRUY VẤN VÀ CẬP NHẬT MONGODB      ");
        console.log("====================================================\n");

        // 1. Kết nối MongoDB
        await client.connect();
        console.log("[Bước 1] Đã kết nối thành công tới MongoDB.");

        const db = client.db('qlsinhvien');
        const studentsCollection = db.collection('students');

        // 2. Tìm các sinh viên có diem >= 7 bằng find() và $gte
        // 3. Sắp xếp kết quả theo điểm giảm dần bằng sort({ diem: -1 })
        console.log("\n[Bước 2 & 3] Tìm sinh viên có diem >= 7 và sắp xếp giảm dần theo điểm:");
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
        console.log("\n[Bước 5] KIỂM TRA LẠI: Toàn bộ danh sách sinh viên sau khi cập nhật:");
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
