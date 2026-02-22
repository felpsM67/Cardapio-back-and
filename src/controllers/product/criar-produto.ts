import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Product, Category, Store } from '@/models';

class CriarProdutoController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { categoryId, name, description, price, quantity } = httpRequest.body;
      const userId = httpRequest.userId;

      if (!categoryId || !name || !price) {
        return {
          statusCode: 400,
          body: { message: 'categoryId, name e price são obrigatórios' },
        };
      }

      // Verificar se a categoria existe e pertence ao usuário
      const categoria = await Category.findByPk(categoryId);
      if (!categoria) {
        return {
          statusCode: 404,
          body: { message: 'Categoria não encontrada' },
        };
      }

      const store = await Store.findByPk(categoria.storeId);
      if (!store || store.userId !== userId) {
        return {
          statusCode: 403,
          body: { message: 'Sem permissão para criar produto nesta categoria' },
        };
      }

      const produto = await Product.create({
        categoryId,
        name,
        description,
        price,
        quantity: quantity || 0,
      });

      return {
        statusCode: 201,
        body: {
          message: 'Produto criado com sucesso',
          produto,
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

export default new CriarProdutoController();
