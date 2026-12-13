// Nạp tác phẩm nổi bật và mở hộp thoại các chủ đề cộng đồng.
const LA = window.ListAnime;
const featured = document.querySelector("#featured-anime");
(async () => {
  try {
    const data = await LA.api("/discover/tv", { with_genres: 16, with_original_language: "ja", with_origin_country: "JP", sort_by: "popularity.desc", page: 1 });
    const anime = (data.results || []).filter(LA.japaneseAnime).slice(0, 5);
    featured.innerHTML = anime.length ? anime.map(LA.card).join("") : '<div class="empty-state">Chưa có tác phẩm nổi bật.</div>';
  } catch (error) { LA.showError(featured, error); }
})();
const dialog = document.querySelector("#community-dialog");
document.querySelectorAll("[data-topic]").forEach(button => button.addEventListener("click", () => {
  document.querySelector("#dialog-title").textContent = button.dataset.topic;
  dialog.showModal();
}));
