
(() => {
  const style = document.createElement("style");

  style.textContent = `
    :root {
      --yellow: #faff00;
      --yellow-dark: #777700;
      --black: #080808;
      --panel: #181818;
      --border: #555500;
      --text: #f2f2e8;
      --muted: #b8b89a;
    }

    body {
      background: var(--black) !important;
      color: var(--text) !important;
    }

    h1, h2, h3 {
      color: var(--yellow) !important;
    }

    .subtitle, label, .note {
      color: var(--muted) !important;
    }

    .card, .chartbox {
      background: var(--panel) !important;
      border: 1px solid var(--border);
      border-radius: 14px;
      box-shadow: 0 4px 18px rgba(0,0,0,.4);
    }

    .plan { border-left: 4px solid var(--yellow) !important; }
    .plan.b { border-left-color: #d4d400 !important; }
    .plan.c { border-left-color: #ffff80 !important; }

    input, select {
      background: #101010 !important;
      color: white !important;
      border: 1px solid #777700 !important;
      border-radius: 8px !important;
    }

    input:focus, select:focus {
      outline: 1px solid var(--yellow);
      border-color: var(--yellow) !important;
    }

    .result {
      background: #111111 !important;
      border: 1px solid #555500;
    }

    .big, .value {
      color: var(--yellow) !important;
    }

    .result-row {
      border-bottom-color: #444400 !important;
    }

    button {
      background: #333300 !important;
      color: var(--yellow) !important;
      border: 1px solid var(--yellow) !important;
      border-radius: 9px !important;
    }

    button:active {
      background: #555500 !important;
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
      background: #292900 !important;
      color: var(--yellow) !important;
    }

    .app-button {
      background: #333300 !important;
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

  // Plus- ja miinuspainikkeet numerokenttiin
  document.querySelectorAll('input[type="number"]').forEach(input => {
    if (input.parentElement.classList.contains("stepper")) return;

    let step = input.id === "targetReturn" ? 0.5 : 1;

    if (input.id.startsWith("monthly")) {
      step = 50;
    } else if (input.id === "capital") { step = 500;
    } else if (input.id === "crashDrop") {
      step = 5;
    } else if (input.id === "withdrawal") {
      step = 500;
    } else if (input.id === "targetCapital") {
      step = 10000;
    }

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

  // Kaavioiden neonkeltaiset värit
  function updateCharts() {
    if (typeof Chart === "undefined") return;

    Chart.defaults.color = "#dadaaa";
    Chart.defaults.borderColor = "rgba(250,255,0,0.12)";

    if (window.growthChart) {
      const colors = ["#faff00", "#d4d400", "#ffff80"];

      window.growthChart.data.datasets.forEach((dataset, i) => {
        dataset.borderColor = colors[i % colors.length];
      });

      window.growthChart.update();
    }

    if (window.withdrawChart) {
      window.withdrawChart.data.datasets.forEach(dataset => {
        dataset.borderColor = "#faff00";
        dataset.backgroundColor = "rgba(250,255,0,0.12)";
      });

      window.withdrawChart.update();
    }
  }

  updateCharts();
})();
