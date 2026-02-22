import { criarUsuario } from '@/controllers/user';
import { User } from '@/models';

jest.mock('@/models', () => ({
  User: {
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

describe('CriarUsuarioController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve criar um usuário com sucesso', async () => {
    const mockUser = {
      id: 1,
      name: 'João Silva',
      email: 'joao@example.com',
      phone: '11999999999',
    };

    (User.findOne as jest.Mock).mockResolvedValue(null);
    (User.create as jest.Mock).mockResolvedValue(mockUser);

    const result = await criarUsuario.handle({
      body: {
        name: 'João Silva',
        email: 'joao@example.com',
        password: '123456',
        phone: '11999999999',
      },
    });

    expect(result.statusCode).toBe(201);
    expect(result.body.message).toBe('Usuário criado com sucesso');
    expect(result.body.usuario).toEqual(mockUser);
  });

  it('deve retornar erro se email já existe', async () => {
    (User.findOne as jest.Mock).mockResolvedValue({ id: 1, email: 'joao@example.com' });

    const result = await criarUsuario.handle({
      body: {
        name: 'João Silva',
        email: 'joao@example.com',
        password: '123456',
      },
    });

    expect(result.statusCode).toBe(409);
    expect(result.body.message).toBe('Email já cadastrado');
  });

  it('deve retornar erro se dados obrigatórios faltam', async () => {
    const result = await criarUsuario.handle({
      body: {
        name: 'João Silva',
      },
    });

    expect(result.statusCode).toBe(400);
    expect(result.body.message).toContain('obrigatórios');
  });
});
