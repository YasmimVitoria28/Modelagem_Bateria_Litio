/**
 * Controlador Principal da Interface
 */

document.getElementById('form-bateria').addEventListener('submit', function (evento) {
    evento.preventDefault();

    // 1. inputs do usuário
    const c0 = parseFloat(document.getElementById('capacidade').value);
    const mesesUso = parseFloat(document.getElementById('meses-uso').value);
    const usoDiarioPct = parseFloat(document.getElementById('uso-diario').value);
    const nEol = parseInt(document.getElementById('ciclos-fabrica').value, 10);

    // 2. Cálculos da modelagem (n = f * t) ciclos completos 
    const frequenciaDiaria = usoDiarioPct / 100;            
    const diasJaUsados = mesesUso * 30;
    const ciclosRealizados = Math.round(frequenciaDiaria * diasJaUsados);

    // Capacidade atual (mAh e %) pelo Modelo Exponencial C(n)
    const mahAtual = ModelosBateria.capacidadeExponencial(c0, ciclosRealizados, nEol);//cap. original e limite da fabricante
    const saudeEstimadaPct = (mahAtual / c0) * 100;//cap. max ainda consegue manter

    // Ciclos e tempo restantes até atingir N_EOL (80%)
    const ciclosRestantes = Math.max(0, nEol - ciclosRealizados);
    const diasRestantes = Math.round(ciclosRestantes / frequenciaDiaria);

    // 3. Atualiza os resultados na tela
    document.getElementById('res-mah-atual').textContent = `${Math.round(mahAtual)} mAh (${saudeEstimadaPct.toFixed(1)}%)`;
    document.getElementById('res-ciclos-feitos').textContent = `${ciclosRealizados} ciclos`;
    document.getElementById('res-ciclos-restantes').textContent = `${ciclosRestantes} ciclos`;
    document.getElementById('res-tempo-restante').textContent = formatarTempo(diasRestantes);

    // 4. Mensagem de diagnóstico
    const elStatus = document.getElementById('mensagem-status');
    if (saudeEstimadaPct <= 80) {
        elStatus.className = 'status alerta';
        elStatus.textContent = 'Atenção: Pela estimativa de uso, a bateria já atingiu o limite comercial (80%). Recomenda-se a troca preventiva.';
    } else {
        elStatus.className = 'status ok';
        elStatus.textContent = `Bateria em regime estável (~${saudeEstimadaPct.toFixed(1)}%). Faltam cerca de ${formatarTempo(diasRestantes)} para o ponto ideal de troca.`;
    }

    // 5. Exibe resultados e desenha o gráfico
    document.getElementById('resultado').classList.remove('oculto');
    const dadosGrafico = ModelosBateria.gerarDadosCurva(c0, nEol);
    renderizarGrafico(dadosGrafico);
});

function formatarTempo(totalDias) {
    if (totalDias <= 0) return 'Troca recomendada agora';
    if (totalDias < 30) return `${totalDias} dias`;

    const meses = (totalDias / 30).toFixed(1);
    if (totalDias < 365) return `${totalDias} dias (~${meses} meses)`;

    const anos = (totalDias / 365).toFixed(1);
    return `${totalDias} dias (~${anos} anos)`;
}