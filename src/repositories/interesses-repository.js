import usuarioRepository from "../repositories/user-repository.js";

let listaInteresses = [
  {
    id: 1,
    usuarioId: 1,
    interesses: "Jogar e Ler",
  },
  {
    id: 2,
    usuarioId: 2,
    interesses: "Ler, Estudar e Ler",
  },
];

export default function InteressesRepository() {
  const cadastrarInteresse = (novoInteresse) => {
    const idInteresse = listaInteresses.length + 1;

    const { usuarioId, interesses } = novoInteresse;

    const interesseExistente = listaInteresses.find(
      (interesse) => interesse.usuarioId === usuarioId,
    );

    const interesseAdicionado = interesseExistente ? String(novoInteresse?.interesses).concat(`, ${interesses}`) : null;

    const novoArrayInteresses = listaInteresses.map((interesse) => {
      if (interesse.id === usuarioId) {
        return {
          ...interesse,
          interesses: interesseAdicionado,
        };
      }
      return interesse;
    });

    const interesse = {
      id: idInteresse,
      ...novoInteresse,
    };

    if (interesseAdicionado) {
      listaInteresses = novoArrayInteresses;
      return interesse;
    }

    listaInteresses.push(interesse);

    return interesse;
  };

  const listarInteresses = () => {
    return listaInteresses;
  };

  const obterInteressesPorUsuarioId = (id) => {
    const interesse = listaInteresses.find((item) => id === item.usuarioId);
    return interesse;
  };

  const excluirInteresse = (id) => {
    const indiceInteresseParaExcluir = listaInteresses.findIndex(
      (interesse) => interesse.id === id,
    );

    listaInteresses.splice(indiceInteresseParaExcluir, 1);

    return "Interesse excluído com sucesso!";
  };

return {
    cadastrarInteresse,
    listarInteresses,
    obterInteressesPorUsuarioId,
    excluirInteresse,
  };
}