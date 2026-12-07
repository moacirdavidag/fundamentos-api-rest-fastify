// É responsável pelo acesso à camada de dados ou banco de dados
let usuarios = [
  {
    id: 1,
    nome: "Mário Eduardo",
    idade: 19,
    cidade: "Brasília",
  },
  {
    id: 2,
    nome: "Moacir David",
    idade: 24,
    cidade: "Marizópolis",
  },
];

let listaInteresses = [
  {
    id: 1,
    interesses: "Jogar e Ler",
  },
  {
    id: 2,
    interesses: "Ler, Estudar e Ler",
  },
];

export default function UsuarioRepository() {
  const listarUsuarios = () => {
    return usuarios;
  };

  const obterUsuarioPorId = (id) => {
    const usuario = usuarios.find((user) => user.id === id);

    return usuario;
  };

  const criarUsuario = (usuario) => {
    let idUsuarios = usuarios.length;

    const idUsuario = idUsuarios + 1;
    usuarios.push({
      ...usuario,
      id: idUsuario,
    });

    return usuarios;
  };

  const cadastrarInteresse = (novoInteresse) => {
    const idInteresse = listaInteresses.length + 1;

    // Refatorar obedecendo o princípio de responsabilidade única (SRP)

    const { usuarioId, interesses } = novoInteresse;

    const interesseExistente = listaInteresses.find(
      (interesse) => interesse.id === usuarioId,
    );

    const interesseAdicionado = interesseExistente ? String(novoInteresse?.interesses).concat(`, ${interesses}`) : null;

    console.log(`# Interessado adicionado: ${interesseAdicionado}`);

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

  const excluirUsuario = (id) => {
    const indiceUsuarioParaExcluir = usuarios.findIndex(
      (user) => user.id === id,
    );

    usuarios.splice(indiceUsuarioParaExcluir, 1);

    return "Usuário excluído com sucesso!";
  };

  const listarInteresses = () => {
    return listaInteresses;
  };

  const obterInteressesPorUsuarioId = (id) => {
    const interesse = listaInteresses.find((item) => id === item.id);
    return interesse;
  };

  console.log(obterInteressesPorUsuarioId(1));

  return {
    listarUsuarios,
    listarInteresses,
    obterInteressesPorUsuarioId,
    obterUsuarioPorId,
    criarUsuario,
    excluirUsuario,
    cadastrarInteresse,
  };
}
