/*
  modelos.js
  Apenas a matemática do trabalho. Não mexe na tela.

  C0    capacidade nominal (mAh)
  NEOL  ciclos até 80% de C0
  f     uso diário (ciclos por dia) = % gasta por dia / 100
  dias  tempo de uso
  n     ciclos equivalentes realizados = f · dias
*/

const FATOR_EOL = 0.8;

function calcularK(NEOL) {
  return -Math.log(FATOR_EOL) / NEOL;
}

function calcularA(C0, NEOL) {
  return ((1 - FATOR_EOL) * C0) / NEOL;
}

function capacidadeExponencial(C0, NEOL, n) {
  return C0 * Math.exp(-calcularK(NEOL) * n);
}

function capacidadeAfim(C0, NEOL, n) {
  return C0 - calcularA(C0, NEOL) * n;
}

function diasDesde(dataISO, hoje = new Date()) {
  const inicio = new Date(dataISO + "T00:00:00");
  return Math.floor((hoje - inicio) / 86400000);
}

function ciclosRealizados(f, dias) {
  return f * dias;
}

function tempoRestante(NEOL, n, f) {
  const ciclos = Math.max(0, NEOL - n);
  const dias = ciclos / f;
  return { ciclos: ciclos, dias: dias, meses: dias / 30 };
}

function classificarSaude(saude) {
  if (saude >= 90) return { classe: "alert-success", texto: "Bateria em ótimo estado. Não precisa trocar." };
  if (saude >= 85) return { classe: "alert-success", texto: "Bateria em bom estado. Desgaste normal." };
  if (saude > 80) return { classe: "alert-warning", texto: "Atenção: a troca está se aproximando. Vale se planejar." };
  return { classe: "alert-danger", texto: "Troque a bateria agora. Abaixo de 80% o desgaste acelera." };
}
