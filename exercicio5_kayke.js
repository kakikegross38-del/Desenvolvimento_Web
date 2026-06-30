// Exercício 5 Kayke
// Sistema Completo de Eventos

function formatarDataBrasileira(data) {
  return data.toLocaleDateString("pt-BR");
}

function exibirEvento(evento) {
  console.log(`Evento: ${evento.nome}`);

  if (evento.local) {
    console.log(`Local: ${evento.local}`);
  }

  console.log(formatarDataBrasileira(evento.data));
  console.log(`Participantes: ${evento.participantes.length}`);

  if (evento.participantes.length > 0) {
    console.log("Existe pelo menos um participante cadastrado");
  } else {
    console.log("Nenhum participante cadastrado");
  }

  console.log(`Local cadastrado: ${"local" in evento}`);

  console.log("Propriedades e valores:");
  for (let propriedade in evento) {
    console.log(`${propriedade}: ${evento[propriedade]}`);
  }

  console.log("Tipos das informações:");
  for (let propriedade in evento) {
    console.log(`${propriedade}: ${typeof evento[propriedade]}`);
  }
}

const evento1 = {
  nome: "Semana da Tecnologia",
  local: "Auditório",
  data: new Date("2026-08-20"),
  participantes: ["Ana", "Carlos", "Marcos"]
};

const evento2 = {
  nome: "Workshop Angular",
  local: "Laboratório 5",
  data: new Date("2026-09-10"),
  participantes: []
};

console.log("===== Exercício 5 Kayke =====");
console.log("Entrada 1:");
exibirEvento(evento1);

console.log("-------------------------");

console.log("Entrada 2:");
exibirEvento(evento2);
