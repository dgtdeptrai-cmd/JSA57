
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Ngăn sự kiện reload mặc định của trình duyệt

  /* ===== TODO 1: LẤY DỮ LIỆU TỪ CÁC Ô INPUT =====
   * Gợi ý id trong register.html: "username", "email", "password"
   */
  // .value: lấy ra giá trị bên trong thẻ intput (người dùng nhập)
  // .trim(): loại bỏ khoảng trắng thừa bên trái & phải của giá trị
  // VD: "   hieu  ".trim() => "hieu"
  let den = document.getElementById().value.trim();
})