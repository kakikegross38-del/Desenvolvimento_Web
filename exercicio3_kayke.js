// Exercício 3 Kayke
// Sistema de Biblioteca

function criarMensagemLivro(titulo, autor) {
  return `O livro "${titulo}" foi escrito por ${autor}.`;
}

function sistemaBiblioteca(autoresTexto, autorPesquisado, titulo) {
  const autoresArray = autoresTexto.split(",");

  for (let i = 0; i < autoresArray.length; i++) {
    console.log(autoresArray[i]);
  }

  if (autoresArray.includes(autorPesquisado)) {
    console.log("Autor encontrado");
  } else {
    console.log("Autor não encontrado");
  }

  console.log(criarMensagemLivro(titulo, autorPesquisado));
  console.log(autoresArray.join(", "));
}

const autores1 = "Machado de Assis,Clarice Lispector,Monteiro Lobato";
const autores2 = "J. K. Rowling,J. R. R. Tolkien";

console.log("===== Exercício 3 Kayke =====");
console.log("Entrada 1:");
sistemaBiblioteca(autores1, "Machado de Assis", "Dom Casmurro");

console.log("-------------------------");

console.log("Entrada 2:");
sistemaBiblioteca(autores2, "Machado de Assis", "Dom Casmurro");
