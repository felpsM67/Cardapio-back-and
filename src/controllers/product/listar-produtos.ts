import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Product } from '@/models';

class ListarProdutosController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { categoryId } = httpRequest.query;

      if (!categoryId) {
        return {
          statusCode: 400,
          body: { message: 'categoryId é obrigatório' },
        };
      }

      const produtos = await Product.findAll({
        where: { categoryId },
      });

      return {
        statusCode: 200,
        body: {
          message: 'Produtos listados com sucesso',
          produtos,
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

export default new ListarProdutosController();
