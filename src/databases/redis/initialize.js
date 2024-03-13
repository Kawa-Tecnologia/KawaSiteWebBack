const redis = require('./index'); // Importa a conexão com o Redis

// Função para inicializar o Redis com alguns dados de exemplo
async function initializeRedis() {
  try {
    // Adiciona alguns dados de exemplo ao Redis
    await redis.set('exampleKey', 'exampleValue');
    console.log('Dados de exemplo adicionados ao Redis.');

    // Define um tempo de expiração para a chave
    await redis.expire('exampleKey', 3600); // Expira em 1 hora (3600 segundos)
    console.log('Tempo de expiração definido para a chave.');

    // Recupera os dados da chave
    const value = await redis.get('exampleKey');
    console.log('Valor da chave "exampleKey":', value);
  } catch (error) {
    console.error('Erro ao inicializar o Redis:', error);
  } 
}

initializeRedis()