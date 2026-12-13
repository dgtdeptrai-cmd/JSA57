const anime = [
  [
    "Naruto: Shippuuden",
    "Action",
    "Adventure",
    "https://cdn.myanimelist.net/images/anime/1565/111305l.jpg",
    "Naruto tiếp tục hành trình trở thành Hokage và bảo vệ những người mình yêu quý.",
  ],
  [
    "One Piece",
    "Action",
    "Fantasy",
    "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg",
    "Luffy cùng băng Mũ Rơm ra khơi tìm kho báu One Piece.",
  ],
  [
    "Dragon Ball Z",
    "Action",
    "Sci-Fi",
    "https://cdn.myanimelist.net/images/anime/1607/117271l.jpg",
    "Goku và những chiến binh Z bảo vệ Trái Đất trước các thế lực hùng mạnh.",
  ],
  [
    "Cowboy Bebop",
    "Sci-Fi",
    "Space",
    "https://cdn.myanimelist.net/images/anime/4/19644l.jpg",
    "Những thợ săn tiền thưởng du hành qua hệ Mặt Trời trong thế giới neo-noir.",
  ],
  [
    "Evangelion: 1.0",
    "Mecha",
    "Sci-Fi",
    "https://cdn.myanimelist.net/images/anime/5/75901l.jpg",
    "Shinji được gọi vào cuộc chiến chống lại các Angels bí ẩn.",
  ],
  [
    "Code Geass",
    "Mecha",
    "Drama",
    "https://cdn.myanimelist.net/images/anime/1032/135088l.jpg",
    "Lelouch sử dụng sức mạnh Geass để thay đổi vận mệnh của cả đế chế.",
  ],
  [
    "Death Note",
    "Thriller",
    "Supernatural",
    "https://cdn.myanimelist.net/images/anime/1079/138100l.jpg",
    "Một cuốn sổ tử thần mở ra cuộc đấu trí căng thẳng giữa Light và L.",
  ],
  [
    "Jujutsu Kaisen",
    "Action",
    "Supernatural",
    "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
    "Yuji bước vào thế giới chú thuật và những lời nguyền nguy hiểm.",
  ],
  [
    "Kimetsu no Yaiba",
    "Action",
    "Historical",
    "https://cdn.myanimelist.net/images/anime/1286/99889l.jpg",
    "Tanjiro trở thành kiếm sĩ diệt quỷ để cứu em gái Nezuko.",
  ],
  [
    "Boku no Hero Academia",
    "Action",
    "Super Power",
    "https://cdn.myanimelist.net/images/anime/10/78745l.jpg",
    "Deku rèn luyện để trở thành anh hùng vĩ đại nhất.",
  ],
  [
    "One Punch Man",
    "Action",
    "Comedy",
    "https://cdn.myanimelist.net/images/anime/12/76049l.jpg",
    "Saitama hạ gục mọi đối thủ chỉ bằng một cú đấm.",
  ],
  [
    "Black Clover",
    "Action",
    "Magic",
    "https://cdn.myanimelist.net/images/anime/2/88336l.jpg",
    "Asta không có ma lực nhưng quyết tâm trở thành Ma Pháp Vương.",
  ],
].map((a, id) => ({
  title: a[0],
  genre1: a[1],
  genre2: a[2],
  image: a[3],
  description: a[4],
  id,
}));
const grid = document.querySelector("#grid"),
  pages = document.querySelector("#pages"),
  search = document.querySelector("#search");
let page = 1;
function list() {
  const q = search.value.trim().toLowerCase();
  return q
    ? anime.filter((a) =>
        (a.title + a.genre1 + a.genre2).toLowerCase().includes(q),
      )
    : anime;
}
function draw() {
  const data = list(),
    total = Math.max(1, Math.ceil(data.length / 12));
  if (page > total) page = total;
  const part = data.slice((page - 1) * 12, page * 12);
  grid.innerHTML = part.length
    ? part
        .map(
          (a) =>
            `<article class="card" data-id="${a.id}"><div class="poster" style="background-image:url('${a.image}')"><button class="play" aria-label="Xem ${a.title}">▶</button></div><div class="info"><h2>${a.title}</h2><div class="genres">${a.genre1}<span>│</span>${a.genre2}</div></div></article>`,
        )
        .join("")
    : '<div class="empty">Không tìm thấy anime phù hợp.</div>';
  pages.innerHTML =
    '<a class="page" href="home.html">1</a><a class="page active" href="popular.html">2</a><a class="page" href="drama.html">3</a><a class="page" href="catalog.html">4</a>';
}
grid.onclick = (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const a = anime.find((x) => x.id === +card.dataset.id);
  document.querySelector("#dialogPoster").style.backgroundImage =
    `url('${a.image}')`;
  document.querySelector("#dialogTitle").textContent = a.title;
  document.querySelector("#dialogGenres").textContent =
    a.genre1 + " · " + a.genre2;
  document.querySelector("#dialogText").textContent = a.description;
  document.querySelector("#modal").classList.add("open");
};
pages.onclick = (e) => {
  const b = e.target.closest("[data-p]");
  if (b && !b.disabled) {
    page = +b.dataset.p;
    draw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};
search.oninput = () => {
  page = 1;
  draw();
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
