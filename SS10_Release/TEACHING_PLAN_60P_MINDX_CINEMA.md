# TEACHING PLAN CHI TIẾT (60 PHÚT): HOÀN THIỆN DỰ ÁN MINDX CINEMA
**Lớp:** `NCT-JSA57-HB` | **Thời lượng thực dạy:** `60 phút`  
**Thư mục triển khai:** [`SS10_Unrelease`](./)

---

## 🔎 I. RÀ SOÁT ĐẦU VÀO & KHỐI LƯỢNG CẦN HOÀN THIỆN

### 1. Đầu vào từ Buổi 9 (`SS9`) lớp đã làm được gì?
* **Đã code xong:** Chức năng Đăng ký (`register.js`) và Đăng nhập (`login.js`) với Form Validation, Regex mật khẩu, `.some()`, `.find()`, lưu `users` và `currentUser` trong `localStorage`.
* **Chưa code trên lớp ở Buổi 9:** Hiển thị Avatar/Logout trên Navbar (`config.js`) và gọi `fetch` TMDB API ở Trang chủ (`home.js`). **Học viên chưa từng tự gõ `fetch()` + `async/await`.**

### 2. Trong `SS10_Unrelease` đã chuẩn bị sẵn gì & còn thiếu gì?
* **Đã có sẵn 100%:** Toàn bộ 6 file `.html`, `styles/`, `assets/`, `login.js`, `register.js`, `home.js` và `config.js` (chỉ thiếu `TMDB_API_KEY` ở dòng 1). Toàn bộ chuỗi HTML phức tạp trong `search.js`, `info.js`, `watch.js` cũng đã được gói thành các hàm `render...()` an toàn.
* **Phần học viên trực tiếp lập trình (~35 dòng chia làm 3 file):**
  1. `scripts/search.js` (~5 dòng): Cú pháp `fetch` + `await res.json()` đầu tiên.
  2. `scripts/info.js` (~13 dòng): Đọc `movieId` từ URL (`?id=`), gọi 3 API chi tiết phim và đổ lên DOM.
  3. `scripts/watch.js` (~17 dòng): Nhúng trình phát phim `2embed` vào `<iframe>` & lưu bình luận theo từng phim vào `localStorage` (`comments-${movieId}`).

### 3. Chuẩn bị của Giảng viên trước giờ học (2 phút)
* Chuẩn bị sẵn **1 mã `TMDB_API_KEY` đang hoạt động** của thầy để gửi vào khung chat/Zalo lớp (không mất 15 phút chờ học sinh tự đăng ký tài khoản TMDB).
* Nhắc cả lớp mở thư mục bằng **VS Code Live Server** (bắt buộc chạy qua HTTP vì các file dùng `<script type="module">`, mở trực tiếp `file://` sẽ bị lỗi CORS).

---

## ⏱️ II. KỊCH BẢN GIẢNG DẠY & LIVE-CODE TRONG 60 PHÚT

### 🟢 MỐC 1 (Phút 00 – 10 | 10 phút): Kích hoạt Trang chủ & Giải mã luồng API + URL Params
* **Hoạt động của lớp (3 phút):**
  1. Phát thư mục dự án, yêu cầu học viên mở `scripts/config.js` và dán `TMDB_API_KEY` thầy gửi vào dòng 1.
  2. Bật **Go Live** trên `index.html` → Cả lớp thấy ngay 5 hàng phim tải về thật từ TMDB + thử Đăng nhập thấy Avatar trên góc phải.
* **Giảng viên giải thích nhanh trên `scripts/home.js` có sẵn (7 phút):**
  * Chỉ vào dòng `fetch(...)` trong `home.js`: giải thích **3 bước vàng khi gọi API**: *Gửi yêu cầu (`await fetch(url)`) ➔ Đổi sang đối tượng JS (`await res.json()`) ➔ Đổ lên HTML*.
  * Chỉ vào dòng `<a href="./info.html?id=${item.id}">`: đặt câu hỏi *"Làm sao trang `info.html` biết người dùng vừa bấm vào phim Batman hay Avatar?"* ➔ Chốt khái niệm **Query Parameter (`?id=12345`)** trên thanh địa chỉ.

---

### 🟡 MỐC 2 (Phút 10 – 25 | 15 phút): Lập trình `scripts/search.js` — Bài tập `fetch()` đầu tay
* **Mục tiêu:** 100% học viên tự gõ thành công lệnh `fetch` đầu tiên với 1 API đơn giản nhất.
* **Hướng dẫn trên lớp:**
  * Mở `search.html` và `scripts/search.js`. Chỉ cho học viên thấy `query` đã được lấy sẵn từ `?q=...` nhờ `URLSearchParams`.
  * Cùng học viên gõ vào mục `TODO` trong `scripts/search.js`:

```javascript
const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${TMDB_API_KEY}`;
const res = await fetch(url);
const data = await res.json();
console.log("Kết quả tìm kiếm:", data);
renderSearchMovies(query, data.results);
```

* **Kiểm tra tại chỗ (3 phút):** Học viên mở kính lúp trên Navbar, gõ `"Avengers"` hoặc `"Conan"` → Mở F12 xem `data.results` và kiểm tra lưới phim hiện ra. *(Nhờ các bạn nhanh như Mai Phong, Trang Anh hỗ trợ bạn ngồi cạnh nếu gõ sai dấu backtick `` ` ``).*

---

