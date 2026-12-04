/*
  grafico.js
  Gráfico de capacidade × ciclos com a posição atual da bateria.
  Depende de: Chart.js e modelos.js.
*/

let grafico = null;

function gerarPontos(funcao, C0, NEOL, nMax, quantidade) {
  const pontos = [];
  for (let i = 0; i <= quantidade; i++) {
    const n = (nMax * i) / quantidade;
    pontos.push({ x: n, y: funcao(C0, NEOL, n) });
  }
  return pontos;
}

function atualizarGrafico(C0, NEOL, n) {
  const ctx = document.getElementById("grafico").getContext("2d");
  const nMax = Math.max(NEOL, n * 1.05);
  const capAtual = capacidadeExponencial(C0, NEOL, n);
  const yMin = Math.floor(Math.min(0.78 * C0, capAtual * 0.98));
  const yMax = Math.ceil(C0);

  const datasets = [
    {
      label: "Exponencial: C(n) = C₀ · 0,8^(n/N_EOL)",
      data: gerarPontos(capacidadeExponencial, C0, NEOL, nMax, 50),
      borderColor: "#1f7a4d",
      backgroundColor: "#1f7a4d",
      borderWidth: 3,
      pointRadius: 0,
      tension: 0
    },
    {
      label: "Afim: C(n) = C₀ − a · n",
      data: gerarPontos(capacidadeAfim, C0, NEOL, nMax, 50),
      borderColor: "#e07b00",
      backgroundColor: "#e07b00",
      borderWidth: 2,
      borderDash: [8, 5],
      pointRadius: 0,
      tension: 0
    },
    {
      label: "Fim de vida (80% de C₀)",
      data: [
        { x: 0, y: FATOR_EOL * C0 },
        { x: nMax, y: FATOR_EOL * C0 }
      ],
      borderColor: "#c0392b",
      backgroundColor: "#c0392b",
      borderWidth: 1.5,
      borderDash: [2, 4],
      pointRadius: 0
    },
    {
      type: "scatter",
      label: "Sua bateria hoje",
      data: [{ x: n, y: capAtual }],
      borderColor: "#2b6cb0",
      backgroundColor: "#2b6cb0",
      pointRadius: 8,
      pointHoverRadius: 10
    }
  ];

  if (grafico) {
    grafico.data.datasets = datasets;
    grafico.options.scales.x.max = nMax;
    grafico.options.scales.y.min = yMin;
    grafico.options.scales.y.max = yMax;
    grafico.update();
    return;
  }

  grafico = new Chart(ctx, {
    type: "line",
    data: { datasets: datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "nearest", intersect: false },
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            title: function (itens) {
              return "Ciclo " + Math.round(itens[0].parsed.x);
            },
            label: function (item) {
              return item.dataset.label.split(":")[0] + ": " +
                Math.round(item.parsed.y).toLocaleString("pt-BR") + " mAh";
            }
          }
        }
      },
      scales: {
        x: {
          type: "linear",
          min: 0,
          max: nMax,
          title: { display: true, text: "Ciclos equivalentes (n)" }
        },
        y: {
          min: yMin,
          max: yMax,
          title: { display: true, text: "Capacidade (mAh)" }
        }
      }
    }
  });
}
