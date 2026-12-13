# ListAnime — hướng dẫn đọc mã nguồn

Dự án là website tĩnh: HTML dựng khung trang, CSS tạo giao diện, JavaScript gọi TMDB và xử lý tương tác trong trình duyệt. Không có Node.js, npm, backend hay cơ sở dữ liệu ngoài.

## 1. Các trang HTML

- `index.html`: banner, anime nổi bật, bộ lọc chủ đề, Continue Watching và Swiper gợi ý.
- `catalog.html`: danh mục tổng hợp, lọc genre, sắp xếp và chuyển trang; đây là phần tương đương các trang chủ đề rời của bản cũ.
- `search.html`: đọc `q` trên URL, tìm series TV rồi lọc còn Anime Nhật.
- `info.html`: khung để `info.js` hiển thị chi tiết, diễn viên lồng tiếng và phim tương tự.
- `watch.html`: player, chọn mùa/tập, nút trailer dự phòng, yêu thích và form bình luận/đánh giá.
- `ranking.html`: bảng xếp hạng Anime theo điểm TMDB và tủ Anime yêu thích.
- `about.html`: giới thiệu, tác phẩm nổi bật từ TMDB và các chủ đề cộng đồng như trang giới thiệu bản cũ.
- `login.html`, `register.html`: biểu mẫu tài khoản demo lưu trên trình duyệt.

Mỗi trang nạp `scripts/config.js` trước script riêng để các hàm dùng chung sẵn sàng. CSS/JS được liên kết bằng đường dẫn `./styles/...` và `./scripts/...` để chạy trên GitHub Pages.

## 2. CSS

- `styles/main.css`: biến màu tím/cyan, nền, header, thẻ anime, lưới, player, biểu mẫu, chatbot và breakpoint responsive.
- `styles/auth.css`: phần trang trí riêng cho form đăng nhập/đăng ký; hai trang auth nạp `main.css` trước file này.
- `assets/logo.svg`, `assets/icon.svg`, `assets/loading.svg`: logo, favicon và ảnh chờ tải.

## 3. JavaScript

- `scripts/config.js`: cấu hình TMDB, hàm gọi API, kiểm tra Anime Nhật (ngôn ngữ `ja` + genre `16`), tạo header/thẻ phim và thao tác localStorage. Chatbot nhận từ khóa thể loại rồi truy vấn TMDB.
- `scripts/home.js`: gọi `/discover/tv`, lọc topic, dựng card, hàng xem dở và carousel Swiper.
- `scripts/catalog.js`: danh mục Anime Nhật có lọc chủ đề, lọc tên và sắp xếp.
- `scripts/about.js`: Anime nổi bật và hộp thoại chủ đề cộng đồng.
- `scripts/search.js`: đọc từ khóa/trang, gọi `/search/tv`, lọc kết quả và đổi trang.
- `scripts/info.js`: gọi `/tv/{id}`, `/credits`, `/similar`; từ chối ID không phải Anime Nhật.
- `scripts/watch.js`: gọi thông tin, mùa/tập và `/videos`; chọn tập sẽ đổi `iframe` sang 2embed và lưu tiến độ. Nút trailer đổi chính iframe sang YouTube. Bình luận có sao và lưu theo ID anime.
- `scripts/ranking.js`: lấy Anime Nhật từ Discover, sắp xếp theo điểm TMDB và chia bốn chặng 1–25, 26–50, 51–75, 76–100; cho xem, thêm, đổi tên và xóa mục yêu thích.
- `scripts/login.js`, `scripts/register.js`: đăng nhập/đăng ký demo bằng danh sách `users` và phiên `currentUser`.

## 4. Dữ liệu trong localStorage

- `users`: danh sách tài khoản demo.
- `currentUser`: người đang đăng nhập.
- `anime_favorites_{username}`: anime yêu thích của tài khoản.
- `anime_watching_{username}`: mùa/tập xem gần nhất của tài khoản.
- `anime_comments_{animeId}`: bình luận, tên tài khoản, số sao và thời gian.

Khách chưa đăng nhập dùng hậu tố `guest`; dữ liệu đó được nhập vào tài khoản khi đăng nhập/đăng ký.

## 5. Cấu hình và chạy

1. Mở `index.html` bằng Live Server hoặc triển khai thư mục này làm gốc GitHub Pages.
2. Nhấn “Cấu hình TMDB” trên thanh điều hướng, nhập API key v3. Khóa được lưu trong `localStorage` và không cần sửa source code.
3. Tìm Anime, mở trang chi tiết, nhấn “Xem ngay”, chọn tập. Nếu 2embed bị chặn, chọn nút trailer YouTube.

Đăng nhập và dữ liệu tài khoản chỉ là mô phỏng phía trình duyệt; mật khẩu nằm trong localStorage, không dùng cho tài khoản thật. Chatbot là gợi ý theo từ khóa/genre TMDB, không phải mô hình AI tạo sinh vì plan chỉ cho phép TMDB.
