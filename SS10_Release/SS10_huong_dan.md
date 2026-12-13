# SS10 — MindX Cinema (Hoàn thiện trong 60 phút)

Thư mục này đã đóng gói sẵn **100% giao diện HTML/CSS, toàn bộ phần Đăng ký – Đăng nhập – Trang chủ – Chatbot** và các hàm render HTML phụ trợ. Học viên chỉ cần điền `TMDB_API_KEY` và lập trình **~35 dòng logic cốt lõi nhất** ở 3 file chức năng.

---

## 📦 1. Các phần ĐÃ CÓ SẴN (Dùng ngay)
* **6 trang giao diện & CSS/Assets:** `index.html`, `login.html`, `register.html`, `search.html`, `info.html`, `watch.html`, `styles/*`, `assets/*`.
* **Hoàn thiện 100% từ phần trước:** `config.js` *(chỉ dán API Key ở dòng 1)*, `register.js`, `login.js`, `home.js`.
* **Các hàm render giao diện có sẵn:**
  * `search.js`: `renderSearchMovies(keyword, movies)`
  * `info.js`: `renderBannerExtras(movie)`, `renderCasts(castList)`, `renderSimilarMovies(similarList)`
  * `watch.js`: `calculateElapsedTime()`, `renderWatchSimilar(similarList)`, `renderCommentBoxUI(user)`, `renderComments()`

---

## 💻 2. Lộ trình 4 bước học viên tự lập trình (60 phút)

1. **Bước 1 (`scripts/config.js`):** Dán `TMDB_API_KEY` vào dòng 1 → mở `index.html` bằng Live Server kiểm tra Trang chủ.
2. **Bước 2 (`scripts/search.js`):** Dùng `await fetch(...)` gọi API `/search/movie` theo từ khóa `query` và gọi `renderSearchMovies(query, data.results)`.
3. **Bước 3 (`scripts/info.js`):** Gọi 3 API lấy thông tin phim, diễn viên, phim tương tự theo `movieId` từ URL (`?id=...`), gán lên Banner và gọi 3 hàm render.
4. **Bước 4 (`scripts/watch.js`):** Gắn link phát phim `https://www.2embed.cc/embed/${movie.id}` vào `<iframe>` và lưu bình luận vào `localStorage` theo khóa động `` `comments-${movieId}` ``.
