import { Router } from 'express';
import { expressRouteAdapter } from '@/adapters/express-route-adapter';
import { criarPedido, listarPedidos, atualizarPedido, obterPedido } from '@/controllers/order';
import { authMiddleware } from '@/middlewares';

const orderRoutes = Router();

orderRoutes.post('/', expressRouteAdapter(criarPedido.handle.bind(criarPedido)));
orderRoutes.get('/', authMiddleware, expressRouteAdapter(listarPedidos.handle.bind(listarPedidos)));
orderRoutes.get('/:id', expressRouteAdapter(obterPedido.handle.bind(obterPedido)));
orderRoutes.put('/:id', authMiddleware, expressRouteAdapter(atualizarPedido.handle.bind(atualizarPedido)));

export default orderRoutes;
