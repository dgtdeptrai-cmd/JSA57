let shows = [
  [
    26,
    "Spirited Away",
    8.78,
    "Movie",
    "Adventure, Supernatural",
    "Studio Ghibli",
    "https://cdn.myanimelist.net/images/anime/6/79597l.jpg",
  ],
  [
    27,
    "Mob Psycho 100 II",
    8.77,
    "TV",
    "Action, Comedy",
    "Bones",
    "https://cdn.myanimelist.net/images/anime/1918/96303l.jpg",
  ],
  [
    28,
    "Gintama.",
    8.76,
    "TV",
    "Comedy, Sci-Fi",
    "Bandai Namco Pictures",
    "https://cdn.myanimelist.net/images/anime/3/72078l.jpg",
  ],
  [
    29,
    "Violet Evergarden",
    8.68,
    "TV",
    "Drama, Fantasy",
    "Kyoto Animation",
    "https://cdn.myanimelist.net/images/anime/1795/95088l.jpg",
  ],
  [
    30,
    "Made in Abyss",
    8.67,
    "TV",
    "Adventure, Fantasy",
    "Kinema Citrus",
    "https://cdn.myanimelist.net/images/anime/6/86733l.jpg",
  ],
  [
    31,
    "March Comes in Like a Lion 2nd Season",
    8.66,
    "TV",
    "Drama, Slice of Life",
    "Shaft",
    "https://cdn.myanimelist.net/images/anime/3/88469l.jpg",
  ],
  [
    32,
    "Bocchi the Rock!",
    8.65,
    "TV",
    "Comedy, Music",
    "CloverWorks",
    "https://cdn.myanimelist.net/images/anime/1448/127956l.jpg",
  ],
  [
    33,
    "86 Eighty-Six Part 2",
    8.64,
    "TV",
    "Drama, Sci-Fi",
    "A-1 Pictures",
    "https://cdn.myanimelist.net/images/anime/1328/120985l.jpg",
  ],
  [
    34,
    "Ping Pong the Animation",
    8.63,
    "TV",
    "Drama, Sports",
    "Tatsunoko Production",
    "https://cdn.myanimelist.net/images/anime/10/58041l.jpg",
  ],
  [
    35,
    "Kaguya-sama: Love is War - Ultra Romantic",
    8.62,
    "TV",
    "Comedy, Romance",
    "A-1 Pictures",
    "https://cdn.myanimelist.net/images/anime/1160/122627l.jpg",
  ],
  [
    36,
    "Mushishi Zoku Shou",
    8.61,
    "TV",
    "Fantasy, Mystery",
    "Artland",
    "https://cdn.myanimelist.net/images/anime/6/56787l.jpg",
  ],
  [
    37,
    "Fate/Zero 2nd Season",
    8.56,
    "TV",
    "Action, Fantasy",
    "ufotable",
    "https://cdn.myanimelist.net/images/anime/1522/117102l.jpg",
  ],
  [
    38,
    "Shouwa Genroku Rakugo Shinjuu",
    8.55,
    "TV",
    "Drama",
    "Studio Deen",
    "https://cdn.myanimelist.net/images/anime/8/77966l.jpg",
  ],
  [
    39,
    "Hajime no Ippo",
    8.54,
    "TV",
    "Comedy, Sports",
    "Madhouse",
    "https://cdn.myanimelist.net/images/anime/4/86334l.jpg",
  ],
  [
    40,
    "Tengen Toppa Gurren Lagann",
    8.53,
    "TV",
    "Action, Mecha",
    "Gainax",
    "https://cdn.myanimelist.net/images/anime/4/5123l.jpg",
  ],
  [
    41,
    "Mushoku Tensei II",
    8.52,
    "TV",
    "Adventure, Drama",
    "Studio Bind",
    "https://cdn.myanimelist.net/images/anime/1027/136104l.jpg",
  ],
  [
    42,
    "Berserk",
    8.51,
    "TV",
    "Action, Drama",
    "OLM",
    "https://cdn.myanimelist.net/images/anime/1384/119988l.jpg",
  ],
  [
    43,
    "Kingdom Season 3",
    8.5,
    "TV",
    "Action, Historical",
    "Studio Signpost",
    "https://cdn.myanimelist.net/images/anime/1460/112579l.jpg",
  ],
  [
    44,
    "Chihayafuru 3",
    8.49,
    "TV",
    "Drama, Romance",
    "Madhouse",
    "https://cdn.myanimelist.net/images/anime/1478/102087l.jpg",
  ],
  [
    45,
    "One Punch Man",
    8.48,
    "TV",
    "Action, Comedy",
    "Madhouse",
    "https://cdn.myanimelist.net/images/anime/12/76049l.jpg",
  ],
  [
    46,
    "Monogatari Series: Second Season",
    8.47,
    "TV",
    "Comedy, Mystery",
    "Shaft",
    "https://cdn.myanimelist.net/images/anime/1807/121779l.jpg",
  ],
  [
    47,
    "Aria the Origination",
    8.46,
    "TV",
    "Fantasy, Slice of Life",
    "Hal Film Maker",
    "https://cdn.myanimelist.net/images/anime/5/8506l.jpg",
  ],
  [
    48,
    "Ashita no Joe 2",
    8.45,
    "TV",
    "Drama, Sports",
    "TMS Entertainment",
    "https://cdn.myanimelist.net/images/anime/4/75509l.jpg",
  ],
  [
    49,
    "Kaguya-sama: Love is War Season 2",
    8.44,
    "TV",
    "Comedy, Romance",
    "A-1 Pictures",
    "https://cdn.myanimelist.net/images/anime/1764/106659l.jpg",
  ],
  [
    50,
    "Re:Zero Season 2",
    8.43,
    "TV",
    "Drama, Fantasy",
    "White Fox",
    "https://cdn.myanimelist.net/images/anime/1675/108046l.jpg",
  ],
].map((s) => ({
  rank: s[0],
  title: s[1],
  score: s[2],
  type: s[3],
  genres: s[4],
  info: s[5],
  image: s[6],
  saved: false,
}));
let type = "all";
const ranking = document.querySelector("#ranking"),
  sort = document.querySelector("#sort"),
  tabs = document.querySelector("#tabs");
