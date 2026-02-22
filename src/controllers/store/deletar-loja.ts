import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Store } from '@/models';

class DeletarLojaController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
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
          body: { message: 'Você não tem permissão para deletar esta loja' },
        };
      }

      await loja.destroy();

      return {
        statusCode: 200,
        body: { message: 'Loja deletada com sucesso' },
      };
    } catch (error: any) {
      return {
        statusCode: 500,
        body: { message: error.message },
      };
    }
  }
}

export default new DeletarLojaController();
