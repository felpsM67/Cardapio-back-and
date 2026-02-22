import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Order } from '@/models';

class ObterPedidoController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;

      if (!id) {
        return {
          statusCode: 400,
          body: { message: 'ID do pedido é obrigatório' },
        };
      }

      const pedido = await Order.findByPk(id);
      if (!pedido) {
        return {
          statusCode: 404,
          body: { message: 'Pedido não encontrado' },
        };
      }

      return {
        statusCode: 200,
        body: {
          message: 'Pedido obtido com sucesso',
          pedido,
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

export default new ObterPedidoController();
