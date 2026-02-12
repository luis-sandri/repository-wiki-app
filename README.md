# Repo Wiki App

Uma aplicação React que permite buscar e visualizar repositórios do GitHub.

## 🚀 Funcionalidades

- 🔍 Buscar repositórios do GitHub por nome
- 📋 Visualizar informações detalhadas do repositório
- 🗑️ Remover repositórios da lista
- 🎨 Interface moderna com Styled Components

## 📋 Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construir interfaces
- **Axios** - Cliente HTTP para fazer requisições à API do GitHub
- **Styled Components** - Biblioteca para estilização com CSS-in-JS

## 🔧 Instalação

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Passos

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/repo-wiki-app.git
cd repo-wiki-app
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Execute o projeto:
```bash
npm start
# ou
yarn start
```

A aplicação abrirá em [http://localhost:3000](http://localhost:3000)

## 📦 Estrutura do Projeto

```
src/
├── assets/          # Imagens e ícones
├── components/      # Componentes reutilizáveis
│   ├── Button/
│   ├── Input/
│   └── ItemRepo/
├── pages/           # Páginas da aplicação
│   └── App.js
├── services/        # Serviços (API)
│   └── api.js
└── styles.js        # Estilos globais
```

## 🎯 Como Usar

1. Digite o nome de um repositório do GitHub no campo de busca
2. Clique no botão "Buscar"
3. Visualize os repositórios encontrados
4. Clique em "Remove" para remover um repositório da lista
5. Clique em "Ver repositório" para acessar o link no GitHub

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido durante o curso da DIO - Digital Innovation One

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
