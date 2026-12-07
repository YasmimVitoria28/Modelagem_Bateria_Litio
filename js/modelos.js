
const ModelosBateria = {
    // Constante de decaimento k para o modelo exponencial: k = -ln(0.8) / N_EOL
    calcularConstanteK(nEol) {
        return -Math.log(0.8) / nEol; // ~ 0.22314 / nEol
    },

    // Taxa de perda constante 'a' para o modelo afim: a = (0.2 * C0) / N_EOL
    calcularTaxaA(c0, nEol) {
        return (0.2 * c0) / nEol;
    },

    // Modelo Principal (Exponencial): C(n) = C0 * e^(-k * n)
    capacidadeExponencial(c0, n, nEol) {
        const k = this.calcularConstanteK(nEol);
        return c0 * Math.exp(-k * n);//fat. decai. * Co
    },

    // Modelo Comparativo (Afim/Linear): C(n) = C0 - a * n
    capacidadeAfim(c0, n, nEol) {
        const a = this.calcularTaxaA(c0, nEol); //cap. at.
        return Math.max(0, c0 - a * n); 
    },

        // Gera os pontos para plotagem do gráfico (de 0 até 120% do N_EOL)
        gerarDadosCurva(c0, nEol) {
            const maxCiclos = Math.round(nEol * 1.2);
            const passo = Math.max(10, Math.round(maxCiclos / 12));
            
            const labels = [];
            const serieExponencial = [];
            const serieAfim = [];
            const linhaCorte80 = [];

            for (let n = 0; n <= maxCiclos; n += passo) {
                labels.push(n);
                const pctExp = (this.capacidadeExponencial(c0, n, nEol) / c0) * 100;
                const pctAfim = (this.capacidadeAfim(c0, n, nEol) / c0) * 100;

                serieExponencial.push(Number(pctExp.toFixed(2)));
                serieAfim.push(Number(pctAfim.toFixed(2)));
                linhaCorte80.push(80);
            }

            return { labels, serieExponencial, serieAfim, linhaCorte80 };
        }
    };