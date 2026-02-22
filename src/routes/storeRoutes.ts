import { Router } from 'express';
import { expressRouteAdapter } from '@/adapters/express-route-adapter';
import { criarLoja, listarLojas, obterLoja, editarLoja, deletarLoja } from '@/controllers/store';
import { authMiddleware } from '@/middlewares';

const storeRoutes = Router();

storeRoutes.post('/', authMiddleware, expressRouteAdapter(criarLoja.handle.bind(criarLoja)));
storeRoutes.get('/', expressRouteAdapter(listarLojas.handle.bind(listarLojas)));
storeRoutes.get('/:slug', expressRouteAdapter(obterLoja.handle.bind(obterLoja)));
storeRoutes.put('/:id', authMiddleware, expressRouteAdapter(editarLoja.handle.bind(editarLoja)));
storeRoutes.delete('/:id', authMiddleware, expressRouteAdapter(deletarLoja.handle.bind(deletarLoja)));

export default storeRoutes;
