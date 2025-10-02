# Lição 5.1: Iteração Moderna: `.forEach()`

!Looping

No Módulo 3, aprendeste a usar o `loop for` para percorrer um array. Funciona, e é fundamental sabê-lo. No entanto, o JavaScript moderno oferece-nos métodos mais limpos e expressivos para trabalhar com arrays.

O `loop for` é **imperativo**: dizes ao computador, passo a passo, *como* fazer a tarefa (cria um índice `i`, verifica se `i` é menor que o tamanho, incrementa `i`, etc.). Os métodos de array modernos são mais **declarativos**: tu apenas declaras *o que* queres fazer com cada elemento.

O primeiro destes métodos é o `.forEach()`.

## O que é o `.forEach()`?

O `.forEach()` é um método que existe em todos os arrays. Ele executa uma função que tu forneces, uma vez para cada elemento do array.

**Analogia:** O `loop for` é como entregares panfletos um a um, verificando sempre se ainda tens panfletos na mão. O `.forEach()` é como dares a pilha de panfletos a um ajudante e dizeres: "Entrega um destes a cada pessoa na fila". Tu não te preocupas com os detalhes, apenas com a ação ("entregar").

### A Sintaxe

Vamos revisitar o nosso exemplo do cartaz do festival.

```javascript
const cartazFestival = ["The National", "Jungle", "The Smile", "Phoenix"];

// A forma antiga com 'for'
console.log("--- Com loop for ---");
for (let i = 0; i < cartazFestival.length; i++) {
  const artista = cartazFestival[i];
  console.log(`- ${artista}`);
}

// A forma moderna e limpa com '.forEach()'
console.log("\n--- Com .forEach() ---");
cartazFestival.forEach(function(artista) {
  // Esta função é executada para cada item do array.
  // A variável 'artista' recebe o valor do item em cada iteração.
  console.log(`- ${artista}`);
});
```

O código fica mais curto e mais fácil de ler. Não precisamos de gerir um contador `i`. A função que passamos para o `.forEach()` é chamada de **"callback function"**.

## Parâmetros do Callback

A nossa "callback function" pode receber mais do que apenas o elemento. Ela pode receber três argumentos:

1.  `elemento`: O item atual do array a ser processado (obrigatório).
2.  `index`: O índice (a posição) do item atual (opcional).
3.  `array`: O array original sobre o qual o `.forEach()` foi chamado (opcional).

```javascript
const sneakers = ["Air Force 1", "Dunk Low", "Jordan 1"];

sneakers.forEach(function(modelo, index) {
  console.log(`Posição ${index + 1}: ${modelo}`);
});

// Output:
// Posição 1: Air Force 1
// Posição 2: Dunk Low
// Posição 3: Jordan 1
```

## Uma Nota sobre Arrow Functions

Vais ver frequentemente o `.forEach()` escrito com uma sintaxe ainda mais curta, usando **Arrow Functions** (`=>`), que vamos explorar em detalhe mais tarde. Apenas para te familiarizares, o exemplo acima ficaria assim:

```javascript
sneakers.forEach((modelo, index) => {
  console.log(`Posição ${index + 1}: ${modelo}`);
});
```

O `.forEach()` é excelente para executar uma ação para cada item. No entanto, ele não retorna nada. Na próxima lição, vamos ver o `.map()`, um método que nos permite **transformar** um array num novo array.