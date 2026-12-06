/**
 * Módulo de Modelagem Matemática - Degradação de Baterias de Íons de Lítio
 */

const ModelosBateria = {
    // Calcula a constante de decaimento k para o modelo exponencial: k = -ln(0.8) / N_EOL
    calcularConstanteK(nEol) {
        return -Math.log(0.8) / nEol; // ~ 0.22314 / nEol
    },

    // Calcula a taxa de perda constante 'a' para o modelo afim: a = (0.2 * C0) / N_EOL
    calcularTaxaA(c0, nEol) {
        return (0.2 * c0) / nEol;
    },

    // Modelo Principal (Exponencial): C(n) = C0 * e^(-k * n)
    capacidadeExponencial(c0, n, nEol) {
        const k = this.calcularConstanteK(nEol);
        return c0 * Math.exp(-k * n);
    },

    // Modelo Comparativo (Afim/Linear): C(n) = C0 - a * n
    capacidadeAfim(c0, n, nEol) {
        const a = this.calcularTaxaA(c0, nEol);
        return Math.max(0, c0 - a * n);
    },

    // Função Inversa (Exponencial): descobre quantos ciclos 'n' já ocorreram dada a saúde atual (%)
    // Como Saude = e^(-k * n)  =>  n = -ln(Saude) / k
    estimarCiclosAtuais(saudePercentual, nEol) {
        if (saudePercentual >= 100) return 0;
        const fracao = saudePercentual / 100;
        const k = this.calcularConstanteK(nEol);
        return Math.round(-Math.log(fracao) / k);
    },

    // Gera os pontos para plotagem do gráfico (de 0 até 120% do N_EOL para visualizar o limite de 80%)
    gerarDadosCurva(c0, nEol) {
        const maxCiclos = Math.round(nEol * 1.2);
        const passo = Math.max(10, Math.round(maxCiclos / 12));
        
        const labels = [];
        const serieExponencial = [];
        const serieAfim = [];
        const linhaCorte80 = [];

        for (let n = 0; n <= maxCiclos; n += passo) {
            labels.push(n);
            // Calcula em percentual (%) para facilitar a leitura visual no gráfico
            const pctExp = (this.capacidadeExponencial(c0, n, nEol) / c0) * 100;
            const pctAfim = (this.capacidadeAfim(c0, n, nEol) / c0) * 100;

            serieExponencial.push(Number(pctExp.toFixed(2)));
            serieAfim.push(Number(pctAfim.toFixed(2)));
            linhaCorte80.push(80); // Limiar comercial (EOL)
        }

        return { labels, serieExponencial, serieAfim, linhaCorte80 };
    }
};