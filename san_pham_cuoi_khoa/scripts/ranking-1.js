
      const shows = [
        [
          "Sousou no Frieren",
          9.32,
          "TV",
          "Fantasy, Adventure, Slice of Life",
          "https://ik.imagekit.io/ysftj917d/jikan/images/anime/1015/138006l.webp?tr=w-3840%2Cf-auto%2Cpr-true",
          "Madhouse • Frieren: Beyond Journey’s End",
        ],
        [
          "Fullmetal Alchemist: Brotherhood",
          9.1,
          "TV",
          "Action, Adventure, Drama",
          "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
          "Bones • Hành trình Hòn đá Triết gia",
        ],
        [
          "Steins;Gate",
          9.07,
          "TV",
          "Sci-Fi, Suspense",
          "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9253-7pdcVzQSkKxT.jpg",
          "White Fox • Du hành thời gian",
        ],
        [
          "Gintama°",
          9.06,
          "TV",
          "Comedy, Sci-Fi",
          "https://ogre.natalie.mu/media/news/comic/2026/0203/gintama_anime_key.jpg?imdensity=1&impolicy=hq&imwidth=1460",
          "Bandai Namco Pictures",
        ],
        [
          "Attack on Titan Season 3 Part 2",
          9.05,
          "TV",
          "Action, Drama",
          "https://cdn.myanimelist.net/images/anime/1517/100633l.jpg",
          "WIT Studio • Bí mật sau bức tường",
        ],
        [
          "Hunter x Hunter (2011)",
          9.04,
          "TV",
          "Action, Adventure",
          "https://cdn.myanimelist.net/images/anime/1337/99013l.jpg",
          "Madhouse • Gon và hành trình Hunter",
        ],
        [
          "Bleach: Thousand-Year Blood War",
          9.02,
          "TV",
          "Action, Supernatural",
          "https://cdn.myanimelist.net/images/anime/1908/135431l.jpg",
          "Studio Pierrot",
        ],
        [
          "Koe no Katachi",
          8.93,
          "Movie",
          "Drama, Romance",
          "https://image.tmdb.org/t/p/original/ueglFjc3senPqa9nvlfzGBiOrnY.jpg",
          "Kyoto Animation • A Silent Voice",
        ],
        [
          "Monster",
          8.88,
          "TV",
          "Mystery, Thriller",
          "https://cdn.myanimelist.net/images/anime/10/18793l.jpg",
          "Madhouse • Một cuộc đấu trí đen tối",
        ],
        [
          "Kimi no Na wa.",
          8.84,
          "Movie",
          "Romance, Supernatural",
          "https://miro.medium.com/1%2AbjJdW5O3JEIKIVJFvDlHZg.jpeg",
          "CoMix Wave Films • Your Name.",
        ],
        [
          "Vinland Saga Season 2",
          8.8,
          "TV",
          "Action, Drama",
          "https://manganim.fr/cdn/shop/articles/Vinland_Saga_1080x.jpg?v=1687264500",
          "MAPPA • Con đường chuộc lỗi",
        ],
        [
          "Oshi no Ko",
          8.67,
          "TV",
          "Drama, Supernatural",
          "https://ogre.natalie.mu/media/news/eiga/2024/0208/ichigoproduction_20240208_01.jpg?imdensity=1&impolicy=lt&imwidth=1200",
          "Doga Kobo • Ánh đèn sân khấu",
        ],
        ["Gintama: The Final", 8.66, "Movie", "Action, Comedy", "https://cdn.myanimelist.net/images/anime/1245/113856l.jpg", "Bandai Namco Pictures"],
        ["Kaguya-sama: Love is War", 8.65, "TV", "Comedy, Romance", "https://cdn.myanimelist.net/images/anime/1295/106551l.jpg", "A-1 Pictures"],
        ["Mob Psycho 100 II", 8.63, "TV", "Action, Supernatural", "https://cdn.myanimelist.net/images/anime/1918/96303l.jpg", "Bones"],
        ["Haikyuu!! To the Top", 8.62, "TV", "Comedy, Sports", "https://www.manga-sanctuary.com/img/f/61821-haikyu-to-the-top.jpg", "Production I.G"],
        ["Cowboy Bebop", 8.75, "TV", "Sci-Fi, Space", "https://cdn.myanimelist.net/images/anime/4/19644l.jpg", "Sunrise"],
        ["Neon Genesis Evangelion", 8.35, "TV", "Mecha, Drama", "https://cdn.myanimelist.net/images/anime/1314/108941l.jpg", "Gainax"],
        ["Code Geass", 8.70, "TV", "Mecha, Drama", "https://cdn.myanimelist.net/images/anime/1032/135088l.jpg", "Sunrise"],
        ["Death Note", 8.62, "TV", "Mystery, Supernatural", "https://cdn.myanimelist.net/images/anime/1079/138100l.jpg", "Madhouse"],
        ["Jujutsu Kaisen 2nd Season", 8.76, "TV", "Action, Supernatural", "https://cdn.myanimelist.net/images/anime/1792/138022l.jpg", "MAPPA"],
        ["Demon Slayer: Entertainment District", 8.74, "TV", "Action, Historical", "https://cdn.myanimelist.net/images/anime/1908/120036l.jpg", "ufotable"],
        ["One Piece", 8.72, "TV", "Action, Adventure", "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg", "Toei Animation"],
        ["Naruto: Shippuuden", 8.28, "TV", "Action, Adventure", "https://cdn.myanimelist.net/images/anime/1565/111305l.jpg", "Studio Pierrot"],
        ["Legend of the Galactic Heroes", 9.02, "TV", "Sci-Fi, Drama", "https://cdn.myanimelist.net/images/anime/13/13225l.jpg", "Artland"],
      ].map((s, i) => ({
        title: s[0],
        score: s[1],
        type: s[2],
        genres: s[3],
        image: s[4],
        info: s[5],
        rank: i + 1,
        saved: false,
      }));
      let type = "all",
        segment = 1;
      const ranking = document.querySelector("#ranking");
      function draw() {
        let data = shows.filter(
          (s) =>
            type === "all" ||
            (type === "tv"
              ? s.type === "TV"
              : type === "movie"
                ? s.type === "Movie"
                : s.rank % 3 === 0),
        );
        if (sort.value === "title")
          data.sort((a, b) => a.title.localeCompare(b.title));
        else data.sort((a, b) => a.rank - b.rank);
        const start = (segment - 1) * 25;
        data = data.slice(start, start + 25);
        ranking.innerHTML = data.length
          ? data
              .map(
                (s) =>
                  `<article class="item ${s.rank <= 3 ? "top" : ""}"><div class="rank">${s.rank}</div><div class="details"><img class="poster" src="${s.image}" alt="${s.title}"><div><h2>${s.title}</h2><p>${s.info}</p><div class="chips">${s.genres
                    .split(", ")
                    .map((g) => `<span>${g}</span>`)
                    .join(
                      "",
                    )}</div></div></div><div class="score">★ ${s.score}<div class="votes">${650 - s.rank * 13}K votes</div></div><button class="add ${s.saved ? "saved" : ""}" data-rank="${s.rank}">${s.saved ? "✓ Đã lưu" : "+ Thêm vào List"}</button></article>`,
              )
              .join("")
          : '<div class="empty">Không có anime phù hợp.</div>';
        status.textContent = `Đang hiển thị ${segment === 1 ? "1 – 25" : segment === 2 ? "26 – 50" : segment === 3 ? "51 – 75" : "76 – 100"} trong Top 100`;
      }
      tabs.onclick = (e) => {
        let b = e.target.closest("[data-type]");
        if (!b) return;
        type = b.dataset.type;
        tabs
          .querySelectorAll(".tab")
          .forEach((x) => x.classList.toggle("active", x === b));
        draw();
      };
      segments.onclick = (e) => {
        let b = e.target.closest("[data-segment]");
        if (!b) return;
        segment = +b.dataset.segment;
        segments
          .querySelectorAll(".segment")
          .forEach((x) => x.classList.toggle("active", x === b));
        draw();
      };
      sort.onchange = draw;
      ranking.onclick = (e) => {
        let b = e.target.closest("[data-rank]");
        if (!b) return;
        let s = shows.find((x) => x.rank === +b.dataset.rank);
        s.saved = !s.saved;
        draw();
      };
      draw();
    