function draw() {
  let data = shows.filter(
    (s) => type === "all" || s.type.toLowerCase() === type,
  );
  data.sort(
    sort.value === "title"
      ? (a, b) => a.title.localeCompare(b.title)
      : (a, b) => a.rank - b.rank,
  );
  ranking.innerHTML = data.length
    ? data
        .map(
          (s) =>
            `<article class="item"><div class="rank">${s.rank}</div><div class="details"><img class="poster" src="${s.image}" alt="Poster ${s.title}" onerror="this.onerror=null;this.src='https://placehold.co/104x148/00658d/ffffff?text='+encodeURIComponent(this.alt.replace('Poster ',''))"><div><h2>${s.title}</h2><p>${s.info}</p><div class="chips">${s.genres
              .split(", ")
              .map((g) => `<span>${g}</span>`)
              .join(
                "",
              )}</div></div></div><div class="score">★ ${s.score}<div class="votes">${1800 - s.rank * 19}K votes</div></div><button class="add ${s.saved ? "saved" : ""}" data-rank="${s.rank}">${s.saved ? "✓ Đã lưu" : "+ Thêm vào List"}</button></article>`,
        )
        .join("")
    : '<div class="empty">Không có anime phù hợp.</div>';
}
tabs.onclick = (e) => {
  const b = e.target.closest("[data-type]");
  if (!b) return;
  type = b.dataset.type;
  tabs
    .querySelectorAll(".tab")
    .forEach((x) => x.classList.toggle("active", x === b));
  draw();
};
sort.onchange = draw;
ranking.onclick = (e) => {
  const b = e.target.closest("[data-rank]");
  if (!b) return;
  const s = shows.find((x) => x.rank === +b.dataset.rank);
  s.saved = !s.saved;
  draw();
};
draw();

