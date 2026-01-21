let nameBook = prompt("Nhập tên sách")
let theLoaiSach = prompt("Nhập thể loại sách (Khoa học - lịch sử - văn học - truyện)")
let tinhTrangSach = prompt("Nhập tình trạng sách (Có săn / Đã Mượn )")

if(theLoaiSach === "khoa học" || theLoaiSach === "lịch sử"){
    if(tinhTrangSach === "có sẵn" ){
        console.log("Sách này có sẵn trong thư viện")
    }else{
        console.log("Sách đã được mượn")
    }
    
}

if(theLoaiSach === "văn học" || theLoaiSach === "Truyện"){
    console.log("Sách này có thể đọc giải trí")
}