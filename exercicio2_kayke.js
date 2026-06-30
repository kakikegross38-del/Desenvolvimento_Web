// Exercício 2 Kayke
// Sistema de Matrícula Acadêmica

function controlarDisciplinas(disciplinas) {
  for (let i = 0; i < disciplinas.length; i++) {
    if (disciplinas[i] === "") {
      continue;
    }

    console.log(disciplinas[i]);

    if (disciplinas[i] === "TCC") {
      console.log("Laço interrompido");
      break;
    }
  }

  console.log(`Total: ${disciplinas.length}`);

  if (disciplinas.includes("JavaScript")) {
    console.log("Aluno cursa JavaScript");
  } else {
    console.log("Aluno não cursa JavaScript");
  }

  disciplinas.push("Lógica de Programação");
}

const disciplinas1 = [
  "HTML",
  "CSS",
  "JavaScript"
];

const disciplinas2 = [
  "Banco de Dados",
  "",
  "TCC",
  "Redes"
];

console.log("===== Exercício 2 Kayke =====");
console.log("Entrada 1:");
controlarDisciplinas(disciplinas1);

console.log("-------------------------");

console.log("Entrada 2:");
controlarDisciplinas(disciplinas2);
