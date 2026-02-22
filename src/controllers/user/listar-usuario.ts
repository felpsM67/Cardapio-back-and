import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { User } from '@/models';

class ListarUsuarioController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const usuarios = await User.findAll({
        attributes: { exclude: ['password'] },
      });

      return {
        statusCode: 200,
        body: {
          message: 'Usuários listados com sucesso',
          usuarios,
        },
      };
    } catch (error: any) {
      return {
        statusCode: 500,
        body: { message: error.message },
      };
    }
  }
}

export default new ListarUsuarioController();
