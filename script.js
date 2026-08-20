/* ================================================================
   DATOS DE LAS 7 FLORES
   ✏️ EDITA AQUÍ los mensajes, emojis y títulos de cada flor.
   El orden en que aparecen en pantalla es el orden de este arreglo.
================================================================= */
const flowers = [
  {
    emoji: "🌷",
    title: "TÚ PUEDES",
    text: "No importa qué tan difícil parezca. Tienes la capacidad de conseguirlo. Confía en ti y da un paso a la vez."
  },
  {
    emoji: "🌻",
    title: "NO TE RINDAS",
    text: "Habrá días difíciles, pero no significan que debas detenerte. Descansa si lo necesitas, pero nunca dejes de avanzar."
  },
  {
    emoji: "🌸",
    title: "CREE EN TI",
    text: "No necesitas que todos crean en ti. Empieza creyendo tú en ti misma. Tu potencial es mucho más grande de lo que imaginas."
  },
  {
    emoji: "🌹",
    title: "PERSIGUE TUS SUEÑOS",
    text: "No tengas miedo de soñar en grande. Lucha por lo que quieres y recuerda que cada pequeño paso te acerca a tus sueños."
  },
  {
    emoji: "🌼",
    title: "ERES CAPAZ",
    text: "Recuerda todas las veces que pensaste que no podrías y aun así lo lograste. Eres capaz de superar mucho más de lo que imaginas."
  },
  {
    emoji: "🌺",
    title: "LOS DÍAS MALOS PASAN",
    text: "Un mal día no significa una mala vida. Un fracaso no define quién eres. Aprende, levántate y vuelve a intentarlo."
  },
  {
    emoji: "🌷",
    title: "SIGUE AVANZANDO",
    text: "No tienes que conseguirlo todo de una vez. Avanza a tu ritmo. Incluso un pequeño paso sigue siendo un paso hacia tus sueños."
  }
];

/* ================================================================
   AJUSTES GENERALES
   ✏️ Cambia estas cantidades para más/menos elementos decorativos.
================================================================= */
const SETTINGS = {
  starCount: 90,
  particleCount: 22,
  fireflyCount: 14,
  butterflyCount: 5,
  heartCount: 18
};

// Detecta si el usuario prefiere menos animación (accesibilidad)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let bloomedCount = 0;
let pendingFinale = false;

/* ================================================================
   UTILIDAD: número aleatorio entre min y max
================================================================= */
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/* ================================================================
   1. GENERAR ESTRELLAS DE FONDO
================================================================= */
function createStars() {
  const layer = document.getElementById("stars-layer");
  const frag = document.createDocumentFragment();

  for (let i = 0; i < SETTINGS.starCount; i++) {
    const star = document.createElement("div");
    star.className = "star";
    const size = rand(1, 2.6);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${rand(0, 100)}vw`;
    star.style.top = `${rand(0, 65)}vh`; // solo en la parte alta del cielo
    star.style.animationDuration = `${rand(2, 5)}s`;
    star.style.animationDelay = `${rand(0, 4)}s`;
    frag.appendChild(star);
  }
  layer.appendChild(frag);
}

/* ================================================================
   2. GENERAR PARTÍCULAS BRILLANTES FLOTANTES (fondo permanente)
================================================================= */
function createParticles() {
  const layer = document.getElementById("particles-layer");
  const frag = document.createDocumentFragment();

  for (let i = 0; i < SETTINGS.particleCount; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = rand(3, 7);
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${rand(0, 100)}vw`;
    p.style.bottom = `-5vh`;
    p.style.setProperty("--drift", `${rand(-40, 40)}px`);
    p.style.animationDuration = `${rand(9, 18)}s`;
    p.style.animationDelay = `${rand(0, 12)}s`;
    frag.appendChild(p);
  }
  layer.appendChild(frag);
}

/* ================================================================
   3. CONSTRUIR EL JARDÍN: 7 macetas con semilla
================================================================= */
function buildGarden() {
  const bed = document.getElementById("garden-bed");
  bed.innerHTML = "";

  flowers.forEach((flowerData, index) => {
    const plant = document.createElement("div");
    plant.className = "plant";
    plant.dataset.index = index;

    plant.innerHTML = `
      <div class="flower">${flowerData.emoji}</div>
      <div class="stem"></div>
      <button class="seed-btn" aria-label="Plantar semilla ${index + 1} de 7">🌱</button>
    `;

    const seedBtn = plant.querySelector(".seed-btn");
    seedBtn.addEventListener("click", () => plantSeed(plant, index));

    bed.appendChild(plant);
  });
}

/* ================================================================
   4. AL HACER CLIC EN UNA SEMILLA: crece el tallo y luego la flor
================================================================= */
function plantSeed(plantEl, index) {
  if (plantEl.classList.contains("is-planted")) return; // evita doble clic

  plantEl.classList.add("is-planted");

  const stemGrowTime = reduceMotion ? 50 : 1100; // debe coincidir con la transición CSS de .stem

  setTimeout(() => {
    plantEl.classList.add("is-bloomed");
    spawnSparkles(plantEl);
    bloomedCount++;
    updateProgress();

    // Pequeña pausa para disfrutar la animación antes de mostrar el mensaje
    setTimeout(() => showMessage(flowers[index], index === flowers.length - 1), 500);
  }, stemGrowTime);
}

/* ================================================================
   5. CHISPAS DE BRILLO al florecer
================================================================= */
function spawnSparkles(plantEl) {
  const flowerEl = plantEl.querySelector(".flower");
  const rect = flowerEl.getBoundingClientRect();
  const layer = document.getElementById("particles-layer");

  const count = reduceMotion ? 0 : 8;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.style.left = `${rect.left + rect.width / 2}px`;
    s.style.top = `${rect.top + rect.height / 2}px`;
    s.style.setProperty("--sx", `${rand(-40, 40)}px`);
    s.style.setProperty("--sy", `${rand(-50, -10)}px`);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 950);
  }
}

