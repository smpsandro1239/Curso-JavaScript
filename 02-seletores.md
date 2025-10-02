# Lição 6.2: Seletores – Encontrar Elementos na Página

!GPS

Ok, a nossa página é uma casa (o DOM). Como é que dizemos ao nosso empreiteiro (JavaScript) para ir pintar a "parede da sala" ou arranjar a "janela da cozinha"? Precisamos de um endereço. Em JavaScript, usamos **seletores** para encontrar os elementos HTML que queremos manipular.

**Analogia:** Os seletores são o GPS do DOM. Dás-lhes um endereço (um seletor CSS) e eles encontram o elemento exato para ti.

Existem métodos mais antigos (`getElementById`, `getElementsByClassName`), mas vamos focar-nos nos dois métodos modernos e mais poderosos que vais usar 99% das vezes.

## `document.querySelector()`

Este método retorna o **primeiro elemento** dentro do documento que corresponde ao seletor CSS especificado. Se não encontrar nenhum elemento, retorna `null`.

A grande vantagem é que ele usa a mesma sintaxe de seletores que já usas em CSS!

Vamos imaginar que temos este HTML no nosso `<body>`:
```html
<h1 id="titulo-principal">O Meu Site</h1>
<p class="paragrafo">Isto é um parágrafo.</p>
<p class="paragrafo">Isto é outro parágrafo.</p>
```

Agora, na consola do browser, podemos fazer:

```javascript
// Selecionar pelo nome da tag (retorna o <h1>)
const titulo = document.querySelector('h1');

// Selecionar pelo ID (a forma mais específica)
const tituloPrincipal = document.querySelector('#titulo-principal');

// Selecionar pela classe (retorna o PRIMEIRO <p>)
const primeiroParagrafo = document.querySelector('.paragrafo');

console.log(primeiroParagrafo.innerText); // "Isto é um parágrafo."
```

## `document.querySelectorAll()`

E se quisermos apanhar **todos** os elementos que correspondem a um seletor? Para isso, usamos o `querySelectorAll()`.

Este método retorna uma **`NodeList`** (uma lista de nós) contendo todos os elementos que correspondem ao seletor. Uma `NodeList` é muito parecida com um array, e podemos usar `.forEach()` para iterar sobre ela.

```javascript
// Selecionar TODOS os elementos com a classe 'paragrafo'
const todosOsParagrafos = document.querySelectorAll('.paragrafo');

console.log(todosOsParagrafos); // Mostra uma NodeList com os dois <p>

console.log(`Encontrámos ${todosOsParagrafos.length} parágrafos.`); // 2

// Podemos usar .forEach para fazer algo a cada um deles
todosOsParagrafos.forEach(function(paragrafo, index) {
  paragrafo.innerText = `Este é o parágrafo número ${index + 1}.`;
});
```

Depois de correres este código, o texto dos dois parágrafos na página vai mudar! É a nossa primeira manipulação do DOM!

### `querySelector` vs `querySelectorAll`

-   **`querySelector`**:
    -   Retorna **um elemento** (o primeiro que encontra).
    -   Se não encontrar, retorna `null`.
-   **`querySelectorAll`**:
    -   Retorna uma **`NodeList`** (uma coleção parecida com um array).
    -   Se não encontrar, retorna uma `NodeList` vazia.

Com estas duas ferramentas, tens o poder de encontrar qualquer elemento na tua página. Na próxima lição, vamos ver em detalhe todas as coisas que podemos fazer com um elemento depois de o encontrarmos: mudar o seu texto, o seu estilo, os seus atributos e muito mais.