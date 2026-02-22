import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Category, Store } from '@/models';

class DeletarCategoriaController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const userId = httpRequest.userId;

      if (!id) {
        return {
          statusCode: 400,
          body: { message: 'ID da categoria é obrigatório' },
        };
      }

      const categoria = await Category.findByPk(id);
      if (!categoria) {
        return {
          statusCode: 404,
          body: { message: 'Categoria não encontrada' },
        };
      }

      // Verificar permissão
      const store = await Store.findByPk(categoria.storeId);
      if (!store || store.userId !== userId) {
        return {
          statusCode: 403,
          body: { message: 'Sem permissão para deletar esta categoria' },
        };
      }

      await categoria.destroy();

      return {
        statusCode: 200,
        body: { message: 'Categoria deletada com sucesso' },
      };
    } catch (error: any) {
      return {
        statusCode: 500,
        body: { message: error.message },
      };
    }
  }
}

export default new DeletarCategoriaController();
