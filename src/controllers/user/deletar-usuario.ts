import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { User } from '@/models';

class DeletarUsuarioController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;

      // Validação
      if (!id) {
        return {
          statusCode: 400,
          body: { message: 'ID do usuário é obrigatório' },
        };
      }

      // Buscar usuário
      const usuario = await User.findByPk(id);
      if (!usuario) {
        return {
          statusCode: 404,
          body: { message: 'Usuário não encontrado' },
        };
      }

      // Deletar usuário
      await usuario.destroy();

      return {
        statusCode: 200,
        body: { message: 'Usuário deletado com sucesso' },
      };
    } catch (error: any) {
      return {
        statusCode: 500,
        body: { message: error.message },
      };
    }
  }
}

export default new DeletarUsuarioController();
