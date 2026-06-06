# DT_Money
Aplicativo de finanças criado para a disciplina de Sistemas Móveis do Professor Daniel Gualberto Rocha - Unileste

## Logotipo baixada do repositório do professor

Siga os passos abaixo para configurar e rodar o projeto em seu ambiente local.

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/gabrielschiessl/DT_Money/tree/main
```

### 2️⃣ Instalar as dependências

Utilize o gerenciador de pacotes **npm** para instalar todas as dependências do projeto:

```bash
cd dt-money-backend
npm run install:all
```

### 3️⃣ Rodar as migrations

Execute o comando abaixo para criar as tabelas no banco de dados:

```bash
npm run migration:run
```

### 4️⃣ Iniciar o servidor

Agora, basta rodar o servidor com:

```sh
npm run dev
```

O backend estará rodando em `http://localhost:3001`.
Para acessar a documentação `http://localhost:3001/docs`.

### 5️⃣ Iniciar o app

Agora, abra um segundo terminal, sem fechar o que está rodando o backend, e execute o comando para rodar o frontend:

```bash
cd dt-money-app
npx expo run:android
```