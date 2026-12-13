// Bảng xếp hạng theo cụm 25 anime và CRUD tủ yêu thích.
const LA = window.ListAnime;
const topBox = document.querySelector("#top-anime");
const favoriteBox = document.querySelector("#favorite-list");
const status = document.querySelector("#ranking-status");
const segmentButtons = document.querySelectorAll("#ranking-segments [data-segment]");
let currentSegment = 1;

function renderFavorites() {
  const list = LA.favorites();
  favoriteBox.innerHTML = list.length
    ? list.map(item => `<div>${LA.card(item)}<div class="favorite-actions"><button class="favorite-button" data-rename="${item.id}">Đổi tên</button><button class="favorite-button active" data-remove="${item.id}">Xóa</button></div></div>`).join("")
    : '<div class="empty-state">Tủ yêu thích đang trống. Mở trang Anime và nhấn “Thêm vào yêu thích”.</div>';
}

favoriteBox.addEventListener("click", event => {
  const remove = event.target.closest("[data-remove]");
  const rename = event.target.closest("[data-rename]");
  if (remove) {
    LA.saveFavorites(LA.favorites().filter(item => String(item.id) !== remove.dataset.remove));
    renderFavorites();
  } else if (rename) {
    const list = LA.favorites();
    const item = list.find(entry => String(entry.id) === rename.dataset.rename);
    const name = prompt("Tên hiển thị trong tủ yêu thích:", item?.name || "");
    if (name?.trim()) { item.name = name.trim(); LA.saveFavorites(list); renderFavorites(); }
  }
});

async function loadSegment(segment) {
  currentSegment = segment;
  status.textContent = `Đang tải hạng ${(segment - 1) * 25 + 1}–${segment * 25}…`;
  topBox.innerHTML = '<div class="loading"><img src="./assets/loading.svg" alt="">Đang tải anime…</div>';
  segmentButtons.forEach(button => button.classList.toggle("active", Number(button.dataset.segment) === segment));
  try {
    // Discover sắp xếp điểm cao và lọc Anime Nhật trước khi chia thành 4 trang.
    const firstPage = Math.ceil(((segment - 1) * 25 + 1) / 20);
    const [first, second] = await Promise.all([firstPage, firstPage + 1].map(page => LA.api("/discover/tv", {
      with_genres: 16, with_original_language: "ja", with_origin_country: "JP",
      sort_by: "vote_average.desc", "vote_count.gte": 20, page,
    })));
    const combined = [...(first.results || []), ...(second.results || [])]
      .filter(LA.japaneseAnime)
      .filter((item, index, all) => all.findIndex(other => other.id === item.id) === index);
    const start = ((segment - 1) * 25) % 20;
    const anime = combined.slice(start, start + 25);
    status.textContent = `Hạng ${(segment - 1) * 25 + 1}–${segment * 25} · ${anime.length} kết quả`;
    topBox.innerHTML = anime.length ? anime.map(LA.card).join("") : '<div class="empty-state">TMDB chưa có đủ Anime Nhật cho chặng này.</div>';
  } catch (error) { LA.showError(topBox, error); }
}

segmentButtons.forEach(button => button.addEventListener("click", () => loadSegment(Number(button.dataset.segment))));
renderFavorites();
loadSegment(currentSegment);
