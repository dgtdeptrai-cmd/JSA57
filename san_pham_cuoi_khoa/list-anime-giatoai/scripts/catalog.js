// Danh mục tổng hợp các trang anime/chủ đề của website cũ thành một trang lọc.
const LA = window.ListAnime,
  box = document.querySelector("#catalog-results"),
  caption = document.querySelector("#catalog-caption"),
  pages = document.querySelector("#catalog-pages"),
  search = document.querySelector("#catalog-query"),
  sort = document.querySelector("#catalog-sort");
let genre = "",
  page = 1,
  query = "",
  responsePage = 1,
  cache = [];
async function loadCatalog() {
  box.innerHTML =
    '<div class="loading"><img src="./assets/loading.svg" alt="">Đang tải danh mục…</div>';
  try {
    const data = await LA.api("/discover/tv", {
      with_genres: genre ? `16,${genre}` : 16,
      with_original_language: "ja",
      with_origin_country: "JP",
      sort_by:
        sort.value === "rating"
          ? "vote_average.desc"
          : sort.value === "title"
            ? "name.asc"
            : "popularity.desc",
      "vote_count.gte": sort.value === "rating" ? 10 : 0,
      page: responsePage,
    });
    cache = (data.results || []).filter(LA.japaneseAnime);
    renderCatalog(data.total_pages || 1);
  } catch (error) {
    LA.showError(box, error);
  }
}
function renderCatalog(totalPages) {
  let list = cache.filter((item) =>
    (item.name || "").toLowerCase().includes(query),
  );
  if (sort.value === "title")
    list.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  else if (sort.value === "rating")
    list.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
  box.innerHTML = list.length
    ? list.map(LA.card).join("")
    : '<div class="empty-state">Không tìm thấy Anime Nhật phù hợp trong trang này.</div>';
  caption.textContent = `Trang ${page} · ${list.length} Anime hiển thị`;
  pages.innerHTML = `<button data-page="${Math.max(1, page - 1)}" ${page === 1 ? "disabled" : ""}>← Trước</button><button class="active">${page}</button><button data-page="${Math.min(totalPages, page + 1)}" ${page >= totalPages ? "disabled" : ""}>Sau →</button>`;
}
document.querySelector("#catalog-genres").addEventListener("click", (event) => {
  const button = event.target.closest("[data-genre]");
  if (!button) return;
  document
    .querySelectorAll("#catalog-genres .chip")
    .forEach((item) => item.classList.toggle("active", item === button));
  genre = button.dataset.genre;
  page = 1;
  responsePage = 1;
  loadCatalog();
});
search.addEventListener("input", () => {
  query = search.value.trim().toLowerCase();
  renderCatalog(500);
});
sort.addEventListener("change", () => {
  page = 1;
  responsePage = 1;
  loadCatalog();
});
pages.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button || button.disabled) return;
  page = Number(button.dataset.page);
  responsePage = page;
  loadCatalog();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
loadCatalog();
