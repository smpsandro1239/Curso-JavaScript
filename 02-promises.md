# Lição 7.2: Promises – A Encomenda da Glovo

!Glovo Promise

Vimos que o `setTimeout` nos permite agendar uma tarefa, mas como é que sabemos quando ela termina? E se a tarefa falhar? Para gerir este fluxo, o JavaScript moderno usa um objeto especial chamado **Promise** (Promessa).

**Analogia:** Uma `Promise` é literalmente a promessa que a Glovo te faz quando fazes uma encomenda.
1.  Fazes o pedido. A `Promise` começa no estado **`pending`** (pendente). A app diz "A preparar o teu pedido...".
2.  O estafeta apanha o pedido e entrega-to. A `Promise` é resolvida com sucesso, passando para o estado **`fulfilled`** (cumprida). Recebes a tua comida (os dados).
3.  O restaurante cancela o pedido. A `Promise` é rejeitada, passando para o estado **`rejected`** (rejeitada). Recebes uma notificação de erro.

Uma `Promise` é um objeto que representa o resultado (sucesso ou falha) de uma operação assíncrona. Uma vez que uma `Promise` é `fulfilled` ou `rejected`, o seu estado nunca mais muda.

## Consumir uma Promise: `.then()` e `.catch()`

Para reagir ao resultado de uma `Promise`, usamos dois métodos principais que podemos "acorrentar" a ela.

-   `.then(callback)`: A função `callback` dentro do `.then()` será executada se a `Promise` for **`fulfilled`**. O resultado da promessa (a tua comida) é passado como argumento para esta função.
-   `.catch(callback)`: A função `callback` dentro do `.catch()` será executada se a `Promise` for **`rejected`**. O motivo do erro é passado como argumento.

## A API `fetch`: Promises no Mundo Real

A forma moderna de fazer pedidos a servidores (APIs) é com a API `fetch`. E adivinha? A função `fetch()` retorna uma `Promise`!

Vamos tentar ir buscar dados à API do IPMA.

```javascript
console.log("A pedir os dados da meteorologia...");

const url = "https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/1110600.json"; // ID para Lisboa

fetch(url)
  .then(function(response) {
    // O primeiro .then() é chamado quando o servidor responde.
    // A 'response' não são os dados ainda, é a resposta HTTP.
    // Precisamos de extrair os dados em formato JSON, o que também é uma operação assíncrona!
    // Por isso, response.json() também retorna uma Promise.
    console.log("Servidor respondeu. A processar os dados...");
    return response.json();
  })
  .then(function(data) {
    // Este segundo .then() é chamado quando a Promise de response.json() é cumprida.
    // Agora sim, temos os dados!
    console.log("Dados recebidos com sucesso!");
    console.log(data);
  })
  .catch(function(error) {
    // O .catch() é chamado se houver um erro em QUALQUER ponto da cadeia
    // (ex: falha de rede, servidor em baixo).
    console.error("Ups, algo correu mal:", error);
  });

console.log("O pedido foi feito. O programa continua enquanto espera pela resposta...");
```

### O Encadeamento de `.then()`

Reparaste que usámos dois `.then()` seguidos? A isto chama-se *Promise Chaining*.

1.  `fetch()` retorna uma `Promise`.
2.  O primeiro `.then()` lida com a resposta inicial e retorna uma nova `Promise` (`response.json()`).
3.  O segundo `.then()` lida com o resultado dessa segunda `Promise` (os dados em si).

Este encadeamento é muito poderoso, mas pode tornar-se um pouco verboso. Na próxima lição, vamos aprender uma sintaxe muito mais limpa e moderna para lidar com Promises, que nos permite escrever código assíncrono que parece síncrono: `async/await`.