// Exercício 4 Kayke
// Sistema de Controle Financeiro

function calcularGastos(gastosTexto) {
  let total = 0;

  for (let i = 0; i < gastosTexto.length; i++) {
    const valorConvertido = Number(gastosTexto[i]);

    if (isNaN(valorConvertido)) {
      continue;
    }

    total += valorConvertido;
  }

  return total;
}

function exibirControleFinanceiro(gastos) {
  const total = calcularGastos(gastos);

  console.log(`Total: R$ ${total}`);

  if (total > 2000) {
    console.log("Limite ultrapassado");
  } else {
    console.log("Gastos dentro do limite");
  }
}

const gastos1 = [
  "500",
  "350.50",
  "1000"
];

const gastos2 = [
  "800",
  "900",
  "700"
];

console.log("===== Exercício 4 Kayke =====");
console.log("Entrada 1:");
exibirControleFinanceiro(gastos1);

console.log("-------------------------");

console.log("Entrada 2:");
exibirControleFinanceiro(gastos2);
