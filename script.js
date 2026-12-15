const PARTICIPANTS = [
  "Rebecca",
  "Elza",
  "Jaciara",
  "Nilma",
  "Nicolle",
  "Luanna",
  "Letticia",
  "Júlia",
  "Thayla",
  "Lucinha",
  "Lucy"
];
const PINS = {
  "Rebecca": "1842",
  "Elza": "2951",
  "Jaciara": "3708",
  "Nilma": "4613",
  "Nicolle": "5284",
  "Luanna": "6392",
  "Letticia": "7146",
  "Júlia": "8253",
  "Thayla": "9361",
  "Lucinha": "0475",
  "Lucy": "6527"
};
const DRAW = {
  "Rebecca": "Elza",
  "Elza": "Nilma",
  "Jaciara": "Luanna",
  "Nilma": "Rebecca",
  "Nicolle": "Lucy",
  "Luanna": "Jaciara",
  "Letticia": "Nicolle",
  "Júlia": "Thayla",
  "Thayla": "Lucinha",
  "Lucinha": "Júlia",
  "Lucy": "Letticia"
};

const grid = document.getElementById("participants-grid");
const select = document.getElementById("participant");
const form = document.getElementById("reveal-form");
const pinInput = document.getElementById("pin");
const error = document.getElementById("form-error");
const modal = document.getElementById("result-modal");
const resultName = document.getElementById("result-name");

const emojis = ["🧦", "🎄", "🎁", "⭐", "❄️", "🔔", "🦌", "🍬", "🕯️", "🎅", "❤️"];
PARTICIPANTS.forEach((name, index) => {
  const card = document.createElement("div");
  card.className = "person-card";
  const emoji = document.createElement("span");
  emoji.className = "person-emoji";
  emoji.textContent = emojis[index];
  const label = document.createElement("span");
  label.className = "person-name";
  label.textContent = name;
  card.append(emoji, label);
  grid.appendChild(card);

  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  select.appendChild(option);
});

function updateCountdown() {
  // Horário de Brasília (UTC-3): 25/12/2026 às 16h.
  const target = new Date("2026-12-25T16:00:00-03:00").getTime();
  const now = Date.now();
  const distance = target - now;
  const note = document.getElementById("countdown-note");
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
    note.textContent = distance > -86400000 ? "É hoje! Feliz Natal! 🎄" : "Nosso encontro já aconteceu. Feliz Natal! ❤️";
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

form.addEventListener("submit", event => {
  event.preventDefault();
  error.textContent = "";
  const name = select.value;
  const pin = pinInput.value.trim();
  if (!name || !pin) {
    error.textContent = "Selecione seu nome e informe seu PIN.";
    return;
  }
  if (PINS[name] !== pin) {
    error.textContent = "PIN incorreto. Confira os números e tente novamente.";
    pinInput.value = "";
    pinInput.focus();
    return;
  }
  resultName.textContent = DRAW[name];
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("close-modal").focus();
});

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  pinInput.value = "";
  select.value = "";
  error.textContent = "";
}
document.getElementById("close-modal").addEventListener("click", closeModal);
document.getElementById("done-button").addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});
