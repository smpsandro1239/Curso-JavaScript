# Lição 5.4: Magia do ES6: Destructuring e Spread Operator

!Magia

Bem-vindo(a) à última lição do Módulo 5! Agora que já dominas os métodos de array, vamos aprender dois truques de sintaxe que vão fazer o teu código parecer magia. São funcionalidades introduzidas no ES6 (ECMAScript 2015) que te permitem escrever código mais curto, limpo e expressivo.

## 1. Destructuring (Desestruturação)

**Destructuring** é uma forma de "desempacotar" valores de arrays ou propriedades de objetos e atribuí-los a variáveis distintas.

**Analogia:** Recebeste uma encomenda da Amazon (um objeto). Em vez de andares com a caixa inteira para todo o lado, tu abres a caixa e tiras só os itens que te interessam (as propriedades).

### Destructuring de Objetos

Imagina que queres aceder a várias propriedades de um objeto `sneaker`.

```javascript
const sneaker = {
  marca: "Nike",
  modelo: "Dunk Low",
  edicao: "Panda",
  preco: 129.99
};

// A forma antiga
const marcaAntiga = sneaker.marca;
const modeloAntigo = sneaker.modelo;

// A forma moderna com destructuring
const { marca, modelo } = sneaker;

console.log(`Marca: ${marca}, Modelo: ${modelo}`); // Marca: Nike, Modelo: Dunk Low
```

Criamos duas constantes, `marca` e `modelo`, cujos valores são retirados das propriedades com o mesmo nome do objeto `sneaker`. É muito mais rápido!

Podes até renomear as variáveis:
```javascript
const { preco: valor, edicao: nomeEdicao } = sneaker;
console.log(`Esta edição (${nomeEdicao}) custa ${valor}€.`);
```

### Destructuring de Arrays

Funciona de forma semelhante para arrays, mas a atribuição é feita pela posição.

```javascript
const topArtistas = ["The National", "Jungle", "The Smile"];

const [primeiro, segundo] = topArtistas;

console.log(`O meu artista favorito é ${primeiro} e o segundo é ${segundo}.`);
```

## 2. Spread Operator (`...`)

O **Spread Operator** (`...`) permite que um iterável (como um array) seja "espalhado" ou que as propriedades de um objeto sejam "espalhadas" noutro objeto.

**Analogia:** É como teres dois baralhos de cartas. O spread operator permite-te espalhar as cartas de um baralho na mesa e depois espalhar as do outro a seguir, criando uma única pilha maior.

### Spread com Arrays

É perfeito para combinar arrays ou para criar cópias.

```javascript
const cartazPalcoPrincipal = ["Dua Lipa", "Pearl Jam"];
const cartazPalcoSecundario = ["Jungle", "Michael Kiwanuka"];

// Combinar os dois cartazes num só
const cartazCompleto = [...cartazPalcoPrincipal, ...cartazPalcoSecundario, "The Smashing Pumpkins"];

console.log(cartazCompleto);
// ["Dua Lipa", "Pearl Jam", "Jungle", "Michael Kiwanuka", "The Smashing Pumpkins"]

// Criar uma cópia de um array
const copiaCartaz = [...cartazCompleto];
```

### Spread com Objetos

É extremamente útil para copiar objetos e adicionar ou substituir propriedades.

```javascript
const sneakerBase = {
  marca: "Nike",
  modelo: "Air Force 1",
  cor: "Branco"
};

// Criar uma nova versão personalizada, mantendo a base
const meuSneakerCustom = {
  ...sneakerBase, // Copia todas as propriedades de sneakerBase
  cor: "Preto",   // Substitui a propriedade 'cor'
  temSwooshDourado: true // Adiciona uma nova propriedade
};

console.log(meuSneakerCustom);
// { marca: "Nike", modelo: "Air Force 1", cor: "Preto", temSwooshDourado: true }
```

---

**Módulo 5 Concluído!** 🚀

Agora tens superpoderes para manipular dados. Sabes iterar, transformar e filtrar arrays com métodos modernos e usar truques de sintaxe para escrever código mais limpo. Estás mais do que pronto para o projeto final deste módulo: o Catálogo de Ténis Interativo!