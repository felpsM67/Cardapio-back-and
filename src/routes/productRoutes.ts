import { Router } from 'express';
import { expressRouteAdapter } from '@/adapters/express-route-adapter';
import { criarProduto, listarProdutos, editarProduto, deletarProduto } from '@/controllers/product';
import { authMiddleware } from '@/middlewares';

const productRoutes = Router();

productRoutes.post('/', authMiddleware, expressRouteAdapter(criarProduto.handle.bind(criarProduto)));
productRoutes.get('/', expressRouteAdapter(listarProdutos.handle.bind(listarProdutos)));
productRoutes.put('/:id', authMiddleware, expressRouteAdapter(editarProduto.handle.bind(editarProduto)));
productRoutes.delete('/:id', authMiddleware, expressRouteAdapter(deletarProduto.handle.bind(deletarProduto)));

export default productRoutes;
