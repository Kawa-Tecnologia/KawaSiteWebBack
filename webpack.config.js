const path = require('path');

module.exports = {
  entry: './src/server.js', // Arquivo de entrada principal do seu projeto
  output: {
    path: path.resolve(__dirname, 'build'), // Diretório de saída para o código compilado
    filename: 'bundle.js' // Nome do arquivo de saída
  },
  target: 'node', // Configuração para compilar para Node.js
  // Aqui você pode adicionar outras configurações do webpack, como loaders, plugins, etc.
};