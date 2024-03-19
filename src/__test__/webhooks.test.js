const axios = require('axios');
const MockAdapter = require('axios-mock-adapter');
const { webhooksCreateController } = require('../controllers/webhooks');
const router = require('../routes/webhooks');

describe('POST /payments', () => {
  // Criando uma instância do axios mock
  const mockAxios = new MockAdapter(axios);

  // Configurando o router com o axios mock
  router.post = jest.fn();

  // Simulando a requisição
  const req = {
    body: {} // Aqui você pode passar o corpo da requisição, se necessário
  };

  const res = {
    sendStatus: jest.fn(),
    status: jest.fn().mockReturnThis()
  };

  // Teste para verificar se a rota está respondendo corretamente
  test('should respond with status 200', async () => {
    // Configurando a resposta simulada
    const expectedResult = { message: 'Webhook created successfully' };
    router.post.mockResolvedValueOnce(expectedResult);

    // Executando o controller
    await webhooksCreateController(req, res);

    // Verificando se o status 200 foi retornado
    expect(res.sendStatus).toHaveBeenCalledWith(200);
  });

  // Teste para verificar o comportamento em caso de erro
  test('should respond with status 500 if an error occurs', async () => {
    // Configurando o axios mock para retornar um erro
    mockAxios.onPost('/payments').reply(500);

    // Executando o controller
    await webhooksCreateController(req, res);

    // Verificando se o status 500 foi retornado
    expect(res.sendStatus).toHaveBeenCalledWith(500);
  });
});