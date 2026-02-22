import { Router } from 'express';
import { expressRouteAdapter } from '@/adapters/express-route-adapter';
import { criarCategoria, listarCategorias, editarCategoria, deletarCategoria } from '@/controllers/category';
import { authMiddleware } from '@/middlewares';

const categoryRoutes = Router();

categoryRoutes.post('/', authMiddleware, expressRouteAdapter(criarCategoria.handle.bind(criarCategoria)));
categoryRoutes.get('/', expressRouteAdapter(listarCategorias.handle.bind(listarCategorias)));
categoryRoutes.put('/:id', authMiddleware, expressRouteAdapter(editarCategoria.handle.bind(editarCategoria)));
categoryRoutes.delete('/:id', authMiddleware, expressRouteAdapter(deletarCategoria.handle.bind(deletarCategoria)));

export default categoryRoutes;
