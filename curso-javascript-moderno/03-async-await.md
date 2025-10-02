# Lição 7.3: `async/await` – O Tracking da Encomenda

!Tracking

O encadeamento de `.then()` funciona, mas pode levar a um código um pouco difícil de ler, especialmente com muitas operações assíncronas seguidas (o chamado "Callback Hell"). Para resolver isto, o ES2017 introduziu uma nova sintaxe: `async/await`.

**Analogia:** O `async/await` é como o ecrã de *tracking* da tua encomenda da Glovo. Em vez de pensares em "quando a promessa for cumprida, *então* faz isto", tu simplesmente olhas para uma lista de passos que parecem síncronos: "1. Pedido aceite. 2. Em preparação. 3. Estafeta a caminho. 4. Entregue". O `async/await` permite-nos escrever código assíncrono que se lê como uma simples lista de instruções.

## As Duas Palavras-Chave

`async/await` vem em duas partes:

1.  **`async`**: Colocamos esta palavra-chave antes de uma declaração de função para a transformar numa *função assíncrona*. Uma função `async` retorna sempre, implicitamente, uma `Promise`.

2.  **`await`**: Esta palavra-chave só pode ser usada **dentro** de uma função `async`. Ela "pausa" a execução da função até que a `Promise` à sua frente seja resolvida, e depois "desempacota" o valor resolvido.

## Refatorar o nosso `fetch` com `async/await`

Vamos pegar no nosso código da lição anterior e ver como fica drasticamente mais limpo.

**A versão com `.then()`:**
```javascript
function buscarDadosComThen() {
  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log("Dados recebidos:", data);
    })
    .catch(error => {
      console.error("Erro:", error);
    });
}
```

**A versão moderna com `async/await`:**
```javascript
// 1. Declaramos a função como 'async'
async function buscarDadosComAsync() {
  // 2. Usamos um bloco try...catch para lidar com erros
  try {
    console.log("A pedir os dados...");

    // 3. 'await' pausa a função até o fetch terminar e devolve a resposta
    const response = await fetch(url);

    console.log("Servidor respondeu. A processar os dados...");

    // 4. 'await' pausa novamente até o .json() terminar e devolve os dados
    const data = await response.json();

    console.log("Dados recebidos com sucesso!");
    console.log(data);

  } catch (error) {
    // Se qualquer uma das Promises no 'try' for rejeitada, o código salta para aqui
    console.error("Ups, algo correu mal:", error);
  }
}

// Para executar, basta chamar a função
buscarDadosComAsync();
```

O código dentro da função `async` lê-se de cima a baixo, como se fosse síncrono. Acabaram-se os callbacks aninhados!

## Gestão de Erros com `try...catch`

Com `async/await`, não usamos o método `.catch()` da `Promise`. Em vez disso, usamos a estrutura `try...catch`, que é o standard para gestão de erros em código síncrono em muitas linguagens.

-   **`try`**: Colocas o teu código "feliz" (o que esperas que funcione) dentro do bloco `try`.
-   **`catch`**: Se qualquer `Promise` dentro do `try` for rejeitada (ou se ocorrer outro erro), a execução do `try` para imediatamente e o código dentro do bloco `catch` é executado.

Esta abordagem unifica a forma como lidamos com erros síncronos e assíncronos, tornando o código mais consistente.

Na lição final deste módulo, vamos juntar tudo isto. Vamos falar um pouco mais sobre o formato **JSON** e aplicar o nosso conhecimento de `async/await` para construir o nosso widget de meteorologia.