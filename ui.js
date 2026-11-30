
(() => {
  const style = document.createElement("style");

  style.textContent = `
    :root {
      --green: #39ff88;
      --green-dark: #123d2a;
      --black: #080d0a;
      --panel: #111b15;
      --border: #254a34;
      --text: #e8f5ec;
      --muted: #9ab5a2;
    }

    body {
      background: var(--black) !important;
      color: var(--text) !important;
    }

    h1, h2, h3 {
      color: var(--green) !important;
    }

    .subtitle, label, .note {
      color: var(--muted) !important;
    }

    .card, .chartbox {
      background: var(--panel) !important;
      border: 1px solid var(--border);
      border-radius: 14px;
      box-shadow: 0 4px 18px rgba(0,0,0,.25);
    }

    .plan { border-left: 4px solid #39ff88 !important; }
    .plan.b { border-left-color: #00d9a0 !important; }
    .plan.c { border-left-color: #a3ff57 !important; }

    input, select {
      background: #080f0a !important;
      color: white !important;
      border: 1px solid #326447 !important;
      border-radius: 8px !important;
    }

    input:focus, select:focus {
      outline: 1px solid var(--green);
      border-color: var(--green) !important;
    }

    .result {
      background: #0b1710 !important;
      border: 1px solid #244c34;
    }

    .big, .value {
      color: var(--green) !important;
    }

    .result-row {
      border-bottom-color: #254331 !important;
    }

    button {
      background: #174b2d !important;
      color: var(--green) !important;
      border: 1px solid #39ff88 !important;
      border-radius: 9px !important;
    }

    button:active {
      background: #236c40 !important;
    }

    .stepper {
      display: flex;
      gap: 7px;
      align-items: center;
      margin-top: 5px;
    }

    .stepper input {
      flex: 1;
      min-width: 0;
      margin-top: 0 !important;
    }

    .stepper-button {
      width: 43px !important;
      min-width: 43px;
      height: 43px;
      padding: 0 !important;
      margin: 0 !important;
      font-size: 23px !important;
      line-height: 1;
      font-weight: bold;
      flex-shrink: 0;
    }

    .status {
      background: #123d2a !important;
      color: var(--green) !important;
    }

    .app-button {
      background: #174b2d !important;
    }

    @media(max-width: 450px) {
      .stepper-button {
        width: 39px !important;
        min-width: 39px;
        height: 42px;
      }
    }
  `;

  document.head.appendChild(style);

  // Lisätään plus- ja miinuspainikkeet numerokenttiin
  document.querySelectorAll('input[type="number"]').forEach(input => {
    if (input.parentElement.classList.contains("stepper")) return;

    const monthly = input.id.startsWith("monthly");
    const step = monthly ? 50 : 1;

    const wrapper = document.createElement("div");
    wrapper.className = "stepper";

    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "stepper-button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Vähennä arvoa");

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "stepper-button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Lisää arvoa");

    wrapper.insertBefore(minus, input);
    wrapper.appendChild(plus);

    function changeValue(amount) {
      const current = Number(input.value) || 0;
      const min = input.min !== "" ? Number(input.min) : -Infinity;
      const max = input.max !== "" ? Number(input.max) : Infinity;

      let next = current + amount;
      next = Math.max(min, Math.min(max, next));

      input.value = next;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    minus.addEventListener("click", () => changeValue(-step));
    plus.addEventListener("click", () => changeValue(step));
  });

  // Muutetaan kaavioiden värit vihreiksi
  function updateCharts() {
    if (typeof Chart === "undefined") return;

    Chart.defaults.color = "#b8d8c2";
    Chart.defaults.borderColor = "rgba(57,255,136,0.12)";

    if (window.growthChart) {
      const colors = ["#39ff88", "#00d9a0", "#a3ff57"];

      window.growthChart.data.datasets.forEach((dataset, i) => {
        dataset.borderColor = colors[i % colors.length];
      });

      window.growthChart.update();
    }

    if (window.withdrawChart) {
      window.withdrawChart.data.datasets.forEach(dataset => {
        dataset.borderColor = "#39ff88";
        dataset.backgroundColor = "rgba(57,255,136,0.12)";
      });

      window.withdrawChart.update();
    }
  }

  updateCharts();
})();
