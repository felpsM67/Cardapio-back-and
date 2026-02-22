import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Store } from '@/models';

class EditarLojaController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const { name, description, phone, email, address, city, state, zipCode, openingTime, closingTime } = httpRequest.body;
      const userId = httpRequest.userId;

      if (!id) {
        return {
          statusCode: 400,
          body: { message: 'ID da loja é obrigatório' },
        };
      }

      const loja = await Store.findByPk(id);

      if (!loja) {
        return {
          statusCode: 404,
          body: { message: 'Loja não encontrada' },
        };
      }

      // Verificar se o usuário é dono da loja
      if (loja.userId !== userId) {
        return {
          statusCode: 403,
          body: { message: 'Você não tem permissão para editar esta loja' },
        };
      }

      await loja.update({
        name: name || loja.name,
        description: description || loja.description,
        phone: phone || loja.phone,
        email: email || loja.email,
        address: address || loja.address,
        city: city || loja.city,
        state: state || loja.state,
        zipCode: zipCode || loja.zipCode,
        openingTime: openingTime || loja.openingTime,
        closingTime: closingTime || loja.closingTime,
      });

      return {
        statusCode: 200,
        body: {
          message: 'Loja atualizada com sucesso',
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

export default new EditarLojaController();
