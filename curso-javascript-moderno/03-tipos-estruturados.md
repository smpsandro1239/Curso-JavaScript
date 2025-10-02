# Lição 2.3: Tipos de Dados Estruturados – Listas e Coleções

![Organizando](https://media.giphy.com/media/3oKIPEqDecIy5P0o4U/giphy.gif)

Até agora, as nossas variáveis (`String`, `Number`, `Boolean`) são como post-its: guardam uma única informação. Mas e se quisermos guardar uma lista de compras? Ou os dados de um contacto no telemóvel (nome, número, email)?

Para isso, usamos tipos de dados que nos permitem agrupar informação: `Array` e `Object`.

---

## 1. `Array`: A Playlist do nosso Código

Um `Array` é uma lista ordenada de valores.

**Analogia:** Pensa numa `Array` como uma **playlist do Spotify**. É uma lista de músicas, por uma ordem específica, e podes adicionar, remover ou reordenar as músicas.

Criamos um `Array` usando parênteses retos `[]`.

```javascript
// Uma lista (Array) de artistas para um festival
const cartazFestival = ["The National", "Jungle", "The Smile", "Phoenix"];

console.log(cartazFestival);
```

### Aceder a Itens da Lista (Índices)

Cada item num `Array` tem uma posição, chamada **índice**. A contagem começa sempre em **zero**!

- O primeiro item está no índice `0`.
- O segundo item está no índice `1`.
- E por aí em diante...

```javascript
const primeiroArtista = cartazFestival[0]; // "The National"
const terceiroArtista = cartazFestival[2]; // "The Smile"

console.log(`O cabeça de cartaz é: ${primeiroArtista}`);
```

### Propriedades e Métodos Úteis

- **`.length`**: Para saber quantos itens estão na lista.
- **`.push()`**: Para adicionar um novo item ao **fim** da lista.

```javascript
console.log(`Temos ${cartazFestival.length} artistas confirmados.`); // 4

// Anunciaram um novo artista!
cartazFestival.push("Justice");

console.log(cartazFestival); // Agora a lista tem 5 artistas
console.log(`Agora temos ${cartazFestival.length} artistas!`); // 5
```

---

## 2. `Object`: A Caixa dos Sneakers

Um `Object` é uma coleção de pares "chave-valor". Não é uma lista ordenada, mas sim um conjunto de propriedades que descrevem uma única coisa.

**Analogia:** Pensa na **etiqueta de uma caixa de *sneakers***. Não é uma lista, é um conjunto de informações: `marca: "Nike"`, `modelo: "Air Force 1"`, `cor: "Branco"`, `tamanho: 42`.

Criamos um `Object` usando chavetas `{}`.

```javascript
const meuSneaker = {
  marca: "Nike",
  modelo: "Dunk Low",
  edicao: "Panda",
  anoLancamento: 2021,
  emStock: true
};

console.log(meuSneaker);
```

### Aceder a Propriedades do Objeto

Podemos aceder aos valores de duas formas:

1.  **Dot Notation (Notação de Ponto):** A forma mais comum e limpa.
    ```javascript
    console.log(`A marca do meu ténis é ${meuSneaker.marca}`); // "Nike"
    ```
2.  **Bracket Notation (Notação de Parênteses Retos):** Útil para chaves com espaços ou quando o nome da chave está numa variável.
    ```javascript
    console.log(`O modelo é: ${meuSneaker['modelo']}`); // "Dunk Low"
    ```

Também podemos facilmente alterar ou adicionar novas propriedades:

```javascript
meuSneaker.emStock = false; // Já não está em stock
meuSneaker.precoRevenda = 250; // Adicionar uma nova propriedade

console.log(meuSneaker);
```

---

Combinando `Arrays` e `Objects`, podemos criar estruturas de dados super complexas, como uma lista de *sneakers* (um `Array` de `Objects`), que veremos mais à frente.

Na próxima lição, vamos explorar os operadores para começar a dar lógica e a fazer comparações com estes dados.