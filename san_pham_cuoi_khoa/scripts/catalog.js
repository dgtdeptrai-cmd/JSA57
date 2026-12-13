const anime = [
  [
    "Cyberpunk: Edgerunners",
    "Sci-Fi · Action",
    "https://cdn.myanimelist.net/images/anime/1818/126435l.jpg",
    "Một chàng trai đường phố cố gắng sinh tồn trong thành phố tương lai đầy cấy ghép cơ thể.",
  ],
  [
    "Made in Abyss",
    "Fantasy · Adventure",
    "https://cdn.myanimelist.net/images/anime/6/86733l.jpg",
    "Riko và Reg khám phá vực thẳm bí ẩn sâu nhất thế giới.",
  ],
  [
    "Re:Zero",
    "Fantasy · Drama",
    "https://cdn.myanimelist.net/images/anime/1522/128039l.jpg",
    "Subaru có năng lực quay lại thời điểm sau khi chết trong một thế giới khác.",
  ],
  [
    "Mushoku Tensei",
    "Fantasy · Magic",
    "https://cdn.myanimelist.net/images/anime/1530/117776l.jpg",
    "Một người đàn ông tái sinh và bắt đầu cuộc đời mới trong thế giới phép thuật.",
  ],
  [
    "Sword Art Online",
    "Sci-Fi · Action",
    "https://cdn.myanimelist.net/images/anime/11/39717l.jpg",
    "Người chơi bị kẹt trong thế giới game thực tế ảo và phải chiến đấu để sống sót.",
  ],
  [
    "No Game No Life",
    "Fantasy · Game",
    "https://cdn.myanimelist.net/images/anime/1074/111944l.jpg",
    "Hai anh em thiên tài bước vào một thế giới nơi mọi thứ được quyết định bằng trò chơi.",
  ],
  [
    "Fate/Zero",
    "Fantasy · Action",
    "https://cdn.myanimelist.net/images/anime/2/73249l.jpg",
    "Bảy pháp sư và các linh hồn anh hùng tranh giành Chén Thánh.",
  ],
  [
    "Psycho-Pass",
    "Sci-Fi · Thriller",
    "https://cdn.myanimelist.net/images/anime/5/43399l.jpg",
    "Một xã hội tương lai đánh giá tội phạm qua chỉ số tâm lý của con người.",
  ],
  [
    "Mob Psycho 100",
    "Supernatural · Action",
    "https://cdn.myanimelist.net/images/anime/8/80356l.jpg",
    "Cậu bé có siêu năng lực cố gắng sống một cuộc đời bình thường.",
  ],
  [
    "Chainsaw Man",
    "Dark Fantasy · Action",
    "https://cdn.myanimelist.net/images/anime/1806/126216l.jpg",
    "Denji hợp nhất với quỷ cưa và chiến đấu vì cuộc sống tốt hơn.",
  ],
  [
    "Hell's Paradise",
    "Dark Fantasy · Adventure",
    "https://cdn.myanimelist.net/images/anime/1075/131925l.jpg",
    "Những tử tù bị đưa đến hòn đảo bí ẩn để tìm thuốc trường sinh.",
  ],
  [
    "Solo Leveling",
    "Fantasy · Action",
    "https://cdn.myanimelist.net/images/anime/1801/142390l.jpg",
    "Thợ săn yếu nhất bắt đầu hành trình trở thành người mạnh nhất.",
  ],
].map((a, id) => ({
  title: a[0],
  genres: a[1],
  image: a[2],
  description: a[3],
  id,
}));
let order = false,
  fantasyOnly = false;
const grid = document.querySelector("#grid");
function draw() {
  let data = fantasyOnly
    ? anime.filter((a) => a.genres.includes("Fantasy"))
    : [...anime];
  if (order) data.reverse();
  grid.innerHTML = data
    .map(
      (a) =>
        `<article class="card" data-id="${a.id}" style="background-image:url('${a.image}')"><div class="card-info"><div class="tags">${a.genres}</div><h2>${a.title}</h2></div></article>`,
    )
    .join("");
  document.querySelector("#pages").innerHTML =
    '<a class="page" href="home.html">1</a><a class="page" href="popular.html">2</a><a class="page" href="drama.html">3</a><a class="page active" href="catalog.html">4</a>';
}
grid.onclick = (e) => {
  let card = e.target.closest(".card");
  if (!card) return;
  let a = anime.find((x) => x.id === +card.dataset.id);
  poster.style.backgroundImage = `url('${a.image}')`;
  title.textContent = a.title;
  genres.textContent = a.genres;
  description.textContent = a.description;
  modal.classList.add("open");
};
sort.onclick = () => {
  order = !order;
  draw();
};
filter.onclick = () => {
  fantasyOnly = !fantasyOnly;
  filter.textContent = fantasyOnly ? "✕ Bỏ lọc" : "☷ Bộ lọc";
  draw();
};
close.onclick = () => modal.classList.remove("open");
modal.onclick = (e) => {
  if (e.target === modal) modal.classList.remove("open");
};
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
