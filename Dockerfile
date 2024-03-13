# Use a imagem oficial do Node.js como base
FROM node:18.16.0-alpine

# Defina o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copie os arquivos do seu projeto para o diretório de trabalho
COPY . .

# Instale as dependências do projeto
RUN npm install


# Exponha a porta em que o servidor da aplicação será executado
EXPOSE 3001

# Comando para iniciar a aplicação quando o contêiner for executado
CMD ["npm", "start"]