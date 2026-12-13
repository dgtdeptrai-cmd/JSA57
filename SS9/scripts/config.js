// TODO 1: Tạo và dán TMDB API Key miễn phí tại https://www.themoviedb.org/settings/api
export const TMDB_API_KEY = "YOUR_TMDB_API_KEY";

/* ===== CODE CÓ SẴN: HIỆU ỨNG NAVBAR KHI CUỘN TRANG ===== */
addEventListener("scroll", () => {
  if (window.scrollY === 0) {
    document
      .querySelector(".navbar")
      .classList.remove("navbar-background-visible");
  } else {
    document
      .querySelector(".navbar")
      .classList.add("navbar-background-visible");
  }
});

/* ===== CODE CÓ SẴN: HÀM ĐĂNG XUẤT & CHUYỂN TRANG ĐĂNG NHẬP ===== */
window.handleSignOut = () => {
  localStorage.removeItem("currentUser");
  location.reload();
};

window.signIn = () => {
  location.href = "./login.html";
};

/* ===== TODO 2: HIỂN THỊ AVATAR HOẶC NÚT ĐĂNG NHẬP TRÊN NAVBAR =====
 * Yêu cầu:
 * - Kiểm tra localStorage.getItem("currentUser"):
 *   + Nếu ĐÃ đăng nhập: Render avatar (dùng Dicebear API theo username) + nút Logout gọi onclick="handleSignOut()" vào #avatar-action-container.
 *   + Nếu CHƯA đăng nhập: Render thẻ <a href="./login.html"> chứa icon đăng nhập vào #avatar-action-container.
 *
 * Gợi ý HTML mẫu khi đã đăng nhập:
 *   <div tabindex="0" class="avatar-action">
 *     <img src="https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.username)}" />
 *     <div class="popup">
 *       <button class="action-button" onclick="handleSignOut()">
 *         <i class="fa-solid fa-right-from-bracket"></i>
 *         <span> Logout</span>
 *       </button>
 *     </div>
 *   </div>
 *
 * Gợi ý HTML mẫu khi chưa đăng nhập:
 *   <a style="font-size: 25px" href="./login.html">
 *     <i class="fa-solid fa-right-to-bracket"></i>
 *   </a>
 */
const avatarContainer = document.querySelector("#avatar-action-container");
if (avatarContainer) {
  // Viết code kiểm tra currentUser tại đây...
}

/* ===== CODE CÓ SẴN: CHATBOT UI & XỬ LÝ TIN NHẮN ===== */
document.body.insertAdjacentHTML(
  "beforeend",
  /*html*/ `
  <button class="chatbot-toggler">
    <span class="material-symbols-rounded">mode_comment</span>
    <span class="material-symbols-outlined">close</span>
  </button>
  <div class="chatbot">
    <header>
      <h2>Chatbot</h2>
      <span class="close-btn material-symbols-outlined">close</span>
    </header>
    <ul class="chatbox">
      <li class="chat incoming">
        <span class="material-symbols-outlined">smart_toy</span>
        <p>Hi there 👋<br />How can I help you today?</p>
      </li>
    </ul>
    <div class="chat-input">
      <textarea
        placeholder="Enter a message..."
        spellcheck="false"
        required
      ></textarea>
      <span id="send-btn" class="material-symbols-rounded">send</span>
    </div>
  </div>
`
);

const chatbotToggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");

let userMessage = null;
const inputInitHeight = chatInput.scrollHeight;

const createChatLi = (message, className) => {
  const chatLi = document.createElement("li");
  chatLi.classList.add("chat", `${className}`);
  let chatContent =
    className === "outgoing"
      ? `<p></p>`
      : `<span class="material-symbols-outlined">smart_toy</span><p></p>`;
  chatLi.innerHTML = chatContent;
  chatLi.querySelector("p").textContent = message;
  return chatLi;
};

const generateResponse = (chatElement) => {
  const API_URL =
    "https://openai-proxy.napdev.workers.dev?url=https://api.openai.com/v1/chat/completions";
  const messageElement = chatElement.querySelector("p");

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: userMessage }],
    }),
  };

  fetch(API_URL, requestOptions)
    .then((res) => res.json())
    .then((data) => {
      messageElement.textContent = data.choices[0].message.content.trim();
    })
    .catch(() => {
      messageElement.classList.add("error");
      messageElement.textContent =
        "Oops! Something went wrong. Please try again.";
    })
    .finally(() => chatbox.scrollTo(0, chatbox.scrollHeight));
};

const handleChat = () => {
  userMessage = chatInput.value.trim();
  if (!userMessage) return;

  chatInput.value = "";
  chatInput.style.height = `${inputInitHeight}px`;

  chatbox.appendChild(createChatLi(userMessage, "outgoing"));
  chatbox.scrollTo(0, chatbox.scrollHeight);

  setTimeout(() => {
    const incomingChatLi = createChatLi("Thinking...", "incoming");
    chatbox.appendChild(incomingChatLi);
    chatbox.scrollTo(0, chatbox.scrollHeight);
    generateResponse(incomingChatLi);
  }, 600);
};

chatInput.addEventListener("input", () => {
  chatInput.style.height = `${inputInitHeight}px`;
  chatInput.style.height = `${chatInput.scrollHeight}px`;
});

chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
    e.preventDefault();
    handleChat();
  }
});

sendChatBtn.addEventListener("click", handleChat);
closeBtn.addEventListener("click", () =>
  document.body.classList.remove("show-chatbot")
);
chatbotToggler.addEventListener("click", () =>
  document.body.classList.toggle("show-chatbot")
);

