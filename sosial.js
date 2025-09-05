// Toggle tombol Teman -> Teman Dekat
document.querySelectorAll(".friend-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (btn.classList.contains("close")) {
      btn.textContent = "Teman";
      btn.classList.remove("close");
    } else {
      btn.textContent = "Teman Dekat";
      btn.classList.add("close");
    }
  });
});

// Chat system
const chatWindow = document.getElementById("chat-window");
const chatTitle = document.getElementById("chat-title");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

let activeFriend = null;
let chatHistory = {};

// Bank respon AI sederhana
const botResponses = {
  halo: ["Halo juga 👋", "Hai hai 😃", "Yo, apa kabar?", "Eh ketemu lagi kamu"],
  kabar: ["Aku baik, kamu gimana?", "Lagi santai aja nih", "Pusing mikirin masa depan 😅"],
  default: ["Oke 👍", "Hmm... menarik", "Hehe iya juga sih", "Aku belum paham maksudmu 🤔"]
};

// Fungsi pilih random balasan
function getBotReply(text) {
  text = text.toLowerCase();
  if (text.includes("halo")) return botResponses.halo[Math.floor(Math.random() * botResponses.halo.length)];
  if (text.includes("kabar")) return botResponses.kabar[Math.floor(Math.random() * botResponses.kabar.length)];
  return botResponses.default[Math.floor(Math.random() * botResponses.default.length)];
}

// Klik teman -> buka chat
document.querySelectorAll(".friend-list li").forEach(friend => {
  friend.addEventListener("click", () => {
    activeFriend = friend.dataset.friend;
    chatTitle.textContent = "Chat dengan " + activeFriend;

    chatWindow.innerHTML = "";
    if (chatHistory[activeFriend]) {
      chatHistory[activeFriend].forEach(msg => addMessage(msg.text, msg.type));
    } else {
      addMessage("👋 Halo, ini chat baru dengan " + activeFriend, "bot");
      chatHistory[activeFriend] = [];
    }
  });
});

// Tambah pesan ke chat
function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.classList.add("chat-message", type);
  msg.textContent = text;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Kirim pesan
sendBtn.addEventListener("click", () => {
  if (!activeFriend) return alert("Pilih teman dulu!");
  const text = messageInput.value.trim();
  if (text !== "") {
    addMessage(text, "user");
    chatHistory[activeFriend].push({text, type:"user"});
    messageInput.value = "";

    // Balasan bot random
    setTimeout(() => {
      let reply = getBotReply(text);
      addMessage(reply, "bot");
      chatHistory[activeFriend].push({text:reply, type:"bot"});
    }, 700);
  }
});

