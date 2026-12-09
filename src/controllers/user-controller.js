
import UsuarioService from "../services/user-service.js";


export default function UserController() {
  const usuarioService = new UsuarioService();

  const listarUsuarios = (request, reply) => {
    const usuarios = usuarioService.listarUsuarios();

    return reply.status(200).send(usuarios);
  };

  const listarInteresse = (request, reply) => {
    const listaInteresses = usuarioService.listarInteresse();

    return reply.status(200).send(listaInteresses);
  };

  const listarUsuarioPorId = (request, reply) => {
    const { id } = request.params;

    const usuario = usuarioService.obterUsuarioPorId(id);

    if (!usuario) {
      return reply.status(404).send("Usuário não encontrado!");
    }

    return reply.status(200).send(usuario);
  };

  const listarInteressesporId = (request, reply) => {
    const { id } = request.params;

    const listaInteresses = usuarioService.listarInteressesporId(id);

    if (!listaInteresses) {
      return reply.status(404).send("Interesses não encontrados!");
    }

    return reply.status(200).send(listaInteresses);
  };

  const criarUsuario = (request, reply) => {
    const { body } = request;

    const usuario = usuarioService.criarUsuario(body);

    if (usuario === "nome_obrigatorio") {
      return reply.status(400).send("O nome do usuário é obrigatório!");
    }

    if (usuario === "idade_obrigatoria") {
      return reply.status(400).send("A idade do usuário é obrigatória!");
    }

    return reply.status(201).send(usuario);
  };

  const excluirUsuario = (request, reply) => {
    const { id } = request.params;

    const usuarioExcluido = usuarioService.excluirUsuario(id);

    if (usuarioExcluido === "usuario_nao_existe") {
      return reply.status(404).send("O usuário não existe!");
    }

    return reply.status(204).send();
  };

  const excluirInteresse = (request, reply) => {
    const { id } = request.params;

    const interesseExcluido = usuarioService.excluirInteresse(id);

    if (interesseExcluido === "interesse_nao_existe") {
      return reply.status(404).send("O interesse não existe!");
    }

    return reply.status(204).send();
  };

  const cadastrarInteresse = (request, reply) => {
  const { body } = request;

  const interesse = usuarioService.cadastrarInteresse(body);

  if (interesse === "dados_obrigatorios") {
    return reply.status(400).send("Informe o usuário e os interesses!");
  }

  if (interesse === "usuario_nao_existe") {
    return reply.status(404).send("Usuário não encontrado!");
  }

  return reply.status(201).send(interesse);
};

  return {
    listarUsuarios,
    listarUsuarioPorId,
    criarUsuario,
    excluirUsuario,
    listarInteresse,
    listarInteressesporId,
    cadastrarInteresse,
    excluirInteresse,
  };
}
