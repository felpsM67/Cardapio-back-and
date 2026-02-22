import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Store } from '@/models';

class ListarLojasController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const lojas = await Store.findAll({
        where: { isActive: true },
      });

      return {
        statusCode: 200,
        body: {
          message: 'Lojas listadas com sucesso',
          lojas,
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

export default new ListarLojasController();
