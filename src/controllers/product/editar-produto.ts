import { HttpRequest, HttpResponse } from '@/adapters/express-route-adapter';
import { Product, Category, Store } from '@/models';

class EditarProdutoController {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const { name, description, price, quantity, isAvailable } = httpRequest.body;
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
          body: { message: 'Sem permissão para editar este produto' },
        };
      }

      await produto.update({
        name: name || produto.name,
        description: description || produto.description,
        price: price || produto.price,
        quantity: quantity !== undefined ? quantity : produto.quantity,
        isAvailable: isAvailable !== undefined ? isAvailable : produto.isAvailable,
      });

      return {
        statusCode: 200,
        body: {
          message: 'Produto atualizado com sucesso',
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

export default new EditarProdutoController();
