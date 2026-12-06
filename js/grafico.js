//grafico

let instanciaGrafico = null;

function renderizarGrafico(dadosCurva, cicloAtual) {
    const ctx = document.getElementById('graficoBateria').getContext('2d');

    // Refaz a cada novo valor, grafico
    if (instanciaGrafico) {
        instanciaGrafico.destroy();
    }

    instanciaGrafico = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dadosCurva.labels,
            datasets: [
                {
                    label: 'Modelo Exponencial (%)',
                    data: dadosCurva.serieExponencial,
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    borderWidth: 2.5,
                    tension: 0.3,
                    pointRadius: 2
                },
                {
                    label: 'Aproximação Afim (%)',
                    data: dadosCurva.serieAfim,
                    borderColor: '#94a3b8',
                    borderDash: [5, 5],
                    borderWidth: 2,
                    tension: 0,
                    pointRadius: 0
                },
                {
                    label: 'Limite Troca (80%)',
                    data: dadosCurva.linhaCorte80,
                    borderColor: '#ef4444',
                    borderWidth: 1.5,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 12, font: { size: 11 } }
                },
                tooltip: {
                    callbacks: {
                        title: (items) => `Ciclo: ${items[0].label}`,
                        label: (item) => `${item.dataset.label}: ${item.raw}%`
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Número de Ciclos (n)', font: { size: 11 } }
                },
                y: {
                    min: 70,
                    max: 100,
                    title: { display: true, text: 'Capacidade (%)', font: { size: 11 } }
                }
            }
        }
    });
}