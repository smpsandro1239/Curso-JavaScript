# Lição 5.3: O Filtro: `.filter()` e O Detetive: `.find()`

!Filtro

Já sabemos como transformar um array, mas muitas vezes o que queremos é encontrar um subconjunto de elementos que cumprem uma certa condição.

**Analogia:** Pensa em quando vais a um site de e-commerce como a StockX. Tens uma parede com centenas de *sneakers*. Tu não queres ver todos, queres aplicar filtros: "mostrar apenas da marca Nike", "mostrar apenas os que custam menos de 150€". É exatamente isso que o `.filter()` faz.

## O Filtro: `.filter()`

O método `.filter()` cria um **novo array** com todos os elementos que passam no teste implementado pela função fornecida.

A *callback function* que passas para o `.filter()` tem de retornar um valor booleano (`true` ou `false`).
-   Se retornar `true`, o elemento é incluído no novo array.
-   Se retornar `false`, o elemento é ignorado.

### Exemplo: Encontrar todos os Sneakers da Nike

Vamos usar a nossa coleção de *sneakers*.

```javascript
const colecaoSneakers = [
  { id: 1, marca: "Nike", modelo: "Air Force 1", preco: 119.99 },
  { id: 2, marca: "Adidas", modelo: "Forum Low", preco: 110.00 },
  { id: 3, marca: "Nike", modelo: "Dunk High", preco: 130.00 },
  { id: 4, marca: "New Balance", modelo: "550", preco: 150.00 }
];

// A forma antiga com 'for' e 'if'
const nikesFor = [];
for (let i = 0; i < colecaoSneakers.length; i++) {
  if (colecaoSneakers[i].marca === "Nike") {
    nikesFor.push(colecaoSneakers[i]);
  }
}

// A forma moderna com '.filter()'
const nikesFilter = colecaoSneakers.filter(function(sneaker) {
  // Retorna true se a marca for "Nike", false caso contrário
  return sneaker.marca === "Nike";
});

console.log(nikesFilter);
// Output: um NOVO array com os dois objetos da Nike
```

Tal como o `.map()`, o `.filter()` é imutável e não altera o array original.

## O Detetive: `.find()`

O `.filter()` é ótimo para encontrar *todos* os elementos que correspondem a uma condição. Mas e se quisermos encontrar apenas **o primeiro**?

O método `.find()` retorna o **valor do primeiro elemento** no array que satisfaz a função de teste fornecida. Se nenhum valor satisfizer a função de teste, `undefined` é retornado.

**Analogia:** O `.find()` é um detetive que para de procurar assim que encontra a primeira prova que precisa. Ele não continua a procurar o resto.

### Exemplo: Encontrar um Sneaker pelo seu ID

Os IDs são geralmente únicos. Queremos encontrar o *sneaker* com `id: 3`.

```javascript
const sneakerProcurado = colecaoSneakers.find(function(sneaker) {
  return sneaker.id === 3;
});

console.log(sneakerProcurado);
// Output: O OBJETO { id: 3, marca: "Nike", modelo: "Dunk High", preco: 130.00 }
```

### `.filter()` vs. `.find()`

A diferença é crucial:
-   `.filter()` retorna sempre um **ARRAY**. Se não encontrar nada, retorna um array vazio (`[]`).
-   `.find()` retorna sempre um **ÚNICO ELEMENTO**. Se não encontrar nada, retorna `undefined`.

```javascript
const adidas = colecaoSneakers.filter(s => s.marca === 'Adidas'); // Retorna [{...}] (um array)
const umAdidas = colecaoSneakers.find(s => s.marca === 'Adidas');   // Retorna {...} (um objeto)

const puma = colecaoSneakers.filter(s => s.marca === 'Puma'); // Retorna [] (array vazio)
const umPuma = colecaoSneakers.find(s => s.marca === 'Puma');   // Retorna undefined
```

## Com Arrow Functions

Estes métodos tornam-se ainda mais poderosos e legíveis com *arrow functions*.

```javascript
// Encontrar todos os sneakers abaixo de 120€
const sneakersBaratos = colecaoSneakers.filter(s => s.preco < 120);

// Encontrar o primeiro sneaker da New Balance
const newBalance = colecaoSneakers.find(s => s.marca === "New Balance");
```

Na próxima e última lição deste módulo, vamos aprender alguns truques de sintaxe do ES6, como *destructuring* e o *spread operator*, para manipular estes dados de forma ainda mais elegante.