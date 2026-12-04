/*
  main.js
  Lê os campos, chama modelos.js, atualiza resultados e gráfico.
*/

const formulario = document.getElementById("form-calculadora");
const campoErro = document.getElementById("mensagem-erro");
const campoData = document.getElementById("data-inicio");
const campoUso = document.getElementById("uso");
const campoPerfil = document.getElementById("perfil");
const campoNeolOutro = document.getElementById("neol-outro");

function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  });
}

function mesesParaTexto(meses) {
  const total = Math.round(meses);
  const anos = Math.floor(total / 12);
  const resto = total % 12;
  const partes = [];
  if (anos > 0) partes.push(anos + (anos === 1 ? " ano" : " anos"));
  if (resto > 0 || anos === 0) partes.push(resto + (resto === 1 ? " mês" : " meses"));
  return partes.join(" e ");
}

function dataISO(data) {
  const m = String(data.getMonth() + 1).padStart(2, "0");
  const d = String(data.getDate()).padStart(2, "0");
  return data.getFullYear() + "-" + m + "-" + d;
}

function mostrarErro(texto) {
  campoErro.textContent = texto;
  campoErro.hidden = false;
}

function definir(id, texto) {
  document.getElementById(id).textContent = texto;
}

function calcular() {
  const C0 = parseFloat(document.getElementById("c0").value);
  const f = parseFloat(campoUso.value) / 100;
  const NEOL = campoPerfil.value === "outro"
    ? parseFloat(campoNeolOutro.value)
    : parseFloat(campoPerfil.value);
  const informada = parseFloat(document.getElementById("saude-informada").value);

  if (!(C0 > 0)) return mostrarErro("Informe a capacidade da bateria em mAh.");
  if (!(NEOL > 0)) return mostrarErro("Informe os ciclos até 80% da bateria.");
  if (!campoData.value) return mostrarErro("Informe a data de compra ou da última troca da bateria.");

  const dias = diasDesde(campoData.value);
  if (dias < 0) return mostrarErro("A data não pode estar no futuro.");
  campoErro.hidden = true;

  const n = ciclosRealizados(f, dias);
  const capAtual = capacidadeExponencial(C0, NEOL, n);
  const saude = (capAtual / C0) * 100;
  const restante = tempoRestante(NEOL, n, f);
  const situacao = classificarSaude(saude);

  const status = document.getElementById("status");
  status.className = "alert fs-5 fw-semibold mb-3 " + situacao.classe;
  status.textContent = situacao.texto;

  definir("res-saude", formatar(saude, 1) + "%");
  definir("res-capacidade-atual", "≈ " + formatar(capAtual, 0) + " mAh de " + formatar(C0, 0) + " mAh");
  definir("res-tempo", mesesParaTexto(dias / 30));
  definir("res-ciclos", formatar(n, 0));
  definir("res-ciclos-restantes", formatar(restante.ciclos, 0));
  definir("res-k", formatar(calcularK(NEOL), 6));
  definir("res-a", formatar(calcularA(C0, NEOL), 4));

  if (restante.ciclos === 0) {
    definir("res-restante", "Agora");
    definir("res-data-troca", "Limite de " + formatar(NEOL, 0) + " ciclos atingido");
  } else {
    definir("res-restante", mesesParaTexto(restante.meses));
    const dataTroca = new Date();
    dataTroca.setDate(dataTroca.getDate() + Math.round(restante.dias));
    definir("res-data-troca", "por volta de " + dataTroca.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }));
  }

  definir("res-comparacao", informada > 0
    ? "O aparelho informa " + formatar(informada, 1) + "% (diferença de " + formatar(Math.abs(informada - saude), 1) + " p.p. em relação ao modelo)."
    : "");

  atualizarGrafico(C0, NEOL, n);
}

campoUso.addEventListener("input", function () {
  definir("uso-valor", campoUso.value + "%");
});

campoPerfil.addEventListener("change", function () {
  campoNeolOutro.classList.toggle("d-none", campoPerfil.value !== "outro");
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  calcular();
});

// Valor inicial: 1 ano de uso; data máxima: hoje
const hoje = new Date();
const umAnoAtras = new Date();
umAnoAtras.setFullYear(hoje.getFullYear() - 1);
campoData.max = dataISO(hoje);
campoData.value = dataISO(umAnoAtras);

calcular();
