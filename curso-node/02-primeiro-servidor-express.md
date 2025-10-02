# Lição 11.2: O Teu Primeiro Servidor com Express

!Segurança na Porta

Bem-vindo à "cozinha"! O Node.js por si só já nos permite criar um servidor, mas o código seria muito verboso e complexo. Para nos facilitar a vida, usamos um *framework*. O mais popular de todos para Node.js é o **Express.js**.

**Analogia:** O Express é o segurança simpático e eficiente na porta da tua festa. Ele não é a casa (`Node.js`), mas é ele que organiza a entrada, sabe para onde encaminhar as pessoas (as **rotas**) e como responder-lhes. Ele simplifica drasticamente a gestão de pedidos (requests) e respostas (responses).

## Passo 1: Criar o Projeto Backend

O nosso backend será um projeto Node.js separado do nosso frontend React.

1.  Abre o terminal e navega para a tua pasta principal de projetos (a mesma onde está a pasta `my-festival`).
2.  Cria uma nova pasta para o backend e entra nela:
    ```sh
    mkdir my-festival-backend
    cd my-festival-backend
    ```
3.  Inicializa um novo projeto Node.js. A flag `-y` aceita todas as opções por defeito.
    ```sh
    npm init -y
    ```

## Passo 2: Instalar o Express

O Express é um pacote NPM, por isso instalâmo-lo como uma dependência.

```sh
npm install express
```

## Passo 3: Configurar para Módulos ES6

Tal como nos nossos projetos frontend, queremos usar a sintaxe moderna `import`/`export`. Para dizer ao Node.js para fazer isto, abrimos o `package.json` que foi criado e adicionamos a seguinte linha no topo:

```json
"type": "module",
```

## Passo 4: Criar e Correr o Servidor

1.  Na pasta `my-festival-backend`, cria um novo ficheiro chamado `server.js`.
2.  Cola o seguinte código:

**`server.js`**
```javascript
// 1. Importar o express
import express from 'express';

// 2. Criar a nossa aplicação express
const app = express();

// 3. Definir uma porta para o servidor
const PORT = 4000;

// 4. Definir a nossa primeira rota (endpoint)
// Quando alguém faz um pedido GET para o URL raiz ('/')...
app.get('/', (req, res) => {
  // ...nós respondemos com uma simples mensagem de texto.
  res.send('Olá, Mundo do Backend! O nosso servidor está a funcionar!');
});

// 5. Pôr o servidor a "ouvir" por pedidos na porta que definimos
app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
```

3.  Para arrancar o servidor, corre no terminal:
    ```sh
    node server.js
    ```

4.  Abre o teu browser e vai a `http://localhost:4000`. Deverás ver a mensagem "Olá, Mundo do Backend!".

Parabéns! Acabaste de construir e correr o teu primeiro servidor web!

## `req` e `res`: O Pedido e a Resposta

Reparaste nos parâmetros `(req, res)` na nossa função de rota?

-   `req` (Request): É um objeto gigante que contém toda a informação sobre o pedido que o cliente fez (quem pediu, de onde, que dados enviou, etc.).
-   `res` (Response): É o objeto que usamos para construir e enviar uma resposta de volta ao cliente. Usámos `res.send()` para enviar texto, mas também podemos usar `res.json()` para enviar dados JSON, ou `res.status()` para definir o código de status HTTP.

Na próxima lição, vamos ligar o nosso servidor a uma base de dados real com MongoDB e Mongoose, para que possamos começar a guardar e a ir buscar dados.