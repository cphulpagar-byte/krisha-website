const homeView = document.getElementById("homeView");
const happyView = document.getElementById("happyView");
const sadView = document.getElementById("sadView");

const acceptBtn = document.getElementById("acceptBtn");
const rejectBtn = document.getElementById("rejectBtn");
const backButtons = document.querySelectorAll("[data-back]");

const happyAudio = document.getElementById("happyAudio");
const sadAudio = document.getElementById("sadAudio");
const sadVideo = document.getElementById("sadVideo");
const thankYouPopup = document.getElementById("thankYouPopup");

const heartsLayer = document.querySelector(".hearts");
const tearsLayer = document.querySelector(".tears");

let heartsInterval = null;
let tearsInterval = null;

happyAudio.volume = 0.45;
sadAudio.volume = 0.5;
sadVideo.volume = 0.35;

function showView(viewToShow) {
  [homeView, happyView, sadView].forEach((view) => {
    view.classList.remove("active");
  });
  viewToShow.classList.add("active");
}

function stopAllMedia() {
  if (happyAudio) {
    happyAudio.pause();
    happyAudio.currentTime = 0;
  }
  if (sadAudio) {
    sadAudio.pause();
    sadAudio.currentTime = 0;
  }
  if (sadVideo) {
    sadVideo.pause();
    sadVideo.currentTime = 0;
  }
}

function clearEffects() {
  if (heartsInterval) clearInterval(heartsInterval);
  if (tearsInterval) clearInterval(tearsInterval);
  heartsInterval = null;
  tearsInterval = null;
  heartsLayer.innerHTML = "";
  tearsLayer.innerHTML = "";
  thankYouPopup.classList.add("hidden");
}

function spawnEmoji(layer, emoji, minSize, maxSize) {
  const el = document.createElement("span");
  el.className = "float";
  el.textContent = emoji;
  el.style.left = `${Math.random() * 100}%`;
  el.style.fontSize = `${Math.random() * (maxSize - minSize) + minSize}px`;
  el.style.animationDuration = `${Math.random() * 3 + 4}s`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 8000);
}

function launchHearts() {
  heartsInterval = setInterval(() => {
    spawnEmoji(heartsLayer, "❤️", 18, 32);
  }, 340);
}

function launchTears() {
  tearsInterval = setInterval(() => {
    spawnEmoji(tearsLayer, "😭", 18, 30);
  }, 420);
}

acceptBtn.addEventListener("click", async () => {
  clearEffects();
  stopAllMedia();
  showView(happyView);
  launchHearts();
  thankYouPopup.classList.remove("hidden");
  try {
    await happyAudio.play();
  } catch (err) {
    console.warn("Unable to autoplay happy audio:", err);
  }
});

rejectBtn.addEventListener("click", async () => {
  clearEffects();
  stopAllMedia();
  showView(sadView);
  launchTears();
  try {
    await sadAudio.play();
    await sadVideo.play();
  } catch (err) {
    console.warn("Unable to autoplay sad media:", err);
  }
});

backButtons.forEach((button) => {
  button.addEventListener("click", () => {
    clearEffects();
    stopAllMedia();
    showView(homeView);
  });
});
