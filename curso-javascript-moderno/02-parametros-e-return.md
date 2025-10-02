# Lição 4.2: Parâmetros & Return: Dar e Receber Informação

![Dar e Receber](https://media.giphy.com/media/3o7TKvgamnbTq5gVqg/giphy.gif)

A nossa função `mostrarMensagemDeBoasVindas` é útil, mas é estática. Ela faz sempre a mesma coisa. As funções tornam-se verdadeiramente poderosas quando as podemos tornar dinâmicas.

**Analogia:** Lembras-te do empregado de mesa? Uma função sem parâmetros é como um empregado que traz sempre o "prato do dia". Uma função com **parâmetros** é um empregado a quem podes dizer exatamente o que queres. O **`return`** é o prato que ele te traz de volta.

## Parâmetros: Dar Informação à Função

**Parâmetros** são variáveis especiais que declaramos na definição da função. Eles servem como "espaços em branco" que serão preenchidos quando a função for chamada.

Vamos melhorar a nossa função de saudação para que ela possa saudar qualquer pessoa.

```javascript
// 'nome' é um parâmetro. É uma variável que só existe dentro desta função.
function saudar(nome) {
  console.log(`Olá, ${nome}! Bem-vindo(a) ao curso.`);
}

// Agora, quando chamamos a função, passamos um 'argumento'.
saudar("Mariana"); // O valor "Mariana" é passado para o parâmetro 'nome'.
saudar("Tiago");   // O valor "Tiago" é passado para o parâmetro 'nome'.
```

**Parâmetro vs. Argumento:**
-   **Parâmetro** é a variável na declaração da função (`nome`).
-   **Argumento** é o valor que passas quando chamas a função (`"Mariana"`).

Podemos ter múltiplos parâmetros, separados por vírgulas.

```javascript
function apresentar(nome, idade) {
  console.log(`O meu nome é ${nome} e tenho ${idade} anos.`);
}

apresentar("Sandro", 20);
```

## `return`: Receber um Resultado da Função

Até agora, as nossas funções apenas executam ações (`console.log`). Mas e se quisermos que uma função nos **dê um valor de volta**? Para isso, usamos a palavra-chave `return`.

Quando o JavaScript encontra um `return`, ele para imediatamente a execução da função e devolve o valor que vem a seguir.

Vamos criar uma função que soma dois números.

```javascript
function somar(numero1, numero2) {
  const resultado = numero1 + numero2;
  return resultado;
  
  // Qualquer código aqui em baixo NUNCA será executado,
  // porque o 'return' termina a função.
  console.log("Isto não aparece.");
}

// Chamamos a função e guardamos o valor devolvido numa variável.
const total = somar(10, 5);

console.log(`O resultado da soma é: ${total}`); // O resultado da soma é: 15
```

## Juntar Tudo: Uma Função Útil

Vamos criar uma função que calcula o preço total de uma compra de bilhetes para um festival.

```javascript
function calcularCustoTotal(precoBilhete, quantidade) {
  const custo = precoBilhete * quantidade;
  return custo;
}

const precoNOSAlive = 74;
const numeroDeAmigos = 4;

const valorAPagar = calcularCustoTotal(precoNOSAlive, numeroDeAmigos);

console.log(`Vamos ${numeroDeAmigos} amigos ao NOS Alive. O total a pagar é ${valorAPagar}€.`);
```

Com `parâmetros` e `return`, as nossas funções passaram de simples "scripts" a verdadeiras ferramentas reutilizáveis e modulares. Na próxima lição, vamos entender onde é que as variáveis que criamos dentro e fora das funções "vivem", um conceito chamado *scope*.