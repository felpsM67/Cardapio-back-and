import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Order } from '@/models';

class ListarPedidosController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { storeId } = httpRequest.query;

      if (!storeId) {
        return {
          statusCode: 400,
          body: { message: 'storeId é obrigatório' },
        };
      }

      const pedidos = await Order.findAll({
        where: { storeId },
        order: [['createdAt', 'DESC']],
      });

      return {
        statusCode: 200,
        body: {
          message: 'Pedidos listados com sucesso',
          pedidos,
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

export default new ListarPedidosController();
