
document.getElementById('form-bateria').addEventListener('submit', function (evento) {
    evento.preventDefault();

    // inputs
    const c0 = parseFloat(document.getElementById('capacidade').value);
    const saudeAtual = parseFloat(document.getElementById('saude-atual').value);
    const usoDiarioPct = parseFloat(document.getElementById('uso-diario').value);
    const nEol = parseInt(document.getElementById('ciclos-fabrica').value, 10);

    // freq/dia em ciclos-80% no dia=0.8 ciclo/dia
    const frequenciaDiaria = usoDiarioPct / 100;

    // modelagem
    const ciclosRealizados = ModelosBateria.estimarCiclosAtuais(saudeAtual, nEol);
    const mahAtual = Math.round(c0 * (saudeAtual / 100));
    const ciclosRestantes = Math.max(0, nEol - ciclosRealizados);
    
    // Tempot = ciclosRestantes/f
    const diasRestantes = Math.round(ciclosRestantes / frequenciaDiaria);

    //atualiza os textos
    document.getElementById('res-mah-atual').textContent = `${mahAtual} mAh`;
    document.getElementById('res-ciclos-feitos').textContent = `~${ciclosRealizados} ciclos`;
    document.getElementById('res-ciclos-restantes').textContent = `${ciclosRestantes} ciclos`;
    document.getElementById('res-tempo-restante').textContent = formatarTempo(diasRestantes);

    //mensagem
    const elStatus = document.getElementById('mensagem-status');
    if (saudeAtual <= 80) {
        elStatus.className = 'status alerta';
        elStatus.textContent = 'Atenção: Sua bateria já atingiu o limite comercial (80%). Recomenda-se a troca preventiva da bateria para prolongar a vida do aparelho.';
    } else {
        elStatus.className = 'status ok';
        elStatus.textContent = `Bateria em regime estável. Você ainda tem cerca de ${formatarTempo(diasRestantes)} antes de atingir o ponto ideal de substituição.`;
    }

    //resultado e grafico
    document.getElementById('resultado').classList.remove('oculto');
    const dadosGrafico = ModelosBateria.gerarDadosCurva(c0, nEol);
    renderizarGrafico(dadosGrafico, ciclosRealizados);
});

//converte dias/h/meses
function formatarTempo(totalDias) {
    if (totalDias <= 0) return 'Troca recomendada agora';
    if (totalDias < 30) return `${totalDias} dias`;

    const meses = (totalDias / 30).toFixed(1);
    if (totalDias < 365) return `${totalDias} dias (${meses} meses)`;

    const anos = (totalDias / 365).toFixed(1);
    return `${totalDias} dias (${anos} anos)`;
}