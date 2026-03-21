FROM node:18-alpine

# Definir diretório de trabalho
WORKDIR /usr/src/app

# Copiar os arquivos de dependência
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar o restante dos arquivos do projeto
COPY . .

# Expor a porta que a aplicação utiliza
EXPOSE 3000

# Comando para iniciar a aplicação em produção
CMD ["npm", "start"]
