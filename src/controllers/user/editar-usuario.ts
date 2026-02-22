import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { User } from '@/models';

class EditarUsuarioController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const { name, email, phone } = httpRequest.body;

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

      // Atualizar usuário
      await usuario.update({
        name: name || usuario.name,
        email: email || usuario.email,
        phone: phone || usuario.phone,
      });

      return {
        statusCode: 200,
        body: {
          message: 'Usuário atualizado com sucesso',
          usuario: {
            id: usuario.id,
            name: usuario.name,
            email: usuario.email,
            phone: usuario.phone,
          },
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

export default new EditarUsuarioController();
