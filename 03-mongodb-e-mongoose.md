# Lição 11.3: MongoDB & Mongoose: A Nossa Base de Dados

!Adega/Porão

O nosso servidor Express é a "cozinha", mas onde vamos guardar os "ingredientes" (os dados)? Precisamos de uma base de dados. Para este curso, vamos usar o **MongoDB**.

**Analogia:** O MongoDB é a tua **adega/porão**. É um sítio para guardar as tuas "garrafas" (os teus dados) de forma organizada. É uma base de dados **NoSQL**, o que significa que, em vez de tabelas rígidas como no SQL, ela guarda os dados em **documentos** flexíveis (em formato BSON, muito parecido com JSON). É como se cada garrafa na tua adega tivesse uma etiqueta com toda a sua informação, em vez de estar numa grelha fixa.

## Mongoose: O Gestor da Adega

Podíamos falar diretamente com o MongoDB, mas a "língua" dele pode ser um pouco complexa. Para facilitar, usamos uma biblioteca chamada **Mongoose**.

**Analogia:** O Mongoose é o teu **gestor da adega** ou *sommelier*.
-   Ele sabe exatamente onde cada tipo de vinho está.
-   Ele permite-te definir a "forma" de uma etiqueta de vinho (**Schema**), garantindo que todas as garrafas de um certo tipo têm a informação correta (nome, ano, região).
-   Ele dá-te métodos simples para interagir com a adega: "dá-me todos os vinhos do Douro", "adiciona esta nova garrafa".

O Mongoose é um **ODM (Object Data Modeling)**. Ele mapeia os documentos da tua base de dados para objetos JavaScript, tornando a interação muito mais intuitiva.

## Passo 1: Criar a nossa Base de Dados na Cloud com MongoDB Atlas

Não vamos instalar o MongoDB no nosso computador. Vamos usar o **MongoDB Atlas**, o serviço de cloud oficial que nos oferece uma base de dados gratuita para desenvolvimento.

1.  **Regista-te:** Vai a [mongodb.com/atlas/register](https://www.mongodb.com/atlas/register) e cria uma conta.
2.  **Cria um Projeto:** Segue os passos para criar um novo projeto (podes dar-lhe o nome que quiseres, como "CursoJS").
3.  **Cria um Cluster:** Clica em "Build a Database". Escolhe o plano **gratuito (M0)**. Podes deixar as opções do provedor de cloud (AWS, Google Cloud, etc.) e da região como estão. Dá um nome ao teu cluster (ex: `ClusterCurso`) e clica em "Create".
4.  **Cria um Utilizador:** Enquanto o cluster está a ser criado, vai a "Database Access" no menu à esquerda.
    -   Clica em "Add New Database User".
    -   Define um nome de utilizador (ex: `cursouser`) e uma palavra-passe **segura** (anota-a bem!). Clica em "Add User".
5.  **Permite o Acesso:** Agora vai a "Network Access".
    -   Clica em "Add IP Address".
    -   Clica em **"Allow Access from Anywhere"**. Isto vai adicionar o endereço `0.0.0.0/0`, o que significa que podes aceder à base de dados de qualquer rede. **Isto é aceitável para desenvolvimento, mas não para produção!** Confirma a alteração.
6.  **Obtém a Connection String:** Vai a "Database" no menu à esquerda e, quando o teu cluster estiver pronto, clica em **"Connect"**.
    -   Seleciona a opção **"Drivers"**.
    -   Verifica se "Node.js" está selecionado.
    -   Copia a **Connection String** que aparece. Vai ser algo como: `mongodb+srv://<username>:<password>@...`

## Passo 2: Ligar o nosso Servidor

Nunca devemos colocar "segredos" como palavras-passe ou connection strings diretamente no nosso código. Para isso, usamos **variáveis de ambiente**.

1.  **Instalar Pacotes:** No terminal, dentro da pasta `my-festival-backend`, vamos instalar o `mongoose` e o `dotenv` (um pacote que carrega variáveis de ambiente de um ficheiro `.env`).
    ```sh
    npm install mongoose dotenv
    ```

2.  **Criar o Ficheiro `.env`:** Na raiz do teu projeto backend, cria um novo ficheiro chamado `.env`.
3.  Dentro do `.env`, cola a tua connection string, substituindo `<password>` pela palavra-passe que criaste e definindo o nome da tua base de dados (ex: `my-festival-db`).

    **`.env`**
    ```
    MONGO_URI=mongodb+srv://cursouser:A_TUA_PASSWORD_SEGURA@clustercurso.xxxxx.mongodb.net/my-festival-db?retryWrites=true&w=majority
    ```

4.  **Adicionar ao `.gitignore`:** É **CRUCIAL** que este ficheiro nunca vá para o GitHub. Cria um ficheiro `.gitignore` na raiz do backend e adiciona `.env` e `node_modules/`.

5.  **Atualizar o `server.js`:** Vamos adicionar a lógica de conexão.

    **`server.js`**
    ```javascript
    import express from 'express';
    import mongoose from 'mongoose';
    import dotenv from 'dotenv';

    // Carrega as variáveis de ambiente do ficheiro .env
    dotenv.config();

    const app = express();
    const PORT = process.env.PORT || 4000; // Usa a porta do .env ou 4000

    // Conectar à Base de Dados
    mongoose.connect(process.env.MONGO_URI)
      .then(() => {
        console.log('Conectado com sucesso ao MongoDB!');
        // Só depois da conexão bem-sucedida é que o servidor começa a ouvir
        app.listen(PORT, () => {
          console.log(`Servidor a correr em http://localhost:${PORT}`);
        });
      })
      .catch((error) => {
        console.error('Erro ao conectar ao MongoDB:', error.message);
      });

    // Rotas
    app.get('/', (req, res) => {
      res.send('Olá, Mundo do Backend! A nossa base de dados está ligada!');
    });
    ```

Agora, quando correres `node server.js`, o teu servidor só vai arrancar depois de estabelecer a ligação com a tua base de dados na cloud!

Na próxima lição, vamos usar o Mongoose para definir a "forma" dos nossos dados (um *Schema*) e começar a fazer operações CRUD.