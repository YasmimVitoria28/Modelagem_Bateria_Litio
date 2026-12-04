/*
  modelos.js
  Apenas a matemática do trabalho. Não mexe na tela.

  Variáveis:
    C0    capacidade nominal de fábrica (mAh)
    NEOL  ciclos informados pelo fabricante até 80% de C0
    n     ciclos equivalentes realizados
    f     uso diário (ciclos por dia)
*/

// Fim de vida comercial: capacidade cai a 80% da original
const FATOR_EOL = 0.8;

/* ---------- Constantes dos modelos ---------- */

// Exponencial: k = -ln(0,8) / NEOL  (≈ 0,2231 / NEOL)
function calcularK(NEOL) {
  return -Math.log(FATOR_EOL) / NEOL;
}

// Afim: a = (0,2 · C0) / NEOL  (mAh perdidos por ciclo)
function calcularA(C0, NEOL) {
  return ((1 - FATOR_EOL) * C0) / NEOL;
}

/* ---------- Funções de capacidade ---------- */

// Modelo principal (exponencial): C(n) = C0 · e^(-k·n) = C0 · 0,8^(n/NEOL)
function capacidadeExponencial(C0, NEOL, n) {
  return C0 * Math.exp(-calcularK(NEOL) * n);
}

// Modelo comparativo (afim): C(n) = C0 - a·n
function capacidadeAfim(C0, NEOL, n) {
  return C0 - calcularA(C0, NEOL) * n;
}

/* ---------- Tempo até a troca ---------- */

// t = NEOL / f  (em dias); meses calculados com 30 dias
function tempoAteTroca(NEOL, f) {
  const dias = NEOL / f;
  const meses = dias / 30;
  return { dias: dias, meses: meses };
}