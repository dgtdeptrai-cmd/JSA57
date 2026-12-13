// Cấu hình chung và các tiện ích dùng trên mọi trang.
window.ListAnime = (() => {
  // 1) Thông tin kết nối TMDB. Chỉ điền một trong hai loại thông tin xác thực.
  const TMDB_API_KEY = "YOUR_TMDB_API_KEY"; // Dán TMDB API key v3 của bạn vào đây.
  const TMDB_READ_ACCESS_TOKEN = ""; // Có thể dùng Read Access Token thay cho API key.
  const API = "https://api.themoviedb.org/3";
  const IMG = "https://image.tmdb.org/t/p/";
  const apiKey = () => store.get("TMDB_API_KEY") || TMDB_API_KEY;
  const store = {
    // Đọc JSON từ localStorage; fallback giúp trang không lỗi khi chưa có dữ liệu.
    get(key, fallback = null) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
      catch { return fallback; }
    },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  };
  const currentUser = () => store.get("currentUser");
  // Các khóa yêu thích và xem dở gắn với email của người đang đăng nhập.
  const username = () => currentUser()?.username || "guest";
  const favoritesKey = () => `anime_favorites_${username()}`;
  const watchingKey = () => `anime_watching_${username()}`;
  function migrateGuestData() {
    // Chuyển dữ liệu khách sang tài khoản sau khi đăng nhập/đăng ký.
    const mergeById = (oldList, newList) => [...newList, ...oldList.filter(old => !newList.some(item => String(item.id) === String(old.id)))];
    store.set(favoritesKey(), mergeById(store.get("anime_favorites_guest", []), favorites()));
    store.set(watchingKey(), mergeById(store.get("anime_watching_guest", []), continueWatching()));
  }
  async function api(path, params = {}) {
    // Tạo URL TMDB, gắn API key hoặc Bearer token, rồi báo lỗi dễ hiểu.
    const url = new URL(`${API}${path}`);
    const key = apiKey();
    if (key && key !== "YOUR_TMDB_API_KEY") url.searchParams.set("api_key", key);
    Object.entries(params).forEach(([key, value]) => value != null && url.searchParams.set(key, value));
    const headers = TMDB_READ_ACCESS_TOKEN ? { Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`, Accept: "application/json" } : { Accept: "application/json" };
    if (!TMDB_READ_ACCESS_TOKEN && (!key || key === "YOUR_TMDB_API_KEY")) throw new Error("TMDB_API_KEY_MISSING: hãy nhập khóa TMDB bằng nút Cấu hình TMDB trên thanh điều hướng.");
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(`TMDB trả về lỗi ${response.status}.`);
    return response.json();
  }
  const japaneseAnime = item => item?.original_language === "ja" && (item.genre_ids || item.genres?.map(g => g.id) || []).includes(16);
  // Chỉ giữ TV có ngôn ngữ gốc Nhật và genre Animation (ID 16).
  const favorites = () => store.get(favoritesKey(), []);
  const saveFavorites = list => store.set(favoritesKey(), list);
  function toggleFavorite(item) {
    // Thêm/xóa anime theo ID, tránh lưu một phim nhiều lần.
    const list = favorites();
    const exists = list.some(x => String(x.id) === String(item.id));
    store.set(favoritesKey(), exists ? list.filter(x => String(x.id) !== String(item.id)) : [{ id: item.id, name: item.name || item.title, poster_path: item.poster_path }, ...list]);
    return !exists;
  }
  function saveProgress(item, season, episode) {
    // Cập nhật tập gần nhất và đưa anime đó lên đầu danh sách xem dở.
    const current = store.get(watchingKey(), []).filter(x => String(x.id) !== String(item.id));
    current.unshift({ id: item.id, name: item.name, poster_path: item.poster_path, season, episode, total: item.number_of_episodes || 0, updatedAt: Date.now() });
    store.set(watchingKey(), current.slice(0, 30));
  }
  const continueWatching = () => store.get(watchingKey(), []);
  const image = (path, size = "w500") => path ? `${IMG}${size}${path}` : "";
  // Tạo header chung và thẻ anime để các trang dùng lại một giao diện.
  function header(active = "") {
    const user = currentUser();
    return `<header class="site-header"><a class="brand" href="./index.html"><img src="./assets/logo.svg" alt="">List<span>Anime</span></a><nav><a class="${active === "home" ? "active" : ""}" href="./index.html">Khám phá</a><a href="./catalog.html">Danh mục</a><a class="${active === "ranking" ? "active" : ""}" href="./ranking.html">Bảng xếp hạng</a><a href="./about.html">Giới thiệu</a></nav><form class="quick-search" action="./search.html"><input name="q" placeholder="Tìm anime..." aria-label="Tìm anime"><button aria-label="Tìm kiếm">⌕</button></form><div class="user-links">${user ? `<span>Chào, ${escapeHtml(user.name)}</span><button class="link-button" data-logout>Thoát</button>` : '<a href="./login.html">Đăng nhập</a><a class="button small" href="./register.html">Tham gia</a>'}<button class="link-button" data-api-key-toggle>Cấu hình TMDB</button></div></header>`;
  }
  function escapeHtml(value = "") { return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function card(item) {
    return `<a class="anime-card" href="./info.html?id=${encodeURIComponent(item.id)}"><div class="poster">${item.poster_path ? `<img loading="lazy" src="${image(item.poster_path)}" alt="${escapeHtml(item.name || item.title)}">` : '<div class="no-poster">ListAnime</div>'}<span class="rating">★ ${Number(item.vote_average || 0).toFixed(1)}</span></div><div class="card-copy"><h3>${escapeHtml(item.name || item.title || "Anime")}</h3><p>${escapeHtml((item.first_air_date || "").slice(0, 4))}</p></div></a>`;
  }
  function showError(target, error) { target.innerHTML = `<div class="notice error">${escapeHtml(error.message || "Không thể tải nội dung.")} ${String(error.message).includes("TMDB_API_KEY") ? 'Nhấn “Cấu hình TMDB” trên thanh điều hướng để nhập khóa.' : "Thử tải lại sau."}</div>`; }
  // Header, form tìm nhanh và chatbot được gắn sau khi HTML đã dựng xong.
  document.addEventListener("click", event => {
    if (event.target.closest("[data-logout]")) { store.set("currentUser", null); location.reload(); }
  });
  document.addEventListener("DOMContentLoaded", () => {
    const mount = document.querySelector("#app-header");
    if (mount) mount.innerHTML = header(location.pathname.endsWith("index.html") ? "home" : location.pathname.endsWith("ranking.html") ? "ranking" : "");
    document.body.insertAdjacentHTML("beforeend", `<aside class="api-key-panel"><form id="api-key-form" hidden><label for="api-key-input">TMDB API key v3</label><p>Nhập khóa TMDB để tải dữ liệu. Khóa chỉ lưu trong localStorage của trình duyệt này.</p><div><input id="api-key-input" type="password" autocomplete="off" placeholder="Nhập API key"><button class="button small">Lưu khóa</button></div></form></aside>`);
    const keyForm = document.querySelector("#api-key-form");
    document.querySelector("[data-api-key-toggle]")?.addEventListener("click", () => { keyForm.hidden = !keyForm.hidden; });
    keyForm.addEventListener("submit", event => {
      event.preventDefault();
      const value = document.querySelector("#api-key-input").value.trim();
      if (!value) return;
      store.set("TMDB_API_KEY", value);
      location.reload();
    });
    document.body.insertAdjacentHTML("beforeend", `<aside class="chat-widget"><button class="chat-toggle" aria-expanded="false">✦ Gợi ý Anime</button><div class="chat-panel" hidden><strong>Trợ lý gợi ý Anime</strong><p>Cho mình biết bạn muốn xem thể loại nào.</p><form id="suggestion-form"><input id="suggestion-query" placeholder="Ví dụ: hành động, giả tưởng…" aria-label="Mô tả anime muốn xem"><button class="button small">Gợi ý</button></form><div id="suggestion-answer" aria-live="polite"></div></div></aside>`);
    const toggle = document.querySelector(".chat-toggle"), panel = document.querySelector(".chat-panel");
    toggle.addEventListener("click", () => { panel.hidden = !panel.hidden; toggle.setAttribute("aria-expanded", String(!panel.hidden)); });
    document.querySelector("#suggestion-form").addEventListener("submit", async event => {
      event.preventDefault();
      const query = document.querySelector("#suggestion-query").value.toLowerCase();
      const answer = document.querySelector("#suggestion-answer");
      const topics = [["action",10759],["hành động",10759],["phiêu lưu",10759],["fantasy",10765],["giả tưởng",10765],["isekai",10765],["hài",35],["tình cảm",10749],["romance",10749],["drama",18]];
      const match = topics.find(([word]) => query.includes(word));
      answer.innerHTML = '<p class="muted">Đang tìm Anime Nhật phù hợp…</p>';
      try {
        const data = await api("/discover/tv", { with_genres: match ? `16,${match[1]}` : 16, with_original_language: "ja", with_origin_country: "JP", sort_by: "vote_average.desc", "vote_count.gte": 30, page: 1 });
        const picks = (data.results || []).filter(japaneseAnime).slice(0,3);
        answer.innerHTML = picks.length ? `<p class="muted">${match ? `Thử các Anime ${escapeHtml(match[0])} này nhé:` : "Đây là vài Anime Nhật được đánh giá tốt:"}</p>${picks.map(item=>`<a class="chat-pick" href="./info.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)} <span>★ ${Number(item.vote_average||0).toFixed(1)}</span></a>`).join("")}` : '<p class="muted">Chưa có gợi ý phù hợp. Thử từ khóa Action, Fantasy, Isekai hoặc Hài.</p>';
      } catch (error) { answer.innerHTML = `<p class="muted">${escapeHtml(error.message)}</p>`; }
    });
  });
  return { api, store, currentUser, migrateGuestData, continueWatching, japaneseAnime, favorites, saveFavorites, toggleFavorite, saveProgress, image, header, card, showError, escapeHtml };
})();
