/* ---------------- GSAP INTRO ---------------- */

gsap.from(".hero h1", {
  y: -50,
  opacity: 0,
  duration: 1
});

gsap.from(".name", {
  scale: 0.8,
  opacity: 0,
  delay: 0.4,
  duration: 1
});

gsap.from(".message", {
  y: 30,
  opacity: 0,
  delay: 0.8,
  duration: 1
});

gsap.from(".cake", {
  scale: 0,
  opacity: 0,
  delay: 1.2,
  duration: 0.8,
  ease: "back.out(1.7)"
});

gsap.from("button", {
  opacity: 0,
  y: 20,
  stagger: 0.2,
  delay: 1.6
});

/* ---------------- MUSIC ---------------- */

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

// Optional: keep manual control
musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.volume = 0.7;
    music.play();
    musicBtn.textContent = "⏸ Pause Music";
  } else {
    music.pause();
    musicBtn.textContent = "🔊 Play Music";
  }
});

/* ---------------- CELEBRATE ---------------- */

document.getElementById("celebrateBtn").addEventListener("click", () => {
  startConfetti();
});

/* ---------------- CAKE CUT ---------------- */


const cake = document.getElementById("cake");
const personalMessage = document.getElementById("personalMessage");
let isCut = false;

// Stop music button
let stopMusicBtn = document.createElement("button");
stopMusicBtn.id = "stopMusicBtn";
stopMusicBtn.textContent = "⏹ Stop Music";
stopMusicBtn.style.display = "none";
cake.parentNode.appendChild(stopMusicBtn);

// Floating emojis
function floatEmojis(char) {
  let span = document.createElement("span");
  span.className = "floating-emoji";
  span.textContent = char;
  span.style.left = Math.random() * 90 + "%";
  personalMessage.appendChild(span);
  setTimeout(() => span.remove(), 3000);
}

// Typewriter effect
const message = `
🎉 Happy Birthday! 🎉
Wishing you a fantastic day full of smiles, laughter, and surprises. 🥳
May this year bring amazing achievements, new adventures, and lots of fun! 🎊✨
Thank you for always helping me and being there whenever I needed guidance. 💖🙏
`;


function typeWriter(text, element, i = 0) {
  if (i < text.length) {
    element.textContent += text.charAt(i);
    if (["🎉", "🎊", "✨", "🥳"].includes(text.charAt(i))) {
      floatEmojis(text.charAt(i));
    }
    i++;
    setTimeout(() => typeWriter(text, element, i), 50);
  }
}

// Cake click
cake.addEventListener("click", () => {
  if (isCut) return;
  isCut = true;

  // Cut cake
  cake.src =
    "https://www.barbarabakes.com/wp-content/uploads/2016/01/Triple-Chocolate-Layer-Cake-with-Coconut-Cream-Cheese-Filling-6-Barbara-Bakes.jpg";

  // Confetti + cake animation
  startConfetti();
  gsap.fromTo(cake, { scale: 1 }, { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1 });

  // Play music
  music.volume = 0.7;
  music.play();
  musicBtn.style.display = "none";
  stopMusicBtn.style.display = "inline-block";

  // Show personal message
  gsap.to(personalMessage, { opacity: 1, duration: 1.2, ease: "power2.out" });

  // Start typing
  typeWriter(message, personalMessage);
});

// Stop music
stopMusicBtn.addEventListener("click", () => {
  music.pause();
  music.currentTime = 0;
  stopMusicBtn.style.display = "none";
});
