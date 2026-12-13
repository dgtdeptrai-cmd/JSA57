// Tải Anime Nhật nổi bật, lọc chủ đề và dựng hàng xem dở.
const LA = window.ListAnime;
// Lấy các vùng giao diện cần cập nhật bằng dữ liệu từ TMDB/localStorage.
const resultBox = document.querySelector("#anime-results");
const continueBox = document.querySelector("#continue-list");
const topicButtons = document.querySelectorAll("#topic-filters [data-genre]");
let activeGenre = "",
  cachedAnime = [];

function renderHomeAnime(items) {
  // Áp dụng chủ đề được chọn rồi dựng các thẻ anime.
  const filtered = activeGenre
    ? items.filter((item) =>
        (item.genre_ids || []).includes(Number(activeGenre)),
      )
    : items;
  resultBox.innerHTML = filtered.length
    ? filtered.map(LA.card).join("")
    : '<div class="empty-state">Chủ đề này chưa có kết quả trong trang hiện tại.</div>';
}
function renderContinue() {
  // Hiện danh sách xem dở thuộc tài khoản hiện tại.
  const list = LA.continueWatching(),
    section = document.querySelector("#continue-section");
  section.hidden = !list.length;
  continueBox.innerHTML = list
    .map(
      (item) =>
        `<a class="continue-card" href="./watch.html?id=${encodeURIComponent(item.id)}&s=${item.season}&e=${item.episode}"><img src="${LA.image(item.poster_path, "w185")}" alt=""><div><h3>${LA.escapeHtml(item.name)}</h3><p>Tiếp tục · Tập ${item.episode}</p><div class="progress-track"><i class="progress-fill" data-progress="${item.total ? Math.min(100, Math.round((item.episode / item.total) * 100)) : 8}"></i></div></div></a>`,
    )
    .join("");
  continueBox.querySelectorAll("[data-progress]").forEach((bar) => {
    bar.style.width = `${bar.dataset.progress}%`;
  });
}
topicButtons.forEach((button) =>
  button.addEventListener("click", () => {
    topicButtons.forEach((item) =>
      item.classList.toggle("active", item === button),
    );
    activeGenre = button.dataset.genre;
    renderHomeAnime(cachedAnime);
  }),
);

(async () => {
  // Discover chỉ lấy Animation Nhật; sau đó dùng Swiper cho hàng gợi ý.
  renderContinue();
  try {
    const data = await LA.api("/discover/tv", {
      with_genres: 16,
      with_original_language: "ja",
      with_origin_country: "JP",
      sort_by: "popularity.desc",
      include_adult: false,
      page: 1,
    });
    cachedAnime = (data.results || []).filter(LA.japaneseAnime);
    renderHomeAnime(cachedAnime);
    const recommend = document.querySelector("#recommend-list");
    recommend.innerHTML = cachedAnime
      .slice(0, 10)
      .map((item) => `<div class="swiper-slide">${LA.card(item)}</div>`)
      .join("");
    if (window.Swiper && recommend.children.length)
      new Swiper("#recommend-swiper", {
        slidesPerView: 2,
        spaceBetween: 16,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: { 560: { slidesPerView: 3 }, 820: { slidesPerView: 5 } },
      });
    const featured = cachedAnime.find((item) => item.backdrop_path);
    if (featured) {
      const hero = document.querySelector("#hero");
      hero.style.backgroundImage = `linear-gradient(90deg,#100d1cf2,#100d1c55 72%),linear-gradient(0deg,#100d1c 0,transparent 65%),url('${LA.image(featured.backdrop_path, "w1280")}')`;
    }
  } catch (error) {
    LA.showError(resultBox, error);
  }
})();
