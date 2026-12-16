/* =================================================================
   yuqqirri — минимальный JS
   Всё здесь — только украшения. Без JS сайт полностью работает.
   ================================================================= */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Текущий год в подвале ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ---------- 2. Падающие осенние листья на фоне ---------- */
  // Сколько листьев: на телефонах меньше, чтобы не грузить устройство.
  const LEAF_COUNT = window.innerWidth < 600 ? 8 : 14;

  // Палитра листьев — берём тёплые оттенки из CSS
  const LEAF_COLORS = ["#f5a04a", "#e8742f", "#ffc29a", "#c9542a"];

  // Простая SVG-форма листика
  const LEAF_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="currentColor" d="M5 21c0-9 5-15 16-17-1 11-7 16-16 17zm0 0 9-9"/>' +
    '<path d="M5 21 15 11" stroke="rgba(0,0,0,.25)" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
    "</svg>";

  const leavesBox = document.getElementById("leaves");
  const rand = (min, max) => Math.random() * (max - min) + min;

  if (leavesBox && !reduceMotion) {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < LEAF_COUNT; i++) {
      const leaf = document.createElement("span");
      const size = rand(12, 24);

      leaf.className = "leaf";
      leaf.innerHTML = LEAF_SVG;
      leaf.style.left = rand(0, 100) + "vw";
      leaf.style.width = leaf.style.height = size + "px";
      leaf.style.color = LEAF_COLORS[i % LEAF_COLORS.length];
      leaf.style.animationDuration = rand(14, 26) + "s";
      leaf.style.animationDelay = -rand(0, 26) + "s"; // отрицательная задержка — листья уже «в полёте» при загрузке
      leaf.style.setProperty("--drift", rand(-120, 120) + "px");
      leaf.style.setProperty("--spin", rand(-540, 540) + "deg");
      leaf.style.setProperty("--leaf-opacity", rand(0.25, 0.6).toFixed(2));

      fragment.appendChild(leaf);
    }

    leavesBox.appendChild(fragment);
  }


  /* ---------- 3. Подсветка кнопок за курсором ---------- */
  // Передаём координаты мыши в CSS-переменные --mx / --my (см. .link::after)
  document.querySelectorAll(".link").forEach((link) => {
    link.addEventListener("pointermove", (e) => {
      const rect = link.getBoundingClientRect();
      link.style.setProperty("--mx", e.clientX - rect.left + "px");
      link.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });
})();
