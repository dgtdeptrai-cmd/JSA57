// Tìm TV Anime theo từ khóa rồi chỉ giữ hoạt hình Nhật.
const LA = window.ListAnime;
// Đọc q/page từ URL để tìm kiếm có thể chia sẻ hoặc tải lại trang.
const params = new URLSearchParams(location.search);
const input = document.querySelector("#query"), form = document.querySelector("#search-form");
const results = document.querySelector("#search-results"), caption = document.querySelector("#result-caption"), pager = document.querySelector("#pagination");
let page = Math.max(1, Number(params.get("page") || 1));
input.value = params.get("q") || "";
async function searchAnime() {
  const query = input.value.trim();
  results.innerHTML = '<div class="loading"><img src="./assets/loading.svg" alt="">Đang tìm…</div>';
  pager.innerHTML = "";
  if (!query) { results.innerHTML = '<div class="empty-state">Nhập tên Anime để bắt đầu tìm kiếm.</div>'; caption.textContent = ""; return; }
  try {
    // Search TV nhận từ khóa; bộ lọc phía client giữ lại Animation tiếng Nhật.
    const data = await LA.api("/search/tv", { query, page, include_adult: false });
    const anime = (data.results || []).filter(LA.japaneseAnime);
    caption.textContent = `${anime.length} kết quả Anime Nhật · Trang ${page}`;
    results.innerHTML = anime.length ? anime.map(LA.card).join("") : '<div class="empty-state">Không tìm thấy Anime Nhật phù hợp.</div>';
    if (data.total_pages > 1) pager.innerHTML = `<button data-page="${Math.max(1,page-1)}" ${page===1?"disabled":""}>← Trước</button><button class="active">${page}</button><button data-page="${Math.min(data.total_pages,page+1)}">Sau →</button>`;
  } catch (error) { LA.showError(results, error); }
}
form.addEventListener("submit", event => { event.preventDefault(); page = 1; const next = new URL(location.href); next.searchParams.set("q", input.value.trim()); next.searchParams.delete("page"); history.replaceState({}, "", next); searchAnime(); });
pager.addEventListener("click", event => { const button = event.target.closest("[data-page]"); if (!button) return; page = Number(button.dataset.page); const next = new URL(location.href); next.searchParams.set("page", page); history.replaceState({}, "", next); searchAnime(); window.scrollTo({ top: 0, behavior: "smooth" }); });
searchAnime();