### 🟠 MỐC 3 (Phút 25 – 42 | 17 phút): Lập trình `scripts/info.js` — Trang Chi tiết phim
* **Mục tiêu:** Đọc `movieId` từ URL, gọi nhiều API liên quan của cùng 1 bộ phim và gán dữ liệu vào DOM.
* **Hướng dẫn trên lớp:**
  * Bấm thử vào 1 phim từ trang Search → trình duyệt chuyển sang `info.html?id=...`.
  * Mở `scripts/info.js`, chỉ dòng `const movieId = searchQuery.get("id");`.
  * Live-code từng khối ngắn gọn (dùng `await` tuần tự để học sinh dễ đọc và không rối ngoặc):

```javascript
// TODO 1: Gọi 3 API lấy thông tin phim, diễn viên và phim tương tự
const resMovie = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`);
const movie = await resMovie.json();

const resCredits = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`);
const credits = await resCredits.json();

const resSimilar = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${TMDB_API_KEY}`);
const similar = await resSimilar.json();

// TODO 2: Đổ dữ liệu chính lên Banner & gọi 3 hàm hỗ trợ
document.querySelector(".background-img").style.backgroundImage = `url('https://image.tmdb.org/t/p/original${movie.backdrop_path}')`;
document.querySelector("#preview-img").src = `https://image.tmdb.org/t/p/w300${movie.poster_path}`;
document.querySelector("#movie-title").innerText = movie.title || movie.name;
document.querySelector("#movie-description").innerText = movie.overview;
document.querySelector("#watch-now-btn").href = `./watch.html?id=${movie.id}`;

renderBannerExtras(movie);
renderCasts(credits.cast);
renderSimilarMovies(similar.results);
```

* **Kiểm tra tại chỗ (3 phút):** Lưu file → Trang chi tiết hiện đầy đủ Poster, Nội dung, 10 Diễn viên và thanh trượt Phim tương tự. Bấm nút **Watch Now** để chuyển sang Mốc 4!

---

### 🔴 MỐC 4 (Phút 42 – 55 | 13 phút): Lập trình `scripts/watch.js` — Phát phim & Bình luận `localStorage`
* **Mục tiêu:** Tạo hiệu ứng hứng thú nhất buổi học (xem phim thật qua `2embed`) và kết nối trực tiếp kiến thức `localStorage` vừa thi ở Checkpoint 2 vào bài toán Bình luận riêng cho từng bộ phim.
* **Hướng dẫn trên lớp:**
  * Mở `scripts/watch.js`. Nhấn mạnh điểm cực hay ở `TODO 2`: *"Nếu lưu chung vào key `'comments'` thì bình luận ở phim Doraemon sang phim Batman vẫn hiện ra! Vì vậy ta đặt tên key động là `` `comments-${movieId}` ``!"*
  * Live-code hoàn thiện `watch.js`:

```javascript
// TODO 1: Gọi API thông tin phim & gắn link phát phim 2embed vào iframe
const resMovie = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`);
const movie = await resMovie.json();

const resSimilar = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${TMDB_API_KEY}`);
const similar = await resSimilar.json();

document.querySelector("iframe").src = `https://www.2embed.cc/embed/${movie.id}`;
document.querySelector("#movie-title").innerText = movie.title || movie.name;
document.querySelector("#movie-description").innerText = movie.overview;
if (movie.release_date) {
  document.querySelector("#release-date").innerText = `Release Date: ${movie.release_date}`;
}
renderWatchSimilar(similar.results);

// TODO 2: Xử lý bình luận theo từng bộ phim bằng localStorage
const user = JSON.parse(localStorage.getItem("currentUser"));
const commentForm = renderCommentBoxUI(user);
renderComments();

commentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!user) return signIn();

  const content = document.getElementById("comment").value.trim();
  if (!content) return;

  const commentKey = `comments-${movieId}`;
  const comments = JSON.parse(localStorage.getItem(commentKey) || "[]");
  comments.push({
    title: content,
    user: { username: user.username },
    createdAt: Date.now(),
  });
  localStorage.setItem(commentKey, JSON.stringify(comments));
  document.getElementById("comment").value = "";
  renderComments();
});
```

---

### 🟣 MỐC 5 (Phút 55 – 60 | 5 phút): Kiểm thử toàn luồng & Tổng kết định hướng SPCK
* Cho cả lớp trải nghiệm trọn vẹn luồng: **Đăng ký/Đăng nhập ➔ Trang chủ ➔ Tìm kiếm phim ➔ Xem chi tiết ➔ Phát phim & Gửi bình luận**.
* Gửi file [`CAM_NANG_TONG_KET_MINDX_CINEMA.md`](./CAM_NANG_TONG_KET_MINDX_CINEMA.md) cho cả lớp, nhấn mạnh: **Mọi Sản phẩm cuối khóa (SPCK) từ Buổi 11–14 (Web bán hàng, Web đọc truyện, Web du lịch, Web ẩm thực...) đều áp dụng chính xác 5 mảnh ghép của MindX Cinema này!**

---

## 🛡️ III. PHƯƠNG ÁN DỰ PHÒNG AN TOÀN TRÊN LỚP
* **Nếu có học viên gõ chậm (*Quang Minh, Gia Toại, Nhật Minh*) bị trễ quá 3 phút ở Mốc 3:** Gửi đoạn `TODO 1` (3 lệnh `fetch`) vào khung chat để các bạn dán phần gọi API, tập trung tự tay gõ phần `TODO 2` (gán DOM) để theo kịp cả lớp sang Mốc 4.
* **Nếu mạng trung tâm chặn `2embed.cc`:** Giải thích rõ cơ chế nhúng `<iframe>` bên thứ ba (tương tự nhúng trailer YouTube `https://www.youtube.com/embed/...` mà các em có thể dùng an toàn 100% trong SPCK).

