# Lição 3.2: Truthy & Falsy – O "Parece mas não é"

![Ilusão de ótica](https://media.giphy.com/media/3o7527pa7qs9kCG78A/giphy.gif)

Em JavaScript, quando temos uma condição `if`, esperamos um `true` ou `false`. Mas a linguagem é flexível. Ela consegue olhar para *qualquer* valor e decidir se ele "parece verdadeiro" (**truthy**) ou "parece falso" (**falsy**).

**Analogia:** Pensa no ícone de uma app no teu telemóvel. Se ele tiver uma bolinha vermelha com um número, tu interpretas isso como "tenho notificações" (`true`), mesmo que a bolinha não seja a notificação em si. Se não tiver bolinha, interpretas como "não há nada de novo" (`false`).

Compreender este conceito vai tornar o teu código muito mais limpo e profissional.

## A Lista dos "Falsy"

A forma mais fácil de entender isto é memorizar a pequena lista de valores que o JavaScript considera **falsy**. Se não estiver nesta lista, é **truthy**.

Os 6 valores **falsy** em JavaScript são:

1.  `false` (o booleano falso, obviamente)
2.  `0` (o número zero)
3.  `""` ou `''` (uma string vazia)
4.  `null` (a ausência intencional de um valor)
5.  `undefined` (uma variável que foi declarada mas não tem valor)
6.  `NaN` (*Not a Number*, o resultado de uma operação matemática inválida, como `0 / 0`)

**É só isto!** Qualquer um destes 6 valores, quando colocado numa condição `if`, vai comportar-se como `false`.

```javascript
if (0) {
  // Este código NUNCA vai ser executado
  console.log("Isto não aparece.");
}

let nomeUtilizador = "";
if (nomeUtilizador) {
  // Este código também NUNCA vai ser executado
  console.log("Isto também não.");
}
```

## Tudo o Resto é "Truthy"

Se um valor não está na lista dos 6 falsy, ele é **truthy**.

Isto inclui:
-   Qualquer número que não seja zero (ex: `1`, `-10`, `3.14`)
-   Qualquer string que não esteja vazia (ex: `"olá"`, `" "`)
-   Um array, mesmo que esteja vazio (`[]`)
-   Um objeto, mesmo que esteja vazio (`{}`)

Atenção a estes dois últimos! Um array vazio `[]` e um objeto vazio `{}` são **truthy**! É um erro comum entre iniciantes.

## Como Isto Limpa o nosso Código

Agora podemos reescrever as nossas condições de forma muito mais concisa.

**Exemplo 1: Verificar se um utilizador inseriu o nome**

```javascript
// A forma longa e redundante
let nome = "Ana";
if (nome !== "") {
  console.log(`Bem-vinda, ${nome}!`);
}

// A forma curta e profissional (usando truthy)
if (nome) {
  console.log(`Bem-vinda, ${nome}!`);
}
```

Se a variável `nome` for uma string vazia (`""`), a condição será `falsy` e o bloco não executa. Se tiver qualquer texto, será `truthy`.

**Exemplo 2: O segurança da festa, versão melhorada**

Em vez de `if (temPulseiraVIP === true)`, podemos simplesmente escrever `if (temPulseiraVIP)`. O resultado é o mesmo, mas o código é mais limpo.

Na próxima lição, vamos aprender a repetir tarefas com `loops`, onde este conceito de truthy/falsy também será útil.