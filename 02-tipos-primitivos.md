# Lição 2.2: Tipos de Dados Primitivos – Texto, Números e Lógica

![Tipos de Conteúdo](https://media.giphy.com/media/3o85xGocUHSO1dM2hW/giphy.gif)

Já temos as nossas "caixas" (`let` e `const`). Agora, o que podemos guardar nelas? Tal como numa *Story* do Instagram podes ter um vídeo, uma foto ou um texto, em JavaScript as nossas variáveis podem guardar diferentes tipos de dados.

Vamos focar-nos nos três mais básicos e essenciais, os chamados "tipos primitivos".

---

## 1. `String`: O Tipo de Dados para Texto

Qualquer pedaço de texto é uma `String`.

**Analogia:** Uma `String` é o texto de uma mensagem no WhatsApp, a *caption* de uma foto no Instagram, ou o teu nome de utilizador no TikTok.

Para criar uma `String`, colocamos o texto entre aspas simples (`'`) ou aspas duplas (`"`).

```javascript
const nomeFestival = "NOS Alive";
const artistaPrincipal = 'Dua Lipa';
```

### Concatenação: Juntar Textos

Podemos "somar" strings para formar frases maiores. A isto chama-se concatenação.

```javascript
const mensagem = "O artista principal do " + nomeFestival + " é " + artistaPrincipal + "!";
console.log(mensagem); // Escreve a mensagem na consola
```

### Template Literals: O Superpoder das Strings

Juntar strings com `+` funciona, mas pode ficar confuso. O JavaScript moderno tem uma forma muito mais "fixe" de o fazer: **Template Literals**. Usamos o acento grave (`` ` ``) em vez de aspas.

**Analogia:** É como fazer uma *Story* no Instagram e arrastar *stickers* (as nossas variáveis) diretamente para cima da foto.

```javascript
const mensagemFixe = `O artista principal do ${nomeFestival} é ${artistaPrincipal}!`;
console.log(mensagemFixe);
```

Repara como o código fica muito mais limpo! Usamos `${...}` para inserir o valor de uma variável diretamente dentro do texto.

---

## 2. `Number`: O Tipo de Dados para Números

Qualquer número, seja ele inteiro ou com casas decimais, é do tipo `Number`.

**Analogia:** É o preço de uns *sneakers* na StockX, o número de *likes* numa publicação, ou a tua nota no último exame.

```javascript
const bilheteFestival = 99.90; // Número com casas decimais
let numeroDeAmigos = 5;       // Número inteiro

const totalAPagar = bilheteFestival * numeroDeAmigos;
console.log(`O total a pagar pelos bilhetes é: ${totalAPagar}€`);
```

Podes fazer todas as operações matemáticas básicas: `+` (soma), `-` (subtração), `*` (multiplicação) e `/` (divisão).

---

## 3. `Boolean`: O Tipo de Dados para Lógica (Verdadeiro/Falso)

Um `Boolean` só pode ter dois valores: `true` (verdadeiro) ou `false` (falso).

**Analogia:** É o resultado de uma votação no Instagram ("Sim" ou "Não"), o estado "online" no Discord (o ponto está verde ou cinzento?), ou o segurança de uma discoteca a decidir se podes entrar (`true`) ou não (`false`).

```javascript
const maiorDeIdade = true;
let temBilhete = false;

console.log(`É maior de idade? ${maiorDeIdade}`);

temBilhete = true; // A pessoa comprou o bilhete!
console.log(`Tem bilhete? ${temBilhete}`);
```

Os booleanos são a base de toda a lógica e tomada de decisões em programação, como vamos ver no Módulo 3.

## Como Saber o Tipo de uma Variável?

Se tiveres dúvidas sobre o tipo de dados de uma variável, podes usar o operador `typeof`.

```javascript
typeof nomeFestival;   // "string"
typeof bilheteFestival; // "number"
typeof maiorDeIdade;    // "boolean"
```

Na próxima lição, vamos ver tipos de dados mais complexos que nos permitem agrupar informação, como listas de músicas ou os detalhes de um par de sapatilhas.