/* Hành vi dùng chung cho AnimeList. Dữ liệu demo được lưu trên trình duyệt. */
(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  // Menu mobile, hộp thoại và bàn phím.
  const menu = $("#menu"), mobileNav = $("#mobileNav");
  if (menu && mobileNav) menu.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    if (menu.textContent.trim() === "☰" || menu.textContent.trim() === "×") menu.textContent = open ? "×" : "☰";
  });
  if (mobileNav) mobileNav.addEventListener("click", e => {
    if (e.target.closest("a")) { mobileNav.classList.remove("open"); menu?.setAttribute("aria-expanded", "false"); }
  });
  const closeDialogs = () => {
    document.querySelectorAll(".modal.open, .modal.show").forEach(el => el.classList.remove("open", "show"));
    document.body.classList.remove("modal-open");
  };
  document.addEventListener("click", e => {
    if (e.target.closest("#close, #closeModal, .modal-close")) closeDialogs();
    if (e.target.matches(".modal")) closeDialogs();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeDialogs(); });
  document.addEventListener("click", e => {
    const opener = e.target.closest(".card, .discussion");
    if (opener && $(".modal.open, .modal.show")) document.body.classList.add("modal-open");
  });

  // Danh sách anime đã lưu, đồng bộ giữa các trang.
  const savedKey = "animelistSaved";
  const syncSavedButtons = () => {
    const saved = new Set(read(savedKey, []));
    document.querySelectorAll(".add[data-rank]").forEach(button => {
      const key = `${location.pathname.split("/").pop()}:${button.dataset.rank}`;
      // Rank là khóa ổn định trên bảng xếp hạng; cùng hạng ở trang khác không bị trùng.
      const globalKey = `rank:${button.dataset.rank}`;
      const active = saved.has(globalKey) || saved.has(key);
      button.classList.toggle("saved", active);
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "✓ Đã lưu" : "+ Thêm vào List";
    });
  };
  document.addEventListener("click", e => {
    const button = e.target.closest(".add[data-rank]");
    if (!button) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const saved = new Set(read(savedKey, []));
    const key = `rank:${button.dataset.rank}`;
    saved.has(key) ? saved.delete(key) : saved.add(key);
    write(savedKey, [...saved]);
    syncSavedButtons();
    button.setAttribute("title", saved.has(key) ? "Đã thêm vào danh sách của bạn" : "Đã xóa khỏi danh sách");
  }, true);
  if (document.querySelector("#ranking")) {
    new MutationObserver(syncSavedButtons).observe($("#ranking"), { childList: true });
    syncSavedButtons();
  }

  // Đăng ký tài khoản demo: kiểm tra dữ liệu và lưu tài khoản cục bộ.
  const register = $("#registerForm");
  if (register) {
    const fields = Object.fromEntries(["fullName", "email", "password", "confirmPassword", "terms"].map(id => [id, $("#" + id)]));
    const notice = $("#notice");
    const error = (id, message) => { fields[id]?.setAttribute("aria-invalid", "true"); const box = $("#" + id + "Error"); if (box) box.textContent = message; };
    const clear = id => { fields[id]?.removeAttribute("aria-invalid"); const box = $("#" + id + "Error"); if (box) box.textContent = ""; };
    Object.keys(fields).forEach(id => fields[id]?.addEventListener(id === "terms" ? "change" : "input", () => clear(id)));
    document.querySelectorAll(".toggle[data-for]").forEach(btn => btn.addEventListener("click", () => {
      const input = fields[btn.dataset.for]; if (!input) return;
      input.type = input.type === "password" ? "text" : "password"; btn.textContent = input.type === "password" ? "Hiện" : "Ẩn";
    }));
    register.addEventListener("submit", e => {
      e.preventDefault(); e.stopImmediatePropagation(); let valid = true;
      const name = fields.fullName.value.trim(), email = fields.email.value.trim().toLowerCase();
      const pass = fields.password.value, confirm = fields.confirmPassword.value;
      if (name.length < 2) { error("fullName", "Vui lòng nhập họ tên (ít nhất 2 ký tự)."); valid = false; } else clear("fullName");
      if (!/^\S+@\S+\.\S+$/.test(email)) { error("email", "Vui lòng nhập địa chỉ email hợp lệ."); valid = false; } else clear("email");
      if (pass.length < 8) { error("password", "Mật khẩu cần ít nhất 8 ký tự."); valid = false; } else clear("password");
      if (confirm !== pass || !confirm) { error("confirmPassword", "Mật khẩu xác nhận chưa khớp."); valid = false; } else clear("confirmPassword");
      if (!fields.terms.checked) { error("terms", "Bạn cần đồng ý với điều khoản để tiếp tục."); valid = false; } else clear("terms");
      if (!valid) return;
      const users = read("animelistUsers", []);
      if (users.some(user => user.email === email)) { error("email", "Email này đã được đăng ký."); return; }
      users.push({ name, email, password: pass }); write("animelistUsers", users);
      localStorage.setItem("animelistRegisteredEmail", email);
      if (notice) { notice.className = "notice success"; notice.textContent = "Tạo tài khoản thành công. Đang chuyển đến trang đăng nhập…"; }
      const button = $("#submit", register); if (button) button.disabled = true;
      setTimeout(() => location.assign("login.html"), 900);
    }, true);
  }

  // Đăng nhập kiểm tra tài khoản đã đăng ký, ghi nhớ email theo lựa chọn.
  const login = $("#loginForm");
  if (login) {
    const email = $("#email"), password = $("#password"), remember = $("#remember"), message = $("#message"), submit = $("#submit");
    const remembered = localStorage.getItem("animelistEmail") || localStorage.getItem("animelistRegisteredEmail");
    if (remembered && email && !email.value) { email.value = remembered; if (remember) remember.checked = true; }
    $("#toggle")?.addEventListener("click", e => { password.type = password.type === "password" ? "text" : "password"; e.currentTarget.textContent = password.type === "password" ? "Hiện" : "Ẩn"; });
    login.addEventListener("submit", e => {
      e.preventDefault(); e.stopImmediatePropagation();
      const mail = email.value.trim().toLowerCase();
      const showError = (input, text) => { input.setAttribute("aria-invalid", "true"); const box = $("#" + input.id + "Error"); if (box) box.textContent = text; };
      [email, password].forEach(input => { input.removeAttribute("aria-invalid"); const box = $("#" + input.id + "Error"); if (box) box.textContent = ""; });
      if (!mail) { showError(email, "Vui lòng nhập email."); return; }
      if (!password.value) { showError(password, "Vui lòng nhập mật khẩu."); return; }
      const account = read("animelistUsers", []).find(user => user.email === mail);
      if (!account) { showError(email, "Email chưa được đăng ký."); message.className = "message failure"; message.textContent = "Bạn chưa có tài khoản. Hãy đăng ký trước khi đăng nhập."; return; }
      if (account.password !== password.value) { showError(password, "Mật khẩu không chính xác."); message.className = "message failure"; message.textContent = "Thông tin đăng nhập chưa chính xác."; return; }
      if (remember?.checked) localStorage.setItem("animelistEmail", mail); else localStorage.removeItem("animelistEmail");
      write("animelistCurrentUser", { name: account.name, email: account.email });
      message.className = "message success"; message.textContent = `Đăng nhập thành công. Xin chào ${account.name}!`;
      if (submit) { submit.disabled = true; submit.textContent = "Đang chuyển trang…"; }
      setTimeout(() => location.assign("home.html"), 700);
    }, true);
    $("#forgot")?.addEventListener("click", e => { e.preventDefault(); message.className = "message failure"; message.textContent = "Chức năng đặt lại mật khẩu cần dịch vụ email; vui lòng tạo tài khoản mới để dùng bản demo."; });
  }
})();
