import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Order } from '@/models';

class CriarPedidoController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { storeId, customerName, customerPhone, customerEmail, items, totalPrice, paymentMethod, notes } = httpRequest.body;

      if (!storeId || !customerName || !customerPhone || !items || !totalPrice) {
        return {
          statusCode: 400,
          body: { message: 'storeId, customerName, customerPhone, items e totalPrice são obrigatórios' },
        };
      }

      const pedido = await Order.create({
        storeId,
        customerName,
        customerPhone,
        customerEmail,
        items,
        totalPrice,
        paymentMethod: paymentMethod || 'cash',
        notes,
      });

      return {
        statusCode: 201,
        body: {
          message: 'Pedido criado com sucesso',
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

export default new CriarPedidoController();
