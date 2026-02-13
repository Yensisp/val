const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");
const card   = document.getElementById("card");

let noAttempts = 0;

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function moveNoButton() {
  noBtn.classList.add("fleeing");

  const padding = 16;
  const rect = noBtn.getBoundingClientRect();

  const maxX = window.innerWidth  - rect.width  - padding;
  const maxY = window.innerHeight - rect.height - padding;

  const x = randInt(padding, Math.max(padding, maxX));
  const y = randInt(padding, Math.max(padding, maxY));

  noBtn.style.left = `${x}px`;
  noBtn.style.top  = `${y}px`;
}

function showMemeScreen() {
  const memes = ["pardon.mp4", "funnycat.mp4"];
  const randomMeme = memes[Math.floor(Math.random() * memes.length)];

  card.innerHTML = `
    <h1 style="color: var(--text); margin-bottom: 18px;">
      Dont be a hoe, try again! 😾
    </h1>

    <video
      src="${randomMeme}"
      autoplay
      loop
      muted
      playsinline
      style="
        width: min(360px, 80vw);
        border: 3px solid #b12a3b;
        border-radius: 16px;
        display: block;
        margin: 0 auto;"
    >
    </video>
  `;

  // Optional: go back after 4 seconds (or remove this if you want it to stay)
  setTimeout(() => window.location.reload(), 4000);
}

function celebrateYes() {
  card.innerHTML = `
    <h1 style="color: var(--text); margin-bottom: 10px;">Excellent Choice!!! 💖</h1>
    <p style="margin:0; margin-bottom: 10px; font-size:18px;">You get a kiss on Valentine’s</p>

    <video id="yesVid"
      src="yessir.mp4"
      autoplay
      loop
      playsinline
      style="
        width:min(400px,85vw);
        border:5px solid #b12a3b;
        border-radius:18px;
        display:block;
        margin:0 auto;"
    >
    </video>

  `;

  const vid = document.getElementById("yesVid");

  document.getElementById("soundBtn").addEventListener("click", async () => {
    vid.muted = false;
    try { await vid.play(); } catch {}
  });
}

function onNoInteraction(e) {
  e.preventDefault();
  noAttempts += 1;

  // Make "Yes" a bit bigger each time (optional, common in these)
  const scale = 1 + Math.min(noAttempts * 0.08, 0.8);
  yesBtn.style.transform = `scale(${scale})`;

  // After a few tries, show the meme screen
  if (noAttempts >= 6) {
    showMemeScreen();
    return;
  }

  moveNoButton();
}

yesBtn.addEventListener("click", celebrateYes);

// Make it hard to click "No": move on hover + on click/tap
noBtn.addEventListener("mouseenter", onNoInteraction);
noBtn.addEventListener("click", onNoInteraction);
noBtn.addEventListener("touchstart", onNoInteraction, { passive: false });


