import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Store } from '@/models';

class ObterLojaController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { slug } = httpRequest.params;

      if (!slug) {
        return {
          statusCode: 400,
          body: { message: 'Slug é obrigatório' },
        };
      }

      const loja = await Store.findOne({ where: { slug } });

      if (!loja) {
        return {
          statusCode: 404,
          body: { message: 'Loja não encontrada' },
        };
      }

      return {
        statusCode: 200,
        body: {
          message: 'Loja obtida com sucesso',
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

export default new ObterLojaController();
