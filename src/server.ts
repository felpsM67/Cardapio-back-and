import express, { Express, Request, Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import dotenv from 'dotenv';
import sequelize from '@config/database';
import swaggerSpec from '@config/swagger';
// import { corsMiddleware, jsonParser, urlencodedParser, loggerMiddleware } from '@middlewares';
import { corsMiddleware, jsonParser, urlencodedParser, loggerMiddleware } from './middlewares';
import userRoutes from '@routes/userRoutes';
import storeRoutes from '@routes/storeRoutes';
import categoryRoutes from '@routes/categoryRoutes';
import productRoutes from '@routes/productRoutes';
import orderRoutes from '@routes/orderRoutes';

dotenv.config();

const app: Express = express();

// Middlewares globais
app.use(loggerMiddleware);
app.use(corsMiddleware);
app.use(jsonParser);
app.use(urlencodedParser);

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    statusCode: 200,
    body: { message: 'API está funcionando' },
  });
});

// Rotas
app.use('/users', userRoutes);
app.use('/stores', storeRoutes);
app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

// Rota 404
app.use((req: Request, res: Response) => {
  res.status(404).json({
    statusCode: 404,
    body: { message: 'Rota não encontrada' },
  });
});

// Sincronizar banco de dados e iniciar servidor
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Banco de dados conectado com sucesso');

    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✓ Modelos sincronizados com sucesso');

    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () => {
      console.log(`✓ Servidor rodando em http://localhost:${PORT}`);
      console.log(`✓ Documentação Swagger em http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('✗ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

startServer();

export default app;
