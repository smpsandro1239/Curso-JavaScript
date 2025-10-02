# Lição 5.2: O Transformador: `.map()`

!Transformação

O método `.forEach()` é útil, mas tem uma limitação: ele não retorna nenhum valor. Ele apenas executa uma ação para cada item. E se quisermos criar um **novo array** baseado no original? É aqui que entra o `.map()`.

O `.map()` é o "transformador" dos arrays. Ele cria um novo array populado com os resultados da chamada de uma função fornecida em cada elemento do array original.

**Analogia:** Pensa em aplicar um filtro do Instagram a várias fotos. Tu começas com um álbum de fotos originais (o teu array). O `.map()` é a ação de aplicar o filtro a cada foto. O resultado é um **novo álbum** com as fotos editadas. As tuas fotos originais continuam intactas.

## `.map()` vs `.forEach()`

A diferença fundamental é:
-   `.forEach()`: Executa uma função para cada elemento. Não retorna nada (`undefined`).
-   `.map()`: Executa uma função para cada elemento e **retorna um novo array** com os resultados.

## A Sintaxe

A sintaxe é muito parecida com a do `.forEach()`. A grande diferença é que o valor que a tua *callback function* **retorna** (`return`) é o que será colocado no novo array.

### Exemplo 1: Dobrar Números

Temos um array de números e queremos um novo array com cada número dobrado.

```javascript
const numeros = [1, 2, 3, 4, 5];

// A forma antiga com 'for'
const numerosDobradosFor = [];
for (let i = 0; i < numeros.length; i++) {
  numerosDobradosFor.push(numeros[i] * 2);
}
console.log(numerosDobradosFor); // [2, 4, 6, 8, 10]

// A forma moderna com '.map()'
const numerosDobradosMap = numeros.map(function(numero) {
  return numero * 2;
});

console.log(numerosDobradosMap); // [2, 4, 6, 8, 10]
```

O código com `.map()` é mais conciso e declarativo. Dizemos "mapeia cada número para o seu dobro" em vez de gerir um loop e um `push` manual.

## Imutabilidade: Uma Vantagem Enorme

Repara que o array `numeros` original não foi alterado!

```javascript
console.log(numeros); // [1, 2, 3, 4, 5]
```

O `.map()` não modifica o array original; ele cria um novo. A isto chama-se **imutabilidade**, e é um princípio fundamental da programação moderna e funcional, pois torna o código mais previsível e menos propenso a bugs.

## Exemplo 2: Extrair Dados de Objetos

O `.map()` é extremamente útil para transformar arrays de objetos. Imagina que temos a nossa coleção de *sneakers* e queremos apenas uma lista com os nomes dos modelos.

```javascript
const colecaoSneakers = [
  { id: 1, marca: "Nike", modelo: "Air Force 1" },
  { id: 2, marca: "Adidas", modelo: "Forum Low" },
  { id: 3, marca: "Nike", modelo: "Dunk High" }
];

const nomesDosModelos = colecaoSneakers.map(function(sneaker) {
  return sneaker.modelo;
});

console.log(nomesDosModelos); // ["Air Force 1", "Forum Low", "Dunk High"]
```

### Com Arrow Functions

Novamente, com *arrow functions*, o código fica ainda mais limpo. Como a função só tem uma linha que é um `return`, podemos omitir as chavetas `{}` e a palavra `return`.

```javascript
const nomesDosModelosArrow = colecaoSneakers.map(sneaker => sneaker.modelo);

console.log(nomesDosModelosArrow); // ["Air Force 1", "Forum Low", "Dunk High"]
```

Agora que já sabemos como transformar arrays, na próxima lição vamos aprender a **filtrá-los** para encontrar apenas os elementos que nos interessam, usando `.filter()` e `.find()`.