/* ================================================================
   6. BARRA DE PROGRESO (X / 7 flores)
================================================================= */
function updateProgress() {
  const fill = document.getElementById("progress-fill");
  const label = document.getElementById("progress-label");
  const percent = (bloomedCount / flowers.length) * 100;
  fill.style.width = `${percent}%`;
  label.textContent = `${bloomedCount} / ${flowers.length} flores`;
}

/* ================================================================
   7. MODAL: mostrar el mensaje motivacional de cada flor
================================================================= */
function showMessage(flowerData, isLast) {
  const overlay = document.getElementById("message-modal");
  const emojiEl = document.getElementById("modal-emoji");
  const titleEl = document.getElementById("modal-title");
  const textEl = document.getElementById("modal-text");
  const closeBtn = document.getElementById("modal-close");

  emojiEl.textContent = flowerData.emoji;
  titleEl.textContent = flowerData.title;
  textEl.textContent = flowerData.text;
  closeBtn.textContent = isLast ? "Ver el jardín completo 🌟" : "Continuar";

  pendingFinale = isLast;

  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeMessage() {
  const overlay = document.getElementById("message-modal");
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");

  if (pendingFinale) {
    pendingFinale = false;
    setTimeout(triggerFinale, 600);
  }
}

/* ================================================================
   8. TRANSICIÓN ENTRE ESCENAS
================================================================= */
function goToScene(sceneId) {
  document.querySelectorAll(".scene").forEach(scene => {
    scene.classList.remove("is-active");
  });
  document.getElementById(sceneId).classList.add("is-active");
}

/* ================================================================
   9. GRAN FINAL: el jardín cobra vida
   (mariposas, luciérnagas, corazones y el poema final)
================================================================= */
function triggerFinale() {
  goToScene("finale-scene");
  window.scrollTo({ top: 0, behavior: "smooth" });

  spawnFireflies();
  spawnButterflies();
  spawnHearts();
  revealPoemLines();
}

function spawnFireflies() {
  if (reduceMotion) return;
  const layer = document.getElementById("fireflies-layer");
  for (let i = 0; i < SETTINGS.fireflyCount; i++) {
    const f = document.createElement("div");
    f.className = "firefly";
    f.style.left = `${rand(0, 100)}vw`;
    f.style.top = `${rand(10, 90)}vh`;
    f.style.animationDuration = `${rand(4, 8)}s`;
    f.style.animationDelay = `${rand(0, 4)}s`;
    layer.appendChild(f);
  }
}

function spawnButterflies() {
  if (reduceMotion) return;
  const layer = document.getElementById("butterflies-layer");
  const emojis = ["🦋", "🦋", "🦋"];
  for (let i = 0; i < SETTINGS.butterflyCount; i++) {
    const b = document.createElement("div");
    b.className = "butterfly";
    b.textContent = emojis[i % emojis.length];
    b.style.left = `${rand(5, 90)}vw`;
    b.style.top = `${rand(15, 80)}vh`;
    b.style.animationDuration = `${rand(6, 11)}s`;
    b.style.animationDelay = `${rand(0, 3)}s`;
    layer.appendChild(b);
  }
}

function spawnHearts() {
  const layer = document.getElementById("hearts-layer");
  const heartEmojis = ["❤️", "💗", "💖"];

  for (let i = 0; i < SETTINGS.heartCount; i++) {
    setTimeout(() => {
      const h = document.createElement("div");
      h.className = "heart";
      h.textContent = heartEmojis[Math.floor(rand(0, heartEmojis.length))];
      h.style.left = `${rand(0, 100)}vw`;
      h.style.animationDuration = `${rand(6, 11)}s`;
      h.style.fontSize = `${rand(0.9, 1.6)}rem`;
      layer.appendChild(h);
      setTimeout(() => h.remove(), 12000);
    }, i * 400);
  }

  // sigue soltando corazones cada tanto mientras la persona esté en el final
  if (!reduceMotion) {
    setInterval(() => {
      const h = document.createElement("div");
      h.className = "heart";
      h.textContent = heartEmojis[Math.floor(rand(0, heartEmojis.length))];
      h.style.left = `${rand(0, 100)}vw`;
      h.style.animationDuration = `${rand(6, 11)}s`;
      layer.appendChild(h);
      setTimeout(() => h.remove(), 12000);
    }, 2200);
  }
}

/* Revela cada línea del poema final una por una, con retraso */
function revealPoemLines() {
  const lines = document.querySelectorAll(".poem-line");
  lines.forEach((line, i) => {
    setTimeout(() => {
      line.classList.add("is-visible");
    }, 300 + i * 550);
  });
}

/* ================================================================
   10. VOLVER A EMPEZAR (reinicia el jardín para recorrerlo de nuevo)
================================================================= */
function resetGarden() {
  bloomedCount = 0;
  updateProgress();
  buildGarden();
  document.querySelectorAll(".poem-line").forEach(l => l.classList.remove("is-visible"));
  document.getElementById("fireflies-layer").innerHTML = "";
  document.getElementById("butterflies-layer").innerHTML = "";
  goToScene("garden-scene");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ================================================================
   INICIO: conectar botones y generar el fondo al cargar la página
================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  createStars();
  createParticles();
  buildGarden();

  document.getElementById("start-btn").addEventListener("click", () => {
    goToScene("garden-scene");
  });

  document.getElementById("modal-close").addEventListener("click", closeMessage);

  document.getElementById("replay-btn").addEventListener("click", resetGarden);
});
