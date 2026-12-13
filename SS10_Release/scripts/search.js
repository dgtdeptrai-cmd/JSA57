import { TMDB_API_KEY } from "./config.js";

/* ===== CODE CÓ SẴN: LẤY TỪ KHÓA TÌM KIẾM TỪ URL (?q=...) ===== */
const searchQuery = new URLSearchParams(location.search);
const query = searchQuery.get("q")?.trim();

/* ===== HÀM HỖ TRỢ CÓ SẴN: HIỂN THỊ DANH SÁCH PHIM TÌM ĐƯỢC ===== */
function renderSearchMovies(keyword, movies = []) {
  document.querySelector("form").style.display = "none";
  const grid = document.querySelector("#movie-grid");
  grid.style.display = "grid";

  const validMovies = movies.filter((item) => item.poster_path);

  if (validMovies.length === 0) {
    grid.innerHTML = `<h1 style="font-size: 24px">Không tìm thấy phim nào cho từ khóa "${keyword}"</h1>`;
    return;
  }

  grid.innerHTML = /*html*/ `
    <h1 style="font-size: 24px; margin-bottom: 24px">
      Search result for '${keyword}'
    </h1>
    <div>
      ${validMovies
        .map(
          (item) => /*html*/ `
            <a href="./info.html?id=${item.id}">
              <div class="movie-card">
                <img
                  style="width: auto; height: auto; aspect-ratio: 2/3"
                  class="fade-in"
                  onload="this.style.opacity = '1'"
                  src="https://image.tmdb.org/t/p/w200${item.poster_path}"
                  alt="${item.title || item.name}"
                />
                <p class="multiline-ellipsis-2">
                  ${item.title || item.name}
                </p>
              </div>
            </a>
          `
        )
        .join("")}
    </div>
  `;
}

(async () => {
  try {
    if (query) {
      /* ===== TODO (MỐC 2 - ~6 DÒNG): GỌI API TÌM KIẾM & HIỂN THỊ KẾT QUẢ =====
       * Bước 1: Tạo đường dẫn API:
       *   const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${TMDB_API_KEY}`;
       * Bước 2: Dùng fetch() để gửi yêu cầu và đổi kết quả sang JSON:
       *   const res = await fetch(url);
       *   const data = await res.json();
       * Bước 3: Gọi hàm hiển thị có sẵn:
       *   renderSearchMovies(query, data.results);
       */
      const urt = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${TMDB_API_KEY}`
      const res = await fetch(url);
      const data = await res.json();
      renderSearchMovies(query, data.results);
    }
  } catch (error) {
    console.error("Lỗi tìm kiếm phim:", error);
  } finally {
    /* ===== CODE CÓ SẴN: TẮT MÀN HÌNH LOADING ===== */
    document.querySelector(".backdrop").classList.add("backdrop-hidden");
  }
})();
