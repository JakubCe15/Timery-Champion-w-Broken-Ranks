// Lista championów i czasów respawnów
const data = [
  ["Ghoul", "Ruiny", "30 min", "5 min"],
  ["Hydra", "Bagna", "1h", "10 min"],
  ["Wendigo", "Płaskowyż Dmother, Wąwóz Dmorther", "2h 30min", "15 min"]
];

// Zamiana np. "2h 30min" na minuty
function parseMinutes(str) {
  if (!str) return 0;
  let total = 0;
  const regex = /(\d+)\s*(h|min)/g;
  let match;
  while ((match = regex.exec(str)) !== null) {
    const val = parseInt(match[1]);
    if (match[2] === "h") total += val * 60;
    if (match[2] === "min") total += val;
  }
  return total;
}

// Tworzenie timera
function createTimer([name, location, respawn, window]) {
  const div = document.createElement("div");
  div.className = "timer";

  const respawnMin = parseMinutes(respawn);
  const windowMin = parseMinutes(window);

  div.innerHTML = `
    <h2>${name}</h2>
    <p><b>Miejsce:</b> ${location}</p>
    <p><b>Respawn:</b> ${respawn}</p>
    <p><b>Okno:</b> ${window}</p>
    <button>Start</button>
    <div class="countdown">⏳ Nie uruchomiono</div>
  `;

  const button = div.querySelector("button");
  const countdown = div.querySelector(".countdown");

  button.addEventListener("click", () => {
    const startTime = Date.now();
    const endTime = startTime + respawnMin * 60 * 1000;

    const interval = setInterval(() => {
      const now = Date.now();
      const remaining = endTime - now;

      if (remaining <= 0) {
        countdown.innerHTML = `🔥 Champion w oknie spawn! (okno: ${window})`;
        clearInterval(interval);
        return;
      }

      const minutes = Math.floor(remaining / 1000 / 60);
      const seconds = Math.floor((remaining / 1000) % 60);
      countdown.innerHTML = `Pozostało: ${minutes}m ${seconds}s`;
    }, 1000);
  });

  return div;
}

// Inicjalizacja
function initTimers() {
  const container = document.getElementById("timers");
  data.forEach(champ => {
    container.appendChild(createTimer(champ));
  });
}

initTimers();