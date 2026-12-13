const anime = [
  [
    "Shigatsu wa Kimi no Uso",
    "Drama",
    "Music · Romance",
    "https://cdn.myanimelist.net/images/anime/3/67177l.jpg",
    "Một thần đồng piano tìm lại âm nhạc và tình yêu nhờ một cô gái chơi violin rực rỡ.",
  ],
  [
    "Clannad: After Story",
    "Drama",
    "Romance · Supernatural",
    "https://cdn.myanimelist.net/images/anime/1299/110774l.jpg",
    "Hành trình trưởng thành đầy thử thách và những bài học về gia đình, tình yêu.",
  ],
  [
    "Violet Evergarden",
    "Drama",
    "Fantasy",
    "https://cdn.myanimelist.net/images/anime/1795/95088l.jpg",
    "Một cựu quân nhân học cách hiểu cảm xúc con người qua những lá thư thuê.",
  ],
  [
    "Toradora!",
    "Comedy",
    "Romance · Slice of Life",
    "https://cdn.myanimelist.net/images/anime/13/22128l.jpg",
    "Hai học sinh đối lập giúp nhau theo đuổi người mình thích.",
  ],
  [
    "Kaguya-sama: Love is War",
    "Comedy",
    "Romance · Psychological",
    "https://cdn.myanimelist.net/images/anime/1295/106551l.jpg",
    "Cuộc chiến trí tuệ giữa hai thiên tài để ép đối phương tỏ tình trước.",
  ],
  [
    "Horimiya",
    "Comedy",
    "Romance · Slice of Life",
    "https://cdn.myanimelist.net/images/anime/1695/111486l.jpg",
    "Những bí mật đằng sau vẻ ngoài hoàn hảo và hành trình khám phá con người thật.",
  ],
  [
    "Fruits Basket",
    "Drama",
    "Romance · Supernatural",
    "https://cdn.myanimelist.net/images/anime/1447/99827l.jpg",
    "Một cô gái khám phá lời nguyền của gia tộc Sohma và những tổn thương quá khứ.",
  ],
  [
    "Mushishi",
    "Adventure",
    "Mystery · Supernatural",
    "https://cdn.myanimelist.net/images/anime/2/73862l.jpg",
    "Những câu chuyện tĩnh lặng và sâu sắc về các sinh dạng nguyên thủy gọi là Mushi.",
  ],
  [
    "Natsume Yuujinchou",
    "Drama",
    "Slice of Life · Supernatural",
    "https://cdn.myanimelist.net/images/anime/8/82387l.jpg",
    "Một cậu bé có khả năng nhìn thấy yêu quái cùng cuốn Sổ Hữu Nhân.",
  ],
  [
    "Great Teacher Onizuka",
    "Comedy",
    "Drama · School",
    "https://cdn.myanimelist.net/images/anime/13/11460l.jpg",
    "Một cựu thành viên băng đảng trở thành giáo viên với phương pháp độc đáo.",
  ],
  [
    "Haikyuu!!",
    "Comedy",
    "Drama · Sports",
    "https://cdn.myanimelist.net/images/anime/7/76014l.jpg",
    "Hành trình vươn lên của đội bóng chuyền Karasuno với tinh thần không bỏ cuộc.",
  ],
  [
    "Blue Lock",
    "Action",
    "Drama · Sports",
    "https://cdn.myanimelist.net/images/anime/1258/126929l.jpg",
    "Cuộc chiến sinh tồn trong trại huấn luyện bóng đá khắc nghiệt nhất Nhật Bản.",
  ],
].map((a, id) => ({
  title: a[0],
  g1: a[1],
  g2: a[2],
  image: a[3],
  text: a[4],
  id,
}));
const grid = document.querySelector("#grid"),
  pages = document.querySelector("#pages"),
  search = document.querySelector("#search");
let page = 1;
function get() {
  let q = search.value.trim().toLowerCase();
  return q
    ? anime.filter((a) => (a.title + a.g1 + a.g2).toLowerCase().includes(q))
    : anime;
}
function draw() {
  let data = get(),
    total = Math.max(1, Math.ceil(data.length / 12));
  if (page > total) page = total;
  let cut = data.slice((page - 1) * 12, page * 12);
  grid.innerHTML = cut.length
    ? cut
        .map(
          (a) =>
            `<article class="card" data-id="${a.id}"><div class="image-wrap"><div class="image" style="background-image:url('${a.image}')"></div></div><div class="info"><h2>${a.title}</h2><p>${a.text}</p><div class="genres">${a.g1}<span>│</span>${a.g2}</div></div></article>`,
        )
        .join("")
    : '<div class="empty">Không tìm thấy anime phù hợp.</div>';
  pages.innerHTML =
    '<a class="page" href="home.html">1</a><a class="page" href="popular.html">2</a><a class="page active" href="drama.html">3</a><a class="page" href="catalog.html">4</a>';
}
grid.onclick = (e) => {
  let c = e.target.closest(".card");
  if (!c) return;
  let a = anime.find((x) => x.id === +c.dataset.id);
  dialogPoster.style.backgroundImage = `url('${a.image}')`;
  dialogTitle.textContent = a.title;
  dialogGenres.textContent = a.g1 + " · " + a.g2;
  dialogText.textContent = a.text;
  modal.classList.add("open");
};
pages.onclick = (e) => {
  let b = e.target.closest("[data-p]");
  if (b && !b.disabled) {
    page = +b.dataset.p;
    draw();
    scrollTo({ top: 0, behavior: "smooth" });
  }
};
search.oninput = () => {
  page = 1;
  draw();
};
close.onclick = () => modal.classList.remove("open");
modal.onclick = (e) => {
  if (e.target === modal) modal.classList.remove("open");
};
menu.onclick = () => mobileNav.classList.toggle("open");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.remove("open");
});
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
