const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMsg = document.getElementById("surpriseMsg");
const heartsContainer = document.querySelector(".hearts");

const notes = [
  "You are my favorite notification.",
  "Plot twist: I like you more every single day.",
  "If love had a face, it would be yours.",
  "You + me = my happy place.",
  "My heart still does a little happy dance when I see you.",
];

surpriseBtn.addEventListener("click", () => {
  const randomNote = notes[Math.floor(Math.random() * notes.length)];
  surpriseMsg.textContent = randomNote;
  burstHearts(16);
});

function burstHearts(count) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 1.2}s`;
    heart.style.animationDuration = `${7 + Math.random() * 5}s`;
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
  }
}

burstHearts(10);
