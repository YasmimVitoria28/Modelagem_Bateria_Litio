/*
  main.js
  Lê os campos, chama as funções de modelos.js,
  atualiza os resultados e manda os dados para grafico.js.
*/

const formulario = document.getElementById("form-calculadora");
const campoErro = document.getElementById("mensagem-erro");

function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  });
}

// Converte meses em texto: "1 ano e 9 meses"
function mesesParaTexto(meses) {
  const total = Math.round(meses);
  const anos = Math.floor(total / 12);
  const resto = total % 12;
  const partes = [];
  if (anos > 0) partes.push(anos + (anos === 1 ? " ano" : " anos"));
  if (resto > 0 || anos === 0) partes.push(resto + (resto === 1 ? " mês" : " meses"));
  return partes.join(" e ");
}

function mostrarErro(texto) {
  campoErro.textContent = texto;
  campoErro.hidden = false;
}

function calcular() {
  const C0 = parseFloat(document.getElementById("c0").value);
  const NEOL = parseFloat(document.getElementById("neol").value);
  const f = parseFloat(document.getElementById("freq").value);

  if (!(C0 > 0) || !(NEOL > 0) || !(f > 0)) {
    mostrarErro("Preencha C₀, N_EOL e f com valores maiores que zero.");
    return;
  }
  campoErro.hidden = true;

  // Cálculos (modelos.js)
  const tempo = tempoAteTroca(NEOL, f);
  const k = calcularK(NEOL);
  const a = calcularA(C0, NEOL);
  const capacidadeEOL = capacidadeExponencial(C0, NEOL, NEOL);

  // Resultados na tela
  document.getElementById("res-dias").textContent = formatar(tempo.dias, 0) + " dias";
  document.getElementById("res-meses").textContent =
    "≈ " + formatar(tempo.meses, 1) + " meses (" + mesesParaTexto(tempo.meses) + ")";
  document.getElementById("res-capacidade").textContent =
    formatar(capacidadeEOL, 0) + " mAh";
  document.getElementById("res-k").textContent = formatar(k, 6);
  document.getElementById("res-a").textContent = formatar(a, 4);

  // Gráfico (grafico.js)
  atualizarGrafico(C0, NEOL);
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  calcular();
});

// Já abre com os valores padrão calculados
calcular();