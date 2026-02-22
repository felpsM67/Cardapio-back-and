import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Category, Store } from '@/models';

class CriarCategoriaController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { storeId, name, description, order } = httpRequest.body;
      const userId = httpRequest.userId;

      if (!storeId || !name) {
        return {
          statusCode: 400,
          body: { message: 'storeId e name são obrigatórios' },
        };
      }

      // Verificar se a loja existe e pertence ao usuário
      const store = await Store.findByPk(storeId);
      if (!store || store.userId !== userId) {
        return {
          statusCode: 403,
          body: { message: 'Loja não encontrada ou sem permissão' },
        };
      }

      const categoria = await Category.create({
        storeId,
        name,
        description,
        order: order || 0,
      });

      return {
        statusCode: 201,
        body: {
          message: 'Categoria criada com sucesso',
          categoria,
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

export default new CriarCategoriaController();
