# Lição 4.1: Declarar Funções – As Nossas Receitas Reutilizáveis

![Receita](https://media.giphy.com/media/3o7TKSjRrfIPjeiVyE/giphy.gif)

Imagina que estás a fazer um bolo e tens uma receita. Se quiseres fazer o bolo outra vez, usas a mesma receita. Em programação, uma **função** é exatamente isso: um bloco de código nomeado que podes guardar e reutilizar as vezes que quiseres.

Isto segue um dos princípios mais importantes da programação: **DRY - Don't Repeat Yourself** (Não te Repitas). Em vez de copiares e colares o mesmo código em vários sítios, metes esse código numa função e chamas a função.

## Declarar uma Função

A forma mais clássica de criar (ou "declarar") uma função usa a palavra-chave `function`, seguida de um nome, parênteses `()` e um bloco de código entre chavetas `{}`.

```javascript
// Declarar a função
function mostrarMensagemDeBoasVindas() {
  console.log("-------------------------");
  console.log("BEM-VINDO AO NOSSO CURSO!");
  console.log("-------------------------");
}
```

Repara que, ao correres este código, nada acontece! Declarar uma função é como escrever a receita e guardá-la no livro. O bolo ainda não foi feito.

## Chamar (ou Invocar) uma Função

Para executar o código dentro de uma função, temos de a "chamar" (ou "invocar"). Fazemos isso escrevendo o nome da função seguido de parênteses.

```javascript
// Chamar a função
mostrarMensagemDeBoasVindas();

// Output na consola:
// -------------------------
// BEM-VINDO AO NOSSO CURSO!
// -------------------------
```

A grande vantagem é que podemos chamá-la as vezes que quisermos!

```javascript
mostrarMensagemDeBoasVindas();
console.log("A aprender sobre funções...");
mostrarMensagemDeBoasVindas();
```

Se amanhã decidirmos mudar a mensagem de boas-vindas, só precisamos de a alterar num único sítio: dentro da função. Todas as chamadas a essa função passarão a usar a nova versão.

## Funções são os Blocos de Construção

Quase tudo o que fazes em JavaScript envolve funções.

-   Quando fazes `console.log("olá")`, estás a chamar a função `log` que pertence ao objeto `console`.
-   Quando fazes `cartazFestival.push("Novo Artista")`, estás a chamar a função (neste caso, chamada de "método") `push` do teu `Array`.

As funções são os blocos de construção fundamentais que nos permitem criar programas complexos a partir de pequenas partes reutilizáveis e fáceis de gerir.

Na próxima lição, vamos dar superpoderes às nossas funções, aprendendo a passar-lhes informação (parâmetros) e a receber resultados de volta (`return`).