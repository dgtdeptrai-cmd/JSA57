import { TMDB_API_KEY } from "./config.js";

/* ===== CODE CÓ SẴN: LẤY ID PHIM TỪ URL (?id=...) ===== */
const searchQuery = new URLSearchParams(location.search);
const movieId = searchQuery.get("id");

if (!movieId) location.href = "./index.html";

/* ===== CÁC HÀM HỖ TRỢ CÓ SẴN: RENDER PHẦN PHỤ TRỢ GIAO DIỆN ===== */
function renderBannerExtras(movie) {
  if (movie.release_date) {
    document.querySelector("#release-date").innerText = `Release Date: ${movie.release_date}`;
  }
  if (movie.genres && movie.genres.length > 0) {
    document.querySelector("#genres").innerHTML = movie.genres
      .map((genre) => `<span>${genre.name}</span>`)
      .join("");
  }
  document.title = `${movie.title || movie.name} - MindX Cinema`;
}

function renderCasts(castList = []) {
  const topCasts = castList
    .filter((item) => item.name && item.character && item.profile_path)
    .slice(0, 10);

  document.querySelector(".casts-grid").innerHTML = topCasts
    .map(
      (item) => /*html*/ `
        <div>
          <img
            onload="this.style.opacity = '1'"
            class="fade-in"
            src="https://image.tmdb.org/t/p/w200${item.profile_path}"
            alt="${item.name}"
          />
          <p style="text-align: center">${item.name}</p>
          <p style="text-align: center; color: var(--orange)">${item.character}</p>
        </div>
      `
    )
    .join("");
}

function renderSimilarMovies(similarList = []) {
  const validMovies = similarList.filter((item) => item.poster_path);
  if (validMovies.length === 0) return;

  document.querySelector("#similar").innerHTML = /*html*/ `
    <div class="section">
      <h2>Similar</h2>
      <div class="swiper">
        <div class="swiper-wrapper">
          ${validMovies
            .map(
              (item) => /*html*/ `
                <a href="./info.html?id=${item.id}" class="swiper-slide" style="width: 200px !important">
                  <div class="movie-card">
                    <img
                      class="fade-in"
                      onload="this.style.opacity = '1'"
                      src="https://image.tmdb.org/t/p/w200${item.poster_path}"
                      alt="${item.title || item.name}"
                    />
                    <p class="multiline-ellipsis-2">${item.title || item.name}</p>
                  </div>
                </a>
              `
            )
            .join("\n")}
        </div>
        <div class="swiper-button-prev"></div>
        <div class="swiper-button-next"></div>
      </div>
    </div>
  `;

  new Swiper(`.swiper`, {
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
}

(async () => {
  try {
    /* ===== TODO 1 (MỐC 3): GỌI 3 API LẤY THÔNG TIN PHIM, DIỄN VIÊN & PHIM TƯƠNG TỰ =====
     * 1. Chi tiết phim:
     *    const resMovie = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`);
     *    const movie = await resMovie.json();
     * 2. Diễn viên:
     *    const resCredits = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`);
     *    const credits = await resCredits.json();
     * 3. Phim tương tự:
     *    const resSimilar = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${TMDB_API_KEY}`);
     *    const similar = await resSimilar.json();
     */

    const resMovie = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`,
    );
    const movie = await resMovie.json();
    console.log("movie được lấy về dạng Json");

    const resCredits = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`);
    const credits = await resCredits.json();

    const resSimilar = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${TMDB_API_KEY}`);
    const similar = await resSimilar.json();
    

    /* ===== TODO 2 (MỐC 3): ĐỔ DỮ LIỆU CHÍNH LÊN BANNER & GỌI 3 HÀM RENDER =====
     * - Ảnh nền: document.querySelector(".background-img").style.backgroundImage = `url('https://image.tmdb.org/t/p/original${movie.backdrop_path}')`;
     * - Ảnh poster: document.querySelector("#preview-img").src = `https://image.tmdb.org/t/p/w300${movie.poster_path}`;
     * - Tên phim: document.querySelector("#movie-title").innerText = movie.title || movie.name;
     * - Mô tả: document.querySelector("#movie-description").innerText = movie.overview;
     * - Nút Watch Now: document.querySelector("#watch-now-btn").href = `./watch.html?id=${movie.id}`;
     *
     * - Gọi 3 hàm hỗ trợ có sẵn:
     *   renderBannerExtras(movie);
     *   renderCasts(credits.cast);
     *   renderSimilarMovies(similar.results);
     */
    document.querySelector(".background-img").style.backgroundImage = `url('https://image.tmdb.org/t/p/original${movie.backdrop_path}')`;
    document.querySelector("#preview-img").src = `https://image.tmdb.org/t/p/w300${movie.poster_path}`;
    document.querySelector("#movie-title").innerText = movie.title || movie.name;
    document.querySelector("#movie-description").innerText = movie.overview;
    document.querySelector("#watch-now-btn").href = `./watch.html?id=${movie.id}`;
  } catch (error) {
    console.error("Lỗi tải chi tiết phim:", error);
  } finally {
    /* ===== CODE CÓ SẴN: TẮT MÀN HÌNH LOADING ===== */
    document.querySelector(".backdrop").classList.add("backdrop-hidden");
  }
})();
