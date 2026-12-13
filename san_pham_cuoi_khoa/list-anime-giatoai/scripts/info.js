// Hiển thị thông tin Anime, diễn viên lồng tiếng và gợi ý tương tự.
const LA = window.ListAnime;
// Trang này cần ?id=TMDB_ID để biết cần tải anime nào.
const id = new URLSearchParams(location.search).get("id"), root = document.querySelector("#info-content");
if (!id) root.innerHTML = '<div class="notice error">Thiếu mã Anime. Hãy tìm một tựa phim trước.</div>';
else (async () => {
  try {
    // Tải thông tin, dàn diễn viên lồng tiếng và gợi ý cùng lúc.
    const [anime, credits, similar] = await Promise.all([
      LA.api(`/tv/${encodeURIComponent(id)}`, { language: "ja-JP" }),
      LA.api(`/tv/${encodeURIComponent(id)}/credits`, { language: "ja-JP" }),
      LA.api(`/tv/${encodeURIComponent(id)}/similar`, { language: "ja-JP", page: 1 }),
    ]);
    if (!LA.japaneseAnime(anime)) throw new Error("Mã này không thuộc Anime Nhật. Hãy tìm Anime từ thư viện ListAnime.");
    // /credits cung cấp danh sách diễn viên và tên nhân vật họ lồng tiếng.
    const voices = (credits.cast || []).slice(0, 8);
    const suggestions = (similar.results || []).filter(LA.japaneseAnime).slice(0, 5);
    root.innerHTML = `<section class="section anime-detail"><img class="detail-poster" src="${LA.image(anime.poster_path)}" alt="Poster ${LA.escapeHtml(anime.name)}"><div class="detail-copy"><span class="eyebrow">${LA.escapeHtml(anime.original_language?.toUpperCase() || "JA")} · ANIME</span><h1>${LA.escapeHtml(anime.name)}</h1><div class="meta-line"><span>★ ${Number(anime.vote_average||0).toFixed(1)}</span><span>${LA.escapeHtml((anime.first_air_date||"").slice(0,4))}</span><span>${anime.number_of_seasons} mùa</span><span>${anime.number_of_episodes} tập</span></div><p>${LA.escapeHtml(anime.overview || "Chưa có mô tả cho Anime này.")}</p><a class="button" href="./watch.html?id=${encodeURIComponent(anime.id)}&s=1&e=1">Xem ngay →</a></div></section><section class="section"><div class="section-heading"><div><h2>Dàn diễn viên lồng tiếng</h2><p>Diễn viên và vai diễn được TMDB ghi nhận.</p></div></div><div class="voice-list">${voices.map(person=>`<div class="voice"><strong>${LA.escapeHtml(person.name)}</strong><small>${LA.escapeHtml(person.character||"Vai diễn")}</small></div>`).join("") || '<p class="muted">Chưa có thông tin diễn viên lồng tiếng.</p>'}</div></section><section class="section"><div class="section-heading"><div><h2>Có thể bạn cũng thích</h2></div></div><div class="anime-grid">${suggestions.map(LA.card).join("") || '<p class="muted">Chưa có gợi ý tương tự.</p>'}</div></section>`;
    document.title = `${anime.name} — ListAnime`;
  } catch (error) { LA.showError(root, error); }
})();
