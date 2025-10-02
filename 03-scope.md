# Lição 4.3: Scope – Onde Vivem as Nossas Variáveis?

![Casas](https://media.giphy.com/media/3o7TKsHFo22y3x23d6/giphy.gif)

Uma variável que crias não está disponível em todo o lado no teu código. Ela tem uma "casa" ou um "bairro" onde vive. A este conceito chama-se **Scope** (âmbito ou escopo). O scope define onde uma variável pode ser acedida.

**Analogia:** Pensa no teu Wi-Fi. O sinal é forte na tua casa (**scope local**), mas se fores para a rua, já não o apanhas. A rede de 5G da operadora, por outro lado, está disponível em quase toda a cidade (**scope global**).

Existem principalmente dois tipos de scope em JavaScript que precisamos de conhecer agora.

## 1. Global Scope (O "Wi-Fi da Cidade")

Uma variável declarada fora de qualquer função ou bloco de código está no **Global Scope**. Isto significa que ela pode ser acedida e modificada a partir de *qualquer* parte do teu programa.

```javascript
const nomeDoCurso = "JavaScript do Zero ao Pro"; // Variável Global

function saudar() {
  // A função consegue aceder à variável global
  console.log(`Bem-vindo ao curso ${nomeDoCurso}!`);
}

saudar();
console.log(nomeDoCurso); // Também conseguimos aceder aqui fora
```

**Cuidado:** Usar muitas variáveis globais é considerado uma má prática. É como gritar numa praça pública: qualquer um pode ouvir e interferir, o que pode levar a conflitos e bugs inesperados. Deves usá-las com moderação.

## 2. Function Scope (O "Wi-Fi de Casa")

Uma variável declarada dentro de uma função (incluindo os seus parâmetros) vive no **Function Scope** (ou scope local). Ela só pode ser acedida **dentro** dessa função.

```javascript
function calcularGorjeta() {
  const totalConta = 100; // Variável Local
  const percentagemGorjeta = 0.10; // Variável Local
  const valorGorjeta = totalConta * percentagemGorjeta;

  console.log(`A gorjeta é de ${valorGorjeta}€.`);
}

calcularGorjeta(); // Funciona perfeitamente

// Se tentarmos aceder à variável 'valorGorjeta' aqui fora...
console.log(valorGorjeta); // ERRO! ReferenceError: valorGorjeta is not defined
```

A variável `valorGorjeta` é privada da função `calcularGorjeta`. O código fora dela nem sabe que ela existe. Isto é ótimo! Permite-nos criar "caixas pretas" que funcionam de forma independente, sem risco de conflitos.

## E o `let` e `const`? O Block Scope

As palavras-chave `let` e `const` introduziram um terceiro tipo de scope, ainda mais restrito: o **Block Scope**.

Um "bloco" é qualquer pedaço de código entre chavetas `{}` (como num `if` ou num `loop for`).

```javascript
for (let i = 0; i < 5; i++) {
  // 'i' só existe dentro deste loop for
  console.log(i);
}

console.log(i); // ERRO! ReferenceError: i is not defined
```

A variável `i` foi declarada com `let` e, por isso, só vive dentro do bloco do `loop for`. Assim que o loop termina, a variável "morre". Isto é extremamente útil para evitar que contadores de loops "vazem" para o resto do nosso código.

*(É aqui que o `var` antigo falhava: uma variável declarada com `var` num loop continuava a existir fora dele, o que era uma fonte comum de bugs).*

---

**Parabéns!** 🏆

Concluíste o Módulo 4! Agora sabes como:
-   Criar blocos de código reutilizáveis com **funções**.
-   Torná-las dinâmicas com **parâmetros** e **return**.
-   Entender onde as tuas variáveis vivem com o conceito de **scope**.

Estes são os pilares da programação organizada. Estás pronto para os exercícios e para o desafio final do módulo!