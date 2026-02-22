import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { User } from '@/models';

class CriarUsuarioController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { name, email, password, phone } = httpRequest.body;

      // Validações
      if (!name || !email || !password) {
        return {
          statusCode: 400,
          body: { message: 'Nome, email e senha são obrigatórios' },
        };
      }

      // Verificar se usuário já existe
      const usuarioExistente = await User.findOne({ where: { email } });
      if (usuarioExistente) {
        return {
          statusCode: 409,
          body: { message: 'Email já cadastrado' },
        };
      }

      // Criar usuário
      const usuario = await User.create({
        name,
        email,
        password,
        phone,
      });

      return {
        statusCode: 201,
        body: {
          message: 'Usuário criado com sucesso',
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

export default new CriarUsuarioController();
