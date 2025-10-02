# Lição 6.1: O que é o DOM? A Árvore Genealógica da Página

!Árvore

Até agora, o nosso JavaScript tem sido como um fantasma: ele existe, mas não consegue tocar em nada no mundo real (a página web). O **DOM (Document Object Model)** é o que permite ao nosso fantasma ganhar um corpo e interagir com o mundo.

Quando um browser carrega uma página HTML, ele não a lê como um simples ficheiro de texto. Ele cria uma representação em memória dessa página, uma estrutura de objetos. A essa estrutura chamamos DOM.

**Analogia:** O ficheiro HTML é a planta de uma casa. O DOM é a casa construída, com paredes, portas e janelas que podes tocar e pintar. O JavaScript é o empreiteiro que pode entrar na casa e fazer alterações: pintar uma parede (mudar um estilo CSS), abrir uma porta (reagir a um clique) ou até construir um novo anexo (adicionar novos elementos HTML).

## O DOM é uma Árvore

A estrutura do DOM é uma árvore de "nós" (*nodes*). Cada tag HTML é um nó.

Imagina este HTML simples:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>A Minha Página</title>
  </head>
  <body>
    <h1>Título Principal</h1>
    <p>Um parágrafo com um <a href="#">link</a>.</p>
  </body>
</html>
```

O browser vê isto como uma árvore genealógica:

-   `<html>` é o "bisavô", a raiz de tudo.
    -   Tem dois filhos: `<head>` e `<body>`.
    -   `<head>` tem um filho: `<title>`.
    -   `<body>` tem dois filhos: `<h1>` e `<p>`.
    -   `<p>` tem um filho: `<a>`.

Esta relação de pais, filhos e irmãos é o que nos permite navegar e encontrar qualquer elemento na página.

## O Objeto `document`

O JavaScript dá-nos um objeto global especial para interagir com o DOM: o objeto `document`.

Este objeto é o nosso ponto de entrada. É a "porta da frente" da casa. A partir do `document`, podemos encontrar qualquer elemento, alterá-lo, criar novos elementos e muito mais.

Abre a consola em qualquer página web e escreve:

```javascript
console.log(document);
```

Vais ver uma representação de toda a estrutura HTML da página. É com este objeto que vamos trabalhar ao longo de todo este módulo.

Na próxima lição, vamos aprender a usar o `document` para selecionar elementos específicos da página, como se estivéssemos a usar um GPS para encontrar um endereço exato na nossa "casa" DOM.