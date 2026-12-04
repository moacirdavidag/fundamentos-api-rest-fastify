
import UsuarioRepository from "../repositories/user-repository.js";

export default function UsuarioService() {
  const usuariosRepository = new UsuarioRepository();

  const listarUsuarios = () => {
    return usuariosRepository.listarUsuarios();
  };

  const listarInteresse = () => {
    return usuariosRepository.listarInteresses();
  };

  const obterUsuarioPorId = (id) => {
    const idNumerico = Number(id);

    return usuariosRepository.obterUsuarioPorId(idNumerico) ?? null;
  };

  const listarInteressesporId = (id) => {
    const idNumerico = Number(id);

    return usuariosRepository.obterInteressesPorUsuarioId(idNumerico) ?? null;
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

  return usuariosRepository.cadastrarInteresse({
    usuarioId: Number(usuarioId),
    interesses,
  });
};

  return {
    listarUsuarios,
    listarInteresse,
    obterUsuarioPorId,
    listarInteressesporId,
    criarUsuario,
    excluirUsuario,
    cadastrarInteresse,
  };
}
