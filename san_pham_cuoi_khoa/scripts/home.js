const shows = [
  [
    "Fullmetal Alchemist: Brotherhood",
    "Action, Adventure, Drama, Fantasy",
    "64 eps",
    9.1,
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
    "Hành trình của anh em Elric đi tìm Hòn đá Triết gia, nơi mọi điều đạt được đều phải đánh đổi bằng giá trị tương đương.",
    true,
  ],
  [
    "Steins;Gate",
    "Sci-Fi, Suspense",
    "24 eps",
    9.07,
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
    "Một phòng thí nghiệm nhỏ vô tình phát hiện khả năng gửi tin nhắn xuyên thời gian.",
  ],
  [
    "Gintama°",
    "Comedy, Sci-Fi",
    "51 eps",
    9.06,
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=85",
    "Cuộc sống hỗn loạn nhưng đầy tiếng cười của những samurai thời kỳ tương lai.",
  ],
  [
    "Hunter x Hunter (2011)",
    "Action, Adventure",
    "148 eps",
    9.04,
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85",
    "Gon bắt đầu chuyến hành trình trở thành Hunter và tìm kiếm cha mình.",
  ],
  [
    "Bleach: Thousand-Year Blood War",
    "Action, Supernatural",
    "13 eps",
    9.02,
    "https://images.unsplash.com/photo-1519608487953-e999c86e7453?auto=format&fit=crop&w=900&q=85",
    "Ichigo đối đầu với cuộc chiến định mệnh bảo vệ Soul Society.",
  ],
  [
    "Shingeki no Kyojin Season 3 Part 2",
    "Action, Drama",
    "10 eps",
    9.05,
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
    "Sự thật phía sau những bức tường khổng lồ dần được hé lộ.",
  ],
  [
    "Koe no Katachi",
    "Drama, Romance",
    "Movie",
    8.93,
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85",
    "Một câu chuyện chữa lành về sự hối lỗi, tình bạn và lòng tha thứ.",
    true,
  ],
  [
    "Kimi no Na wa.",
    "Romance, Supernatural",
    "Movie",
    8.84,
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=85",
    "Hai người xa lạ kết nối với nhau qua những giấc mơ kỳ lạ.",
  ],
  [
    "Monster",
    "Mystery, Thriller",
    "74 eps",
    8.88,
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=85",
    "Bác sĩ Tenma bị cuốn vào bí ẩn xoay quanh một kẻ sát nhân thiên tài.",
  ],
  [
    "Oshi no Ko",
    "Drama, Supernatural",
    "11 eps",
    8.67,
    "https://www.crank-in.net/img/db/222061112129290_1200.jpg",
    "Ánh đèn sân khấu rực rỡ che giấu những bí mật đen tối của ngành giải trí.",
  ],
  [
    "Sousou no Frieren",
    "Adventure, Fantasy",
    "28 eps",
    9.14,
    "https://ogre.natalie.mu/media/news/comic/2023/0823/frieren_kv0823.jpg?impolicy=pp",
    "Sau chiến thắng, pháp sư Frieren học cách thấu hiểu những mối liên kết của con người.",
  ],
  [
    "Vinland Saga Season 2",
    "Action, Drama",
    "24 eps",
    8.8,
    "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=900&q=85",
    "Thorfinn tìm kiếm một cuộc đời thanh bình giữa những cánh đồng vàng.",
  ],
].map((item, index) => ({
  title: item[0],
  genres: item[1],
  episodes: item[2],
  score: item[3],
  image: item[4],
  description: item[5],
  featured: item[6],
  id: index,
}));
const animeImages = {
  "Fullmetal Alchemist: Brotherhood":
    "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
  "Steins;Gate":
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9253-7pdcVzQSkKxT.jpg",
  "Gintama°":
    "https://ogre.natalie.mu/media/news/comic/2026/0203/gintama_anime_key.jpg?imdensity=1&impolicy=hq&imwidth=1460",
  "Hunter x Hunter (2011)":
    "https://cdn.myanimelist.net/images/anime/1337/99013l.jpg",
  "Bleach: Thousand-Year Blood War":
    "https://cdn.myanimelist.net/images/anime/1908/135431l.jpg",
  "Shingeki no Kyojin Season 3 Part 2":
    "https://cdn.myanimelist.net/images/anime/1517/100633l.jpg",
  "Koe no Katachi":
    "https://image.tmdb.org/t/p/original/ueglFjc3senPqa9nvlfzGBiOrnY.jpg",
  "Kimi no Na wa.": "https://miro.medium.com/1%2AbjJdW5O3JEIKIVJFvDlHZg.jpeg",
  Monster: "https://cdn.myanimelist.net/images/anime/10/18793l.jpg",
  "Oshi no Ko":
    "https://ogre.natalie.mu/media/news/eiga/2024/0208/ichigoproduction_20240208_01.jpg?imdensity=1&impolicy=lt&imwidth=1200",
  "Sousou no Frieren":
    "https://ik.imagekit.io/ysftj917d/jikan/images/anime/1015/138006l.webp?tr=w-3840%2Cf-auto%2Cpr-true",
  "Vinland Saga Season 2":
    "https://manganim.fr/cdn/shop/articles/Vinland_Saga_1080x.jpg?v=1687264500",
};
shows.forEach((show) => {
  show.image = animeImages[show.title] || show.image;
});
const gallery = document.querySelector("#gallery"),
  pagination = document.querySelector("#pagination"),
  search = document.querySelector("#search"),
  filterBox = document.querySelector("#filterBox");
