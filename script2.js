// Soft floating hearts generator (background)
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (5 + Math.random() * 6) + "s";
  heart.style.fontSize = (14 + Math.random() * 18) + "px";

  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 11000);
}
setInterval(createHeart, 520);

// Buttons + container
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const container = document.querySelector(".container");

// Heart burst/confetti (inside the card)
function burstHearts() {
  const count = 26;

  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.textContent = "💖";
    b.style.position = "absolute";
    b.style.left = "50%";
    b.style.top = "55%";
    b.style.transform = "translate(-50%, -50%)";
    b.style.fontSize = (14 + Math.random() * 18) + "px";
    b.style.opacity = "1";
    b.style.pointerEvents = "none";
    b.style.zIndex = "5";

    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 120;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    container.appendChild(b);

    b.animate(
      [
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.2)`, opacity: 0 }
      ],
      { duration: 900 + Math.random() * 600, easing: "cubic-bezier(.2,.8,.2,1)" }
    );

    setTimeout(() => b.remove(), 1600);
  }
}

// YES click
yesBtn.addEventListener("click", () => {
  result.textContent = "Yaaay 😍 You just made me the happiest person alive! ❤️";
  burstHearts();
});

// NO dodge (stays inside card for mobile/tablets)
function dodgeNo() {
  if (navigator.vibrate) navigator.vibrate([40, 30, 40]);

  const containerRect = container.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 16;
  const maxX = Math.max(0, containerRect.width - btnRect.width - padding * 2);
  const maxY = 140;

  const x = (Math.random() * maxX) - (maxX / 2);
  const y = (Math.random() * maxY) - (maxY / 2);

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseenter", dodgeNo);
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  dodgeNo();
});
noBtn.addEventListener("click", dodgeNo);
