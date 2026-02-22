import { Router } from 'express';
import { expressRouteAdapter } from '@/adapters/express-route-adapter';
import { criarUsuario, listarUsuario, editarUsuario, deletarUsuario } from '@/controllers/user';
import { authMiddleware } from '@/middlewares';

const userRoutes = Router();

/**
 * @swagger
 * /users:
 *   post:
 *     tags:
 *       - Users
 *     summary: Criar novo usuário
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 */
userRoutes.post('/', expressRouteAdapter(criarUsuario.handle.bind(criarUsuario)));

/**
 * @swagger
 * /users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Listar todos os usuários
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários
 */
userRoutes.get('/', authMiddleware, expressRouteAdapter(listarUsuario.handle.bind(listarUsuario)));

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     tags:
 *       - Users
 *     summary: Atualizar usuário
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 */
userRoutes.put('/:id', authMiddleware, expressRouteAdapter(editarUsuario.handle.bind(editarUsuario)));

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     tags:
 *       - Users
 *     summary: Deletar usuário
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Usuário deletado com sucesso
 */
userRoutes.delete('/:id', authMiddleware, expressRouteAdapter(deletarUsuario.handle.bind(deletarUsuario)));

export default userRoutes;
