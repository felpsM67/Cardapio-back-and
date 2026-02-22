import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Store } from '@/models';

class CriarLojaController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { name, slug, description, phone, email, address, city, state, zipCode, openingTime, closingTime } = httpRequest.body;
      const userId = httpRequest.userId;

      // Validações
      if (!name || !slug) {
        return {
          statusCode: 400,
          body: { message: 'Nome e slug são obrigatórios' },
        };
      }

      if (!userId) {
        return {
          statusCode: 401,
          body: { message: 'Usuário não autenticado' },
        };
      }

      // Verificar se slug já existe
      const lojaExistente = await Store.findOne({ where: { slug } });
      if (lojaExistente) {
        return {
          statusCode: 409,
          body: { message: 'Slug já cadastrado' },
        };
      }

      // Criar loja
      const loja = await Store.create({
        userId,
        name,
        slug,
        description,
        phone,
        email,
        address,
        city,
        state,
        zipCode,
        openingTime,
        closingTime,
      });

      return {
        statusCode: 201,
        body: {
          message: 'Loja criada com sucesso',
          loja,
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

export default new CriarLojaController();