let page = 1,
  ascending = false;
function current() {
  let list = [...shows],
    query = search.value.trim().toLowerCase(),
    selected = [...filterBox.querySelectorAll("input:checked")].map(
      (x) => x.value,
    );
  if (query)
    list = list.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.genres.toLowerCase().includes(query),
    );
  if (selected.length)
    list = list.filter((s) => selected.some((g) => s.genres.includes(g)));
  list.sort((a, b) => (ascending ? a.score - b.score : b.score - a.score));
  return list;
}
function render() {
  const list = current(),
    perPage = 12,
    total = Math.max(1, Math.ceil(list.length / perPage));
  if (page > total) page = total;
  const cut = list.slice((page - 1) * perPage, page * perPage);
  gallery.innerHTML = cut.length
    ? cut
        .map(
          (s) =>
            `<article class="card ${s.featured ? "featured" : ""}" data-id="${s.id}"><div class="card-image" style="background-image:url('${s.image}')"></div><div class="card-info"><div class="card-title"><h2>${s.title}</h2><span class="score"><b class="star">★</b>${s.score.toFixed(2)}</span></div><div class="genres">${s.genres.replaceAll(",", " ·")}</div><div class="meta"><span>${s.episodes}</span><span>Chi tiết →</span></div><p class="description">${s.description}</p></div></article>`,
        )
        .join("")
    : '<div class="empty">Không tìm thấy anime phù hợp.</div>';
  pagination.innerHTML =
    '<a class="page active" href="home.html">1</a><a class="page" href="popular.html">2</a><a class="page" href="drama.html">3</a><a class="page" href="catalog.html">4</a>';
}
gallery.onclick = (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const s = shows.find((x) => x.id === +card.dataset.id);
  document.querySelector("#modalPoster").style.backgroundImage =
    `url('${s.image}')`;
  document.querySelector("#modalTitle").textContent = s.title;
  document.querySelector("#modalScore").textContent = "★ " + s.score.toFixed(2);
  document.querySelector("#modalGenre").textContent =
    s.genres + " · " + s.episodes;
  document.querySelector("#modalDescription").textContent = s.description;
  document.querySelector("#modal").classList.add("open");
};
pagination.onclick = (e) => {
  const btn = e.target.closest("[data-page]");
  if (btn && !btn.disabled) {
    page = +btn.dataset.page;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};
search.oninput = () => {
  page = 1;
  render();
};
filterBox.onchange = () => {
  page = 1;
  render();
};
document.querySelector("#filterBtn").onclick = () =>
  filterBox.classList.toggle("open");
document.querySelector("#sortBtn").onclick = () => {
  ascending = !ascending;
  document.querySelector("#sortBtn").textContent = ascending
    ? "↕ Điểm thấp đến cao"
    : "↕ Điểm cao đến thấp";
  render();
};
document.querySelector("#close").onclick = () =>
  document.querySelector("#modal").classList.remove("open");
document.querySelector("#modal").onclick = (e) => {
  if (e.target.id === "modal") e.currentTarget.classList.remove("open");
};
document.querySelector("#menu").onclick = () =>
  document.querySelector("#mobileNav").classList.toggle("open");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document.querySelector("#modal").classList.remove("open");
});
render();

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
