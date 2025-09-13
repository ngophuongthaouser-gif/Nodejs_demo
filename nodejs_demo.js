function tinhTuoi(ten, namSinh) {
    const namHienTai = new Date().getFullYear();
    const tuoi = namHienTai - namSinh;
    console.log(`Họ và tên: ${ten}`);
    console.log(`Tuổi: ${tuoi} `);
}
tinhTuoi("Ngo Phuong Thao", 2005);
