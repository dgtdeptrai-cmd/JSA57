import { TMDB_API_KEY } from "./config.js";

/* ===== CODE CÓ SẴN: DANH SÁCH ROUTE API TRANG CHỦ ===== */
const HomeAPIRoutes = {
  "Trending Movies": { url: "/trending/movie/week" },
  "Popular Movies": { url: "/movie/popular" },
  "Top Rated Movies": { url: "/movie/top_rated" },
  "Now Playing at Theatres": { url: "/movie/now_playing" },
  "Upcoming Movies": { url: "/movie/upcoming" },
};

/* ===== CODE CÓ SẴN: KHỞI TẠO SWIPER CHO CÁC DANH MỤC PHIM ===== */
function initSwipers(categoryKeys) {
  categoryKeys.forEach((key, index) => {
    new Swiper(`.swiper-${index}`, {
      spaceBetween: 30,
      autoplay: { delay: 5000, disableOnInteraction: true },
      slidesPerView: "auto",
      loop: true,
      slidesPerGroupAuto: true,
      navigation: {
        prevEl: `.swiper-button-prev`,
        nextEl: `.swiper-button-next`,
      },
    });
  });
}

(async () => {
  try {
    /* ===== TODO 1: GỌI API LẤY DỮ LIỆU 5 DANH MỤC PHIM =====
     * - URL mẫu: `https://api.themoviedb.org/3${HomeAPIRoutes[item].url}?api_key=${TMDB_API_KEY}`
     * - Dùng Promise.all + fetch(...) hoặc vòng lặp để lấy results cho từng danh mục vào object `data`
     */

    /* ===== TODO 2: HIỂN THỊ HERO SECTION (BANNER PHIM NỔI BẬT) =====
     * - Chọn 1 phim nổi bật từ data["Trending Movies"] (ví dụ phần tử [0] hoặc theo ngày)
     * - Gắn dữ liệu vào các thẻ trong index.html:
     *   + #hero-image (src = `https://image.tmdb.org/t/p/original${main.backdrop_path}`)
     *   + #hero-preview-image (src = `https://image.tmdb.org/t/p/w300${main.poster_path}`)
     *   + #hero-title (innerText)
     *   + #hero-description (innerText)
     *   + #watch-now-btn (href = `./watch.html?id=${main.id}`)
     *   + #view-info-btn (href = `./info.html?id=${main.id}`)
     */

    /* ===== TODO 3: RENDER 5 SECTION PHIM VÀO <main> & GỌI initSwipers() =====
     * - Duyệt Object.keys(data), với mỗi danh mục tạo <div class="section"> chứa:
     *   + <h2>${key}</h2>
     *   + <div class="swiper-${index} swiper"> ... <div class="swiper-wrapper"> ... </div> </div>
     * - Mỗi bộ phim là một thẻ <a href="./info.html?id=${item.id}" class="swiper-slide" style="width: 200px !important">
     *   chứa <div class="movie-card"> (img w200 + p.multiline-ellipsis-2)
     * - Sau khi render xong vào <main>, gọi: initSwipers(Object.keys(data));
     */
  } catch (error) {
    console.error("Lỗi tải dữ liệu trang chủ:", error);
  } finally {
    /* ===== CODE CÓ SẴN: TẮT MÀN HÌNH LOADING ===== */
    document.querySelector(".backdrop").classList.add("backdrop-hidden");
  }
})();