/* Hành vi dùng chung cho AnimeList. Dữ liệu demo được lưu trên trình duyệt. */
(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const write = (key, value) =>
    localStorage.setItem(key, JSON.stringify(value));

  // Menu mobile, hộp thoại và bàn phím.
  const menu = $("#menu"),
    mobileNav = $("#mobileNav");
  if (menu && mobileNav)
    menu.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      if (menu.textContent.trim() === "☰" || menu.textContent.trim() === "×")
        menu.textContent = open ? "×" : "☰";
    });
  if (mobileNav)
    mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        mobileNav.classList.remove("open");
        menu?.setAttribute("aria-expanded", "false");
      }
    });
  const closeDialogs = () => {
    document
      .querySelectorAll(".modal.open, .modal.show")
      .forEach((el) => el.classList.remove("open", "show"));
    document.body.classList.remove("modal-open");
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("#close, #closeModal, .modal-close")) closeDialogs();
    if (e.target.matches(".modal")) closeDialogs();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDialogs();
  });
  document.addEventListener("click", (e) => {
    const opener = e.target.closest(".card, .discussion");
    if (opener && $(".modal.open, .modal.show"))
      document.body.classList.add("modal-open");
  });

  // Danh sách anime đã lưu, đồng bộ giữa các trang.
  const savedKey = "animelistSaved";
  const syncSavedButtons = () => {
    const saved = new Set(read(savedKey, []));
    document.querySelectorAll(".add[data-rank]").forEach((button) => {
      const key = `${location.pathname.split("/").pop()}:${button.dataset.rank}`;
      // Rank là khóa ổn định trên bảng xếp hạng; cùng hạng ở trang khác không bị trùng.
      const globalKey = `rank:${button.dataset.rank}`;
      const active = saved.has(globalKey) || saved.has(key);
      button.classList.toggle("saved", active);
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "✓ Đã lưu" : "+ Thêm vào List";
    });
  };
  document.addEventListener(
    "click",
    (e) => {
      const button = e.target.closest(".add[data-rank]");
      if (!button) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const saved = new Set(read(savedKey, []));
      const key = `rank:${button.dataset.rank}`;
      saved.has(key) ? saved.delete(key) : saved.add(key);
      write(savedKey, [...saved]);
      syncSavedButtons();
      button.setAttribute(
        "title",
        saved.has(key)
          ? "Đã thêm vào danh sách của bạn"
          : "Đã xóa khỏi danh sách",
      );
    },
    true,
  );
  if (document.querySelector("#ranking")) {
    new MutationObserver(syncSavedButtons).observe($("#ranking"), {
      childList: true,
    });
    syncSavedButtons();
  }

  // Đăng ký tài khoản demo: kiểm tra dữ liệu và lưu tài khoản cục bộ.
  const register = $("#registerForm");
  if (register) {
    const fields = Object.fromEntries(
      ["fullName", "email", "password", "confirmPassword", "terms"].map(
        (id) => [id, $("#" + id)],
      ),
    );
    const notice = $("#notice");
    const error = (id, message) => {
      fields[id]?.setAttribute("aria-invalid", "true");
      const box = $("#" + id + "Error");
      if (box) box.textContent = message;
    };
    const clear = (id) => {
      fields[id]?.removeAttribute("aria-invalid");
      const box = $("#" + id + "Error");
      if (box) box.textContent = "";
    };
    Object.keys(fields).forEach((id) =>
      fields[id]?.addEventListener(id === "terms" ? "change" : "input", () =>
        clear(id),
      ),
    );
    document.querySelectorAll(".toggle[data-for]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const input = fields[btn.dataset.for];
        if (!input) return;
        input.type = input.type === "password" ? "text" : "password";
        btn.textContent = input.type === "password" ? "Hiện" : "Ẩn";
      }),
    );
    register.addEventListener(
      "submit",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        let valid = true;
        const name = fields.fullName.value.trim(),
          email = fields.email.value.trim().toLowerCase();
        const pass = fields.password.value,
          confirm = fields.confirmPassword.value;
        if (name.length < 2) {
          error("fullName", "Vui lòng nhập họ tên (ít nhất 2 ký tự).");
          valid = false;
        } else clear("fullName");
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          error("email", "Vui lòng nhập địa chỉ email hợp lệ.");
          valid = false;
        } else clear("email");
        if (pass.length < 8) {
          error("password", "Mật khẩu cần ít nhất 8 ký tự.");
          valid = false;
        } else clear("password");
        if (confirm !== pass || !confirm) {
          error("confirmPassword", "Mật khẩu xác nhận chưa khớp.");
          valid = false;
        } else clear("confirmPassword");
        if (!fields.terms.checked) {
          error("terms", "Bạn cần đồng ý với điều khoản để tiếp tục.");
          valid = false;
        } else clear("terms");
        if (!valid) return;
        const users = read("animelistUsers", []);
        if (users.some((user) => user.email === email)) {
          error("email", "Email này đã được đăng ký.");
          return;
        }
        users.push({ name, email, password: pass });
        write("animelistUsers", users);
        localStorage.setItem("animelistRegisteredEmail", email);
        if (notice) {
          notice.className = "notice success";
          notice.textContent =
            "Tạo tài khoản thành công. Đang chuyển đến trang đăng nhập…";
        }
        const button = $("#submit", register);
        if (button) button.disabled = true;
        setTimeout(() => location.assign("login.html"), 900);
      },
      true,
    );
  }

  // Đăng nhập kiểm tra tài khoản đã đăng ký, ghi nhớ email theo lựa chọn.
  const login = $("#loginForm");
  if (login) {
    const email = $("#email"),
      password = $("#password"),
      remember = $("#remember"),
      message = $("#message"),
      submit = $("#submit");
    const remembered =
      localStorage.getItem("animelistEmail") ||
      localStorage.getItem("animelistRegisteredEmail");
    if (remembered && email && !email.value) {
      email.value = remembered;
      if (remember) remember.checked = true;
    }
    $("#toggle")?.addEventListener("click", (e) => {
      password.type = password.type === "password" ? "text" : "password";
      e.currentTarget.textContent =
        password.type === "password" ? "Hiện" : "Ẩn";
    });
    login.addEventListener(
      "submit",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        const mail = email.value.trim().toLowerCase();
        const showError = (input, text) => {
          input.setAttribute("aria-invalid", "true");
          const box = $("#" + input.id + "Error");
          if (box) box.textContent = text;
        };
        [email, password].forEach((input) => {
          input.removeAttribute("aria-invalid");
          const box = $("#" + input.id + "Error");
          if (box) box.textContent = "";
        });
        if (!mail) {
          showError(email, "Vui lòng nhập email.");
          return;
        }
        if (!password.value) {
          showError(password, "Vui lòng nhập mật khẩu.");
          return;
        }
        const account = read("animelistUsers", []).find(
          (user) => user.email === mail,
        );
        if (!account) {
          showError(email, "Email chưa được đăng ký.");
          message.className = "message failure";
          message.textContent =
            "Bạn chưa có tài khoản. Hãy đăng ký trước khi đăng nhập.";
          return;
        }
        if (account.password !== password.value) {
          showError(password, "Mật khẩu không chính xác.");
          message.className = "message failure";
          message.textContent = "Thông tin đăng nhập chưa chính xác.";
          return;
        }
        if (remember?.checked) localStorage.setItem("animelistEmail", mail);
        else localStorage.removeItem("animelistEmail");
        write("animelistCurrentUser", {
          name: account.name,
          email: account.email,
        });
        message.className = "message success";
        message.textContent = `Đăng nhập thành công. Xin chào ${account.name}!`;
        if (submit) {
          submit.disabled = true;
          submit.textContent = "Đang chuyển trang…";
        }
        setTimeout(() => location.assign("home.html"), 700);
      },
      true,
    );
    $("#forgot")?.addEventListener("click", (e) => {
      e.preventDefault();
      message.className = "message failure";
      message.textContent =
        "Chức năng đặt lại mật khẩu cần dịch vụ email; vui lòng tạo tài khoản mới để dùng bản demo.";
    });
  }
})();
