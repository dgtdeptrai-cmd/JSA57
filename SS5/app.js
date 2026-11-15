let JSA57 = ['Mai Phong', 'Gia Toại', 'Nhạt Minh']


// Thêm phần tử vào cuối Arr
JSA57.push("Bảo Khánh")
// console.log(JSA57)


///Thêm phần tử vào vị trí cụ thể: vị trí số 2
JSA57.splice(2, 0, "Trang Anh")
// console.log("JSA57: ", JSA57);

//// Array.Splice(): Chèn phần tử, xóa phần tử, cập nhật phần tử


/// xáo phần tử vị trí 0
JSA57.splice(0, 1)
// console.log("JSA57: ", JSA57);

// Cập nhật phần tử ở vị trí số: 1
JSA57.splice(1, 1, "Trang Em")
// console.log("JSA57: ", JSA57);




//// Tách danh sách to thành 2 danh sách nhỏ: chọn vị trí cụ thẻ để tách
const index = 2 //vị trí muốn cắt
let JSA57_1 = JSA57.slice(0,index)
let JSA57_2 = JSA57.slice(index)
// console.log("JSA57_1: ", JSA57_1);
// console.log("JSA57_2: ", JSA57_2);


////// Duyệt Array: kiểm tra điều kiện
let ds_diem = [50, 49, 48, 47, 52, 51, 55];

/// Bước 1: duyệt danh sách
console.log(ds_diem.length());
let
for (let i = 0; i < ds_diem.length(); i++){
    if (ds_diem[i] >= 50){
        ds_hs_nhap_hoc.push(ds_diem)
    }
    console.log(ds_diem[i]);// 
}