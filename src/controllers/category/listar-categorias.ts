import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Category } from '@/models';

class ListarCategoriasController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { storeId } = httpRequest.query;

      if (!storeId) {
        return {
          statusCode: 400,
          body: { message: 'storeId é obrigatório' },
        };
      }

      const categorias = await Category.findAll({
        where: { storeId },
        order: [['order', 'ASC']],
      });

      return {
        statusCode: 200,
        body: {
          message: 'Categorias listadas com sucesso',
          categorias,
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

export default new ListarCategoriasController();
