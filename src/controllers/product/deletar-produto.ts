import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Product, Category, Store } from '@/models';

class DeletarProdutoController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const userId = httpRequest.userId;

      if (!id) {
        return {
          statusCode: 400,
          body: { message: 'ID do produto é obrigatório' },
        };
      }

      const produto = await Product.findByPk(id);
      if (!produto) {
        return {
          statusCode: 404,
          body: { message: 'Produto não encontrado' },
        };
      }

      // Verificar permissão
      const categoria = await Category.findByPk(produto.categoryId);
      const store = await Store.findByPk(categoria?.storeId);
      if (!store || store.userId !== userId) {
        return {
          statusCode: 403,
          body: { message: 'Sem permissão para deletar este produto' },
        };
      }

      await produto.destroy();

      return {
        statusCode: 200,
        body: { message: 'Produto deletado com sucesso' },
      };
    } catch (error: any) {
      return {
        statusCode: 500,
        body: { message: error.message },
      };
    }
  }
}

export default new DeletarProdutoController();
