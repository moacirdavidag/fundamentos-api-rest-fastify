
import UsuarioRepository from "../repositories/user-repository.js";
import InteressesRepository from "../repositories/interesses-repository.js";

export default function UsuarioService() {
  const usuariosRepository = new UsuarioRepository();
  const interesseRepository = new InteressesRepository();

  const listarUsuarios = () => {
    return usuariosRepository.listarUsuarios();
  };

  const listarInteresses = () => {
    return interesseRepository.listarInteresses();
  };

  const obterUsuarioPorId = (id) => {
    const idNumerico = Number(id);

    return usuariosRepository.obterUsuarioPorId(idNumerico) ?? null;
  };

  const listarInteressesporId = (id) => {
    const idNumerico = Number(id);

    return interesseRepository.obterInteressesPorUsuarioId(idNumerico) ?? null;
  };

  const criarUsuario = (usuario) => {
    const { nome, idade, cidade } = usuario;

    const usuarioObjeto = {
      nome,
      idade,
      cidade,
    };

    if (!nome) return "nome_obrigatorio";

    if (!idade) return "idade_obrigatoria";

    return usuariosRepository.criarUsuario(usuarioObjeto);
  };

  const excluirUsuario = (id) => {
    const idNumerico = Number(id);

    const usuarioExiste = obterUsuarioPorId(idNumerico);

    if (!usuarioExiste) {
      return "usuario_nao_existe";
    }

    return usuariosRepository.excluirUsuario(idNumerico);
  };

  const excluirInteresse = (id) => {
    const idNumerico = Number(id);

    const interesseExiste = listarInteresses().find((interesse) => interesse.id === idNumerico);

    if (!interesseExiste) {
      return "interesse_nao_existe";
    }

    return interesseRepository.excluirInteresse(idNumerico);
  };

  const cadastrarInteresse = (novoInteresse) => {
  const { usuarioId, interesses } = novoInteresse;

  if (!usuarioId || !interesses) {
    return "dados_obrigatorios";
  }

  const usuarioExiste = usuariosRepository.obterUsuarioPorId(
    Number(usuarioId)
  );

  if (!usuarioExiste) {
    return "usuario_nao_existe";
  }

  return interesseRepository.cadastrarInteresse({
    usuarioId: Number(usuarioId),
    interesses,
  });
};

  return {
    listarUsuarios,
    listarInteresses,
    obterUsuarioPorId,
    listarInteressesporId,
    criarUsuario,
    excluirUsuario,
    excluirInteresse,
    cadastrarInteresse,
  };
}
