/*
  grafico.js
  Desenha o gráfico de capacidade × ciclos (0 até NEOL) com Chart.js.
  Depende de: Chart.js e modelos.js.
*/

let grafico = null;

// Gera os pontos {x: ciclos, y: mAh} de uma função de capacidade
function gerarPontos(funcao, C0, NEOL, quantidade) {
  const pontos = [];
  for (let i = 0; i <= quantidade; i++) {
    const n = (NEOL * i) / quantidade;
    pontos.push({ x: n, y: funcao(C0, NEOL, n) });
  }
  return pontos;
}

function atualizarGrafico(C0, NEOL) {
  const ctx = document.getElementById("grafico").getContext("2d");
  const quantidade = 50;

  const exponencial = gerarPontos(capacidadeExponencial, C0, NEOL, quantidade);
  const afim = gerarPontos(capacidadeAfim, C0, NEOL, quantidade);
  const limite = [
    { x: 0, y: FATOR_EOL * C0 },
    { x: NEOL, y: FATOR_EOL * C0 }
  ];

  const datasets = [
    {
      label: "Exponencial: C(n) = C₀ · 0,8^(n/N_EOL)",
      data: exponencial,
      borderColor: "#1f7a4d",
      backgroundColor: "#1f7a4d",
      borderWidth: 3,
      pointRadius: 0,
      tension: 0
    },
    {
      label: "Afim: C(n) = C₀ − a · n",
      data: afim,
      borderColor: "#e07b00",
      backgroundColor: "#e07b00",
      borderWidth: 2,
      borderDash: [8, 5],
      pointRadius: 0,
      tension: 0
    },
    {
      label: "Fim de vida (80% de C₀)",
      data: limite,
      borderColor: "#c0392b",
      backgroundColor: "#c0392b",
      borderWidth: 1.5,
      borderDash: [2, 4],
      pointRadius: 0
    }
  ];

  // Se o gráfico já existe, só troca os dados
  if (grafico) {
    grafico.data.datasets = datasets;
    grafico.options.scales.y.min = Math.floor(0.78 * C0);
    grafico.options.scales.y.max = Math.ceil(C0);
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
          title: { display: true, text: "Ciclos equivalentes (n)" }
        },
        y: {
          min: Math.floor(0.78 * C0),
          max: Math.ceil(C0),
          title: { display: true, text: "Capacidade (mAh)" }
        }
      }
    }
  });
}