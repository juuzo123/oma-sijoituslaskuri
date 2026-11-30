
(() => {
  // Musta-vihreä ulkoasu
  const style = document.createElement("style");

  style.textContent = `
    body {
      background: #070b09 !important;
      color: #eaffef !important;
    }

    h1 { color: #55f28b !important; }
    h2 { color: #8af5ae !important; }

    .subtitle, .note {
      color: #91a99a !important;
    }

    .card, .chartbox {
      background: #101a14 !important;
      border: 1px solid #203b2a !important;
      box-shadow: 0 5px 18px rgba(0,0,0,.18);
    }

    .plan, .plan.b, .plan.c {
      border-left-color: #35df79 !important;
    }

    input, select {
      background: #08110b !important;
      color: #eaffef !important;
      border-color: #28583a !important;
    }

    input:focus, select:focus {
      outline: 2px solid #35df79;
      border-color: #35df79 !important;
    }

    .result {
      background: #08110b !important;
      border: 1px solid #1e3a29;
    }

    .result-row {
      border-bottom-color: #203b2a !important;
    }

    .big {
      color: #55f28b !important;
    }

    .status {
      background: #14291b !important;
      color: #baf9ce !important;
    }

    button {
      background: #176b36 !important;
      color: #f0fff5 !important;
    }

    button:active {
      background: #0e4b25 !important;
    }

    .stepper {
      display: flex;
      align-items: stretch;
      gap: 7px;
      width: 100%;
      margin-top: 5px;
    }

    .stepper input {
      flex: 1;
      min-width: 0;
      width: 0;
      margin-top: 0 !important;
      text-align: center;
    }

    .stepper button {
      flex: 0 0 44px;
      width: 44px !important;
      min-height: 42px;
      margin: 0 !important;
      padding: 0 !important;
      border: 1px solid #2c8a4c !important;
      border-radius: 9px !important;
      font-size: 24px !important;
      line-height: 1;
    }

    @media (max-width: 450px) {
      .stepper { gap: 5px; }

      .stepper button {
        flex-basis: 40px;
        width: 40px !important;
      }
    }
  `;

  document.head.appendChild(style);

  // Kuukausisijoitukset muuttuvat 50 € kerrallaan
  const monthlyIds = new Set([
    "monthlyA",
    "monthlyB",
    "monthlyC"
  ]);

  // Muut numerokentät muuttuvat 1 kerrallaan
  const numericIds = [
    "age",
    "retireAge",
    "capital",
    "inflation",
    "monthlyA",
    "returnA",
    "volA",
    "monthlyB",
    "returnB",
    "volB",
    "monthlyC",
    "returnC",
    "volC",
    "endAge",
    "withdrawal",
    "retireReturn",
    "retireVol",
    "crashYear",
    "crashDrop"
  ];

  numericIds.forEach(id => {
    const input = document.getElementById(id);

    if (!input || input.dataset.stepperReady) return;

    input.dataset.stepperReady = "yes";

    const step = monthlyIds.has(id) ? 50 : 1;

    const wrap = document.createElement("div");
    wrap.className = "stepper";

    input.parentNode.insertBefore(wrap, input);

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.title = "Vähennä " + step;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.title = "Lisää " + step;

    wrap.append(minus, input, plus);

    function change(direction) {
      const current = Number(input.value) || 0;
      let next = current + direction * step;

      if (input.min !== "") {
        next = Math.max(Number(input.min), next);
      }

      if (input.max !== "") {
        next = Math.min(Number(input.max), next);
      }

      input.value = String(Number(next.toFixed(2)));

      input.dispatchEvent(
        new Event("input", { bubbles: true })
      );
    }

    minus.addEventListener("click", () => change(-1));
    plus.addEventListener("click", () => change(1));
  });

  // Graafien musta-vihreät värit
  function recolorCharts() {
    if (!window.Chart || !Chart.getChart) return;

    ["growthChart", "withdrawChart"].forEach(id => {
      const canvas = document.getElementById(id);
      if (!canvas) return;

      const chart = Chart.getChart(canvas);
      if (!chart) return;

      const greens = [
        "#55f28b",
        "#22c96b",
        "#b0ffc9"
      ];

      chart.data.datasets.forEach((dataset, index) => {
        dataset.borderColor = greens[index % greens.length];

        dataset.backgroundColor =
          id === "withdrawChart"
            ? "rgba(85,242,139,0.12)"
            : greens[index % greens.length];
      });

      if (chart.options.plugins.legend) {
        chart.options.plugins.legend.labels.color =
          "#d9fbe4";
      }

      ["x", "y"].forEach(axis => {
        const scale = chart.options.scales[axis];
        if (!scale) return;

        if (scale.ticks) {
          scale.ticks.color = "#b4cdbb";
        }

        if (scale.grid) {
          scale.grid.color =
            "rgba(85,242,139,0.10)";
        }
      });

      chart.update("none");
    });
  }

  // Laskenta tapahtuu jo alkuperäisessä sovelluksessa.
  // Värit päivitetään laskennan jälkeen.
  document.querySelectorAll("input, select").forEach(element => {
    element.addEventListener("input", recolorCharts);
    element.addEventListener("change", recolorCharts);
  });

  recolorCharts();
})();
