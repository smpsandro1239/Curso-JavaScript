# Lição 2.4: Operadores – A Matemática e a Lógica do Dia a Dia

![Cálculos](https://media.giphy.com/media/3o7btPCcdNni1e3K1i/giphy.gif)

Temos as nossas variáveis e os nossos dados. E agora? Agora, vamos dar-lhes vida! Os **operadores** são os símbolos que nos permitem executar ações: fazer contas, comparar valores e tomar decisões lógicas. São os "verbos" do nosso código.

---

## 1. Operadores Aritméticos

São os que já conheces da matemática. Servem para fazer cálculos com `Numbers`.

**Analogia:** Calcular o custo de uma encomenda da Glovo.

```javascript
const precoBifana = 4.50;
const taxaEntrega = 1.99;
let quantidade = 2;

const total = (precoBifana * quantidade) + taxaEntrega;
console.log(`Total da encomenda: ${total}€`); // 10.99

// E se quisermos dividir a conta por 2 pessoas?
const valorPorPessoa = total / 2;
console.log(`Cada um paga: ${valorPorPessoa}€`); // 5.495
```

-   `+` (soma)
-   `-` (subtração)
-   `*` (multiplicação)
-   `/` (divisão)
-   `%` (módulo ou resto da divisão): Super útil! `10 % 3` dá `1`, porque 10 a dividir por 3 dá 3 e sobra 1.

---

## 2. Operadores de Atribuição

O mais comum é o `=` que já usámos para "atribuir" um valor a uma variável. Mas existem atalhos úteis.

**Analogia:** Ganhar mais um *like* no TikTok ou adicionar dinheiro ao teu cartão do festival.

```javascript
let likesNoPost = 150;

// Alguém deu like! Em vez de: likesNoPost = likesNoPost + 1;
likesNoPost++; // Incrementa o valor em 1
console.log(likesNoPost); // 151

let saldoFestivalCoins = 20;

// Carregaste mais 10€
saldoFestivalCoins += 10; // Equivalente a: saldoFestivalCoins = saldoFestivalCoins + 10;
console.log(saldoFestivalCoins); // 30

// Pagaste uma bebida de 5€
saldoFestivalCoins -= 5;
console.log(saldoFestivalCoins); // 25
```

---

## 3. Operadores de Comparação

Estes operadores comparam dois valores e o resultado é sempre um `Boolean` (`true` ou `false`).

**Analogia:** O segurança na porta da festa a verificar se tens idade para entrar.

```javascript
const idadeMinima = 18;
const tuaIdade = 20;

const podeEntrar = tuaIdade >= idadeMinima; // true
console.log(`Pode entrar na festa? ${podeEntrar}`);
```

### `==` vs `===`: A Regra Mais Importante!

-   `==` (Igualdade "solta"): Compara apenas os valores, tentando converter os tipos. **Causa muitos bugs!**
-   `===` (Igualdade Estrita): Compara o valor **E** o tipo. É mais seguro e previsível.

**Analogia:** `2 == "2"` é `true`. O segurança olha para o número 2 e para uma foto do número 2 e diz "é parecido, passa". `2 === "2"` é `false`. O segurança olha e diz "espera aí, um é um número real, o outro é um pedaço de papel (uma string). Não é a mesma coisa".

> **Regra de Ouro:** Usa **SEMPRE** `===` para comparar se algo é igual e `!==` para comparar se é diferente. Esquece que `==` e `!=` existem.

---

## 4. Operadores Lógicos

Permitem-nos combinar várias condições.

**Analogia:** As regras para entrar na área VIP de um festival.

```javascript
const temPulseiraVIP = true;
const eConvidadoDaBanda = false;

// && (E Lógico): Para entrar, tens de ter pulseira E ser maior de 21. AMBAS as condições têm de ser verdadeiras.
const podeEntrarVIP = temPulseiraVIP && (tuaIdade > 21); // false, porque a idade não cumpre

// || (OU Lógico): Para beber de graça, tens de ter pulseira VIP OU ser convidado da banda. UMA das condições chega.
const temBebidaGratis = temPulseiraVIP || eConvidadoDaBanda; // true, porque tem a pulseira

// ! (NÃO Lógico): Inverte um booleano.
const naoTemPulseira = !temPulseiraVIP; // false
```

Com estes operadores, já tens todas as ferramentas para começar a criar lógica complexa. No próximo módulo, vamos usar isto tudo para controlar o fluxo do nosso programa com `if/else`.