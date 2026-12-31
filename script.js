// ===== 1. Wishes Data (No Name Edit Needed) =====
const wishes = {
  special: [
    "Naya saal aapki life mein nayi khushiyan, acchi health aur bade milestones lekar aaye. Purani tensions chhodo aur 2027 ko best year banao! ✨",
    "Har subah nayi umeed aur har shaam sukoon lekar aaye. Aapko aur aapke poore parivar ko Happy New Year 2027! 🎉",
    "2026 ke sabhi lessons saath rakho aur 2027 mein naye records banao. Wishing you a bright and joyful New Year! 🌟"
  ],
  friends: [
    "Naya saal aa gaya, par humari dosti aur masti wahi purani wali honi chahiye! Happy New Year 2027 mere dost! 🤝🔥",
    "Is saal sirf trips, success aur bina wajah ki hasi ho. Cheers to another crazy year together! 🥳✨",
    "Jo plans 2026 mein cancel hue the, wo sab 2027 mein poore karne hain. Happy New Year! 🚀"
  ],
  family: [
    "Bhagwan kare naya saal humare ghar mein hamesha khushiyan, sehat aur barkat banaye rakhe. Happy New Year 2027! ❤️🙏",
    "Aapka saath aur aashirwad hi sabse badi taqat hai. Naye saal ki dher saari shubhkamnayein! ✨🏡",
    "Har din muskurahat aur sukoon se bhara rahe. Wishing you a peaceful and blessed New Year 2027! 💛"
  ],
  goals: [
    "Naya saal, naye skills aur zero excuses. 2027 mein apne saare goals unlock karne ka time aa gaya hai! 💻🚀",
    "Chhote steps roz lo, bada result khud chal kar aayega. Wishing you unstoppable growth in 2027! ⚡",
    "Code clean rahe, life chill rahe aur growth non-stop rahe. Happy New Year 2027! 🔥"
  ]
};

let currentCategory = "special";
let currentWishIndex = 0;

const wishTextEl = document.getElementById("wishText");
const tabButtons = document.querySelectorAll(".tab-btn");
const nextWishBtn = document.getElementById("nextWishBtn");
const whatsappShareBtn = document.getElementById("whatsappShareBtn");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const celebrateBtn = document.getElementById("celebrateBtn");
const toastEl = document.getElementById("toast");

function renderWish() {
  const list = wishes[currentCategory];
  wishTextEl.style.opacity = "0";
  setTimeout(() => {
    wishTextEl.textContent = list[currentWishIndex];
    wishTextEl.style.opacity = "1";
  }, 150);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    currentWishIndex = 0;
    renderWish();
  });
});

nextWishBtn.addEventListener("click", () => {
  const list = wishes[currentCategory];
  currentWishIndex = (currentWishIndex + 1) % list.length;
  renderWish();
});

// ===== 2. Countdown to January 1, 2027 =====
const targetDate = new Date("January 1, 2027 00:00:00").getTime();
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const countdownBox = document.getElementById("countdownBox");
const liveBanner = document.getElementById("liveBanner");

function updateCountdown() {
  const now = Date.now();
  const diff = targetDate - now;

  if (diff <= 0) {
    countdownBox.classList.add("hidden");
    liveBanner.classList.remove("hidden");
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== 3. Share & Copy Features =====
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2600);
}

whatsappShareBtn.addEventListener("click", () => {
  const siteUrl = window.location.href;
  const activeWish = wishes[currentCategory][currentWishIndex];
  const shareMessage = `✨ *Happy New Year 2027!* 🎉\n\n${activeWish}\n\nEk chhota sa New Year surprise aapke liye 👇\n${siteUrl}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  window.open(whatsappUrl, "_blank");
});

copyLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copy ho gaya! Ab kisi ko bhi bhejein ✨");
  } catch {
    showToast("Browser URL bar se link copy kar lein 🔗");
  }
});

// ===== 4. Fireworks Canvas =====
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const colors = ["#ffd166", "#00f5d4", "#ff4d8d", "#9b5de5", "#38bdf8", "#ffffff"];

function createBurst(x, y, count = 42) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = Math.random() * 4.5 + 1.5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.012,
      size: Math.random() * 2.6 + 1.4,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateFireworks() {
  ctx.fillStyle = "rgba(7, 9, 20, 0.22)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.alpha > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04; // subtle gravity
    p.alpha -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(p.alpha, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// Periodic background fireworks
setInterval(() => {
  const rx = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
  const ry = Math.random() * canvas.height * 0.45 + 60;
  createBurst(rx, ry, 30);
}, 2400);

// Celebrate button multi-burst
celebrateBtn.addEventListener("click", () => {
  for (let i = 0; i < 4; i++) {
    setTimeout(() => {
      const rx = Math.random() * canvas.width * 0.7 + canvas.width * 0.15;
      const ry = Math.random() * canvas.height * 0.45 + 70;
      createBurst(rx, ry, 48);
    }, i * 180);
  }
});

// Tap anywhere on empty background for fireworks
window.addEventListener("click", (e) => {
  if (e.target.closest("button") || e.target.closest("a")) return;
  createBurst(e.clientX, e.clientY, 36);
});