# CẨM NANG TỔNG KẾT DỰ ÁN MINDX CINEMA & HÀNH TRANG LÀM SPCK (JSA)

> *Tài liệu tóm tắt toàn bộ tư duy và công thức cốt lõi từ **Buổi 1 → Buổi 10** qua dự án mẫu **MindX Cinema**. Các em lưu lại để tra cứu trực tiếp khi xây dựng **Sản phẩm cuối khóa (SPCK)** nhé!*

---

## 🎯 I. CHÚNG TA HỌC ĐƯỢC GÌ TỪ DỰ ÁN MINDX CINEMA?

Khác với khóa Basic (chỉ làm các trang HTML/CSS tĩnh viết sẵn nội dung), dự án **MindX Cinema** giúp các em nắm được **kiến trúc của một ứng dụng Web thực tế (Real-world Web App)**:

1. **Dữ liệu động (Dynamic UI):** Chỉ cần **1 file `info.html` và 1 file `watch.html` duy nhất** nhưng có thể hiển thị hàng chục nghìn bộ phim khác nhau nhờ truyền `?id=...` trên thanh địa chỉ kết hợp gọi **API**.
2. **Quản lý trạng thái người dùng (Authentication):** Dùng `localStorage` lưu danh sách tài khoản (`users`) và phiên đăng nhập hiện tại (`currentUser`), từ đó tự động đổi giao diện trên toàn bộ các trang (hiện Avatar khi đã đăng nhập, chặn bình luận nếu chưa đăng nhập).
3. **Tổ chức mã nguồn theo Module (`type="module"`):** Dùng `export` / `import` để tách phần cấu hình dùng chung (`config.js`: Navbar, Đăng xuất, Chatbot, API Key) ra một nơi duy nhất thay vì copy-paste lặp lại ở mọi trang.
4. **Cá nhân hóa dữ liệu theo từng trang con:** Đặt tên khóa động trong `localStorage` (ví dụ `` `comments-${movieId}` ``) để bình luận của phim nào được lưu riêng cho đúng phim đó.

---

## 🧩 II. BẢN ĐỒ 6 CÔNG THỨC CỐT LÕI (TỪ BUỔI 1 → BUỔI 10)

### 1. Bố cục Giao diện nhanh & chuẩn (`SS1`)
* **Xếp hàng ngang / căn giữa:** `display: flex; justify-content: space-between; align-items: center; gap: 12px;`
* **Chia lưới thẻ sản phẩm / thẻ phim:** `display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;`

### 2. Mảng & Đối tượng — Tổ chức và xử lý danh sách (`SS5 – SS6 – SS9`)
Mọi danh sách (phim, sản phẩm, giỏ hàng, bình luận, công việc) đều tổ chức dạng **Mảng chứa các Object (`Array of Objects`)**:

```javascript
let products = [
  { id: 101, name: "Áo khoác", price: 250000 },
  { id: 102, name: "Giày thể thao", price: 500000 },
];

// Thêm mới vào cuối mảng:
products.push({ id: 103, name: "Mũ lưỡi trai", price: 90000 });

// Xóa 1 phần tử tại vị trí index:
products.splice(index, 1);

// Kiểm tra có phần tử nào trùng điều kiện không (trả về true/false):
let isExist = products.some((item) => item.name === "Áo khoác");

// Tìm ra đúng Object khớp điều kiện (trả về Object hoặc undefined):
let found = products.find((item) => item.id === 102);

// Biến mảng dữ liệu thành chuỗi HTML để hiển thị lên màn hình:
container.innerHTML = products
  .map((item) => `<div class="card"><h3>${item.name}</h3></div>`)
  .join("");
```

### 3. DOM & Xử lý Form không bị tải lại trang (`SS6 – SS9`)
```javascript
const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // BẮT BUỘC: Ngăn trình duyệt tự reload trang

  const email = document.getElementById("email").value.trim();
  if (email === "") {
    alert("Vui lòng không để trống!");
    return;
  }
  // Xử lý tiếp logic lưu dữ liệu...
});
```

### 4. Lưu trữ dữ liệu bền vững với `localStorage` & `JSON` (`SS9 – SS10`)
`localStorage` chỉ lưu được kiểu **Chuỗi (`String`)**, nên khi làm việc với Mảng/Object luôn đi theo cặp:
* **Đọc ra (`JSON.parse`):**
  ```javascript
  let list = JSON.parse(localStorage.getItem("ten_khoa") || "[]");
  ```
* **Lưu vào (`JSON.stringify`):**
  ```javascript
  localStorage.setItem("ten_khoa", JSON.stringify(list));
  ```
* **Xóa khi đăng xuất:** `localStorage.removeItem("currentUser");`

### 5. Truyền & đọc dữ liệu giữa các trang qua URL (`SS10`)
* **Trang gửi đi (`index.html` / `search.html`):** Gắn dữ liệu sau dấu `?` trên thẻ `<a>`:
  ```html
  <a href="./info.html?id=550">Xem chi tiết</a>
  ```
* **Trang nhận về (`info.js` / `watch.js`):** Dùng `URLSearchParams` để đọc:
  ```javascript
  const params = new URLSearchParams(location.search);
  const id = params.get("id"); // Kết quả: "550"
  ```

### 6. Gọi API lấy dữ liệu từ Server với `fetch` & `async / await` (`SS10`)
```javascript
async function loadData() {
  try {
    const res = await fetch("https://api.example.com/items");
    const data = await res.json(); // Chuyển phản hồi sang Object/Array JS
    console.log(data);
    // Đổ dữ liệu lên giao diện...
  } catch (error) {
    console.error("Lỗi khi gọi API:", error);
  }
}
loadData();
```

---

## 🚀 III. GỢI Ý ÁP DỤNG NGAY VÀO SẢN PHẨM CUỐI KHÓA (SPCK)

Khi bắt tay làm SPCK (từ Buổi 11 → Buổi 14), dù chọn chủ đề nào (*Web Ẩm thực, Web Du lịch, Shop Thời trang, Web Tin tức công nghệ, Web Đọc sách...*), em chỉ cần ghép đúng các mảnh đã làm ở **MindX Cinema**:

| Tính năng trong MindX Cinema | Tương ứng trong Sản phẩm cuối khóa (SPCK) của em |
| :--- | :--- |
| `register.html` + `login.html` | Đăng ký / Đăng nhập tài khoản thành viên. |
| `config.js` (`#avatar-action-container`) | Thanh điều hướng chung hiển thị tên User & nút Đăng xuất. |
| `home.js` + `search.js` | Trang chủ trưng bày danh sách & Thanh tìm kiếm sản phẩm/bài viết. |
| `info.html?id=...` | Trang chi tiết 1 món ăn / 1 sản phẩm / 1 địa điểm du lịch. |
| Bình luận `comments-${movieId}` | Bình luận đánh giá sản phẩm, Danh sách yêu thích hoặc Giỏ hàng lưu theo từng User! |

> **3 thói quen vàng của lập trình viên tốt:**
> 1. Đặt tên thư mục và tên file hoàn toàn bằng **tiếng Anh không dấu, không khoảng trắng** (`index.html`, `detail.js`, `style.css`).
> 2. Luôn chạy dự án có `type="module"` bằng **Live Server** và đặt `<script>` ở **cuối thẻ `<body>`**.
> 3. Luôn mở **F12 → Console & Application (Local Storage)** mỗi khi viết xong 1 chức năng để kiểm tra dữ liệu ngay lập tức.

