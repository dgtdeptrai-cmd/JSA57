/* ===== CODE CÓ SẴN: CHUYỂN TRANG NẾU ĐÃ ĐĂNG NHẬP ===== */
if (localStorage.getItem("currentUser")) {
  location.href = "./index.html";
}

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  /* ===== TODO 1: KIỂM TRA DỮ LIỆU USERS TRONG LOCALSTORAGE =====
   * - Nếu chưa có localStorage.getItem("users") -> alert("No user found")
   */
  if(!localStorage.getItem("users")) {
    alert("No user found")
  }

  /* ===== TODO 2: TÌM KIẾM TÀI KHOẢN KHỚP EMAIL & PASSWORD =====
   * - Lấy giá trị input #email và #password (nhớ .trim())
   * - Parse mảng users từ localStorage và dùng users.find(...) để tìm user khớp
   */
  else{
    let users = JSON.parse(localStorage.getItem("users"))

    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value.trim()

    let existingUser = users.find(
      (index) => index.email === email && index.password === password
    );

    if (existingUser) {
      localStorage.setItem("CurrenUser", JSON.stringify(existingUser));
      location.href
    }
  }
  

  /* ===== TODO 3: XỬ LÝ KẾT QUẢ ĐĂNG NHẬP =====
   * - Nếu tìm thấy existingUser:
   *   + Lưu vào localStorage với key "currentUser"
   *   + Chuyển trang về "./index.html"
   * - Nếu không tìm thấy -> alert("Email or password is incorrect")
   */
});

