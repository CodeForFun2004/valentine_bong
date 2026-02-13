const envelopeContainer = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const music = document.getElementById("bgMusic");

function openLetter() {
  envelopeContainer.classList.add("flipped");

  setTimeout(() => {
    envelopeContainer.classList.replace("visible-state", "hidden-state");

    setTimeout(() => {
      envelopeContainer.style.display = "none";
      letterContainer.classList.replace("hidden-state", "visible-state");

      // PLAY MUSIC
      music.play().catch((err) => {
        console.log("Autoplay blocked:", err);
      });
    }, 300);
  }, 600);
}

function closeLetter() {
  letterContainer.classList.replace("visible-state", "hidden-state");

  setTimeout(() => {
    envelopeContainer.style.display = "block";
    envelopeContainer.classList.replace("hidden-state", "visible-state");
    envelopeContainer.classList.remove("flipped");

    // STOP MUSIC
    music.pause();
    music.currentTime = 0;
  }, 500);
}

/* Floating Hearts */
function createHearts() {
  const container = document.getElementById("particles-container");

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.className = "heart-particle";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 10 + "s";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    container.appendChild(heart);
  }
}

window.addEventListener("load", createHearts);
