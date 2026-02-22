import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Order, Store } from '@/models';

class AtualizarPedidoController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const { status, paymentStatus } = httpRequest.body;
      const userId = httpRequest.userId;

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

      // Verificar permissão
      const store = await Store.findByPk(pedido.storeId);
      if (!store || store.userId !== userId) {
        return {
          statusCode: 403,
          body: { message: 'Sem permissão para atualizar este pedido' },
        };
      }

      await pedido.update({
        status: status || pedido.status,
        paymentStatus: paymentStatus || pedido.paymentStatus,
      });

      return {
        statusCode: 200,
        body: {
          message: 'Pedido atualizado com sucesso',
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

export default new AtualizarPedidoController();
