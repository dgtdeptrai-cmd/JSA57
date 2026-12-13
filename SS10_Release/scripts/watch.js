import { TMDB_API_KEY } from "./config.js";

/* ===== CODE CÓ SẴN: LẤY ID PHIM TỪ URL (?id=...) ===== */
const searchQuery = new URLSearchParams(location.search);
const movieId = searchQuery.get("id");

if (!movieId) location.href = "./index.html";

/* ===== CÁC HÀM HỖ TRỢ CÓ SẴN: THỜI GIAN, PHIM TƯƠNG TỰ & GIAO DIỆN COMMENT ===== */
const calculateElapsedTime = (timeCreated) => {
  const created = new Date(timeCreated).getTime();
  const periods = {
    year: 365 * 30 * 24 * 60 * 60 * 1000,
    month: 30 * 24 * 60 * 60 * 1000,
    week: 7 * 24 * 60 * 60 * 1000,
    day: 24 * 60 * 60 * 1000,
    hour: 60 * 60 * 1000,
    minute: 60 * 1000,
  };
  const diff = Date.now() - created;
  for (const key in periods) {
    if (diff >= periods[key]) {
      const count = Math.floor(diff / periods[key]);
      return `${count} ${count === 1 ? key : key + "s"} ago`;
    }
  }
  return "Just now";
};

function renderWatchSimilar(similarList = []) {
  const validMovies = similarList.filter((item) => item.poster_path);
  if (validMovies.length === 0) return;

  document.querySelector("#similar").innerHTML = /*html*/ `
    <h1 class="text-xl">Similar Movies</h1>
    ${validMovies
      .map(
        (item) => /*html*/ `
          <a href="./info.html?id=${item.id}">
            <div>
              <img
                onload="this.style.opacity = '1'"
                alt="${item.title || item.name}"
                src="https://image.tmdb.org/t/p/w200${item.poster_path}"
              />
              <div><p>${item.title || item.name}</p></div>
            </div>
          </a>
        `
      )
      .join("")}
  `;
}

function renderCommentBoxUI(user) {
  document.querySelector("#comment-box-container").innerHTML = /*html*/ `
    <form ${!user ? 'style="cursor: pointer" onclick="signIn()"' : ""} class="comment-form" autocomplete="off">
      <img src="${
        user
          ? `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.username)}`
          : "./assets/default-avatar.png"
      }" />
      <div ${!user ? 'onclick="signIn()"' : ""}>
        <input
          required
          type="text"
          placeholder="${user ? `Comment as ${user.username}...` : "Sign in to comment"}"
          id="comment"
          name="comment"
          ${user ? "" : "style='pointer-events: none'"}
        />
        <button type="submit" ${user ? "" : 'style="display: none"'}>
          <i class="fa-solid fa-paper-plane"></i>
        </button>
      </div>
    </form>
  `;
  return document.querySelector(".comment-form");
}

function renderComments() {
  const commentKey = `comments-${movieId}`;
  const comments = JSON.parse(localStorage.getItem(commentKey) || "[]");

  document.querySelector("#comments").innerHTML = comments
    .map(
      (comment) => /*html*/ `
        <div class="comment-item">
          <img src="https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(comment.user.username)}" />
          <div>
            <div>
              <strong>${comment.user.username}</strong>
              <p>${comment.title}</p>
            </div>
            <p>${calculateElapsedTime(comment.createdAt)}</p>
          </div>
        </div>
      `
    )
    .join("");
}

(async () => {
  try {
    /* ===== TODO 1 (MỐC 4): NHÚNG TRÌNH PHÁT PHIM 2EMBED & HIỂN THỊ THÔNG TIN PHIM =====
     * 1. Gọi 2 API lấy chi tiết phim và phim tương tự:
     *    const resMovie = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`);
     *    const movie = await resMovie.json();
     *    const resSimilar = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${TMDB_API_KEY}`);
     *    const similar = await resSimilar.json();
     *
     * 2. Gắn link phát phim vào thẻ <iframe> và hiển thị thông tin:
     *    document.querySelector("iframe").src = `https://www.2embed.cc/embed/${movie.id}`;
     *    document.querySelector("#movie-title").innerText = movie.title || movie.name;
     *    document.querySelector("#movie-description").innerText = movie.overview;
     *    if (movie.release_date) {
     *      document.querySelector("#release-date").innerText = `Release Date: ${movie.release_date}`;
     *    }
     *    renderWatchSimilar(similar.results);
     */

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

    /* ===== TODO 2 (MỐC 4): XỬ LÝ BÌNH LUẬN THEO TỪNG PHIM BẰNG LOCALSTORAGE =====
     * 1. Đọc người dùng hiện tại & dựng khung bình luận:
     *    const user = JSON.parse(localStorage.getItem("currentUser"));
     *    const commentForm = renderCommentBoxUI(user);
     *    renderComments();
     *
     * 2. Bắt sự kiện submit lưu bình luận mới vào key `comments-${movieId}`:
     *    commentForm.addEventListener("submit", (event) => {
     *      event.preventDefault();
     *      if (!user) return signIn();
     *
     *      const content = document.getElementById("comment").value.trim();
     *      if (!content) return;
     *
     *      const commentKey = `comments-${movieId}`;
     *      const comments = JSON.parse(localStorage.getItem(commentKey) || "[]");
     *      comments.push({
     *        title: content,
     *        user: { username: user.username },
     *        createdAt: Date.now(),
     *      });
     *      localStorage.setItem(commentKey, JSON.stringify(comments));
     *      document.getElementById("comment").value = "";
     *      renderComments();
     *    });
     */
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const commentForm = renderCommentBoxUI(user);
    renderComments();






  } catch (error) {
    console.error("Lỗi tải trang xem phim:", error);
  } finally {
    /* ===== CODE CÓ SẴN: TẮT MÀN HÌNH LOADING ===== */
    document.querySelector(".backdrop").classList.add("backdrop-hidden");
  }
})();
