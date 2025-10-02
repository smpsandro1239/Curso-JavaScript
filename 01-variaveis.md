# Lição 2.1: Variáveis – As Caixas do nosso Código

![Caixas](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWw5a2N5c3JqY254b250b294c251b294c251b294c251b294/l4KhVp1b2i3J2b29O/giphy.gif)

Bem-vindo ao código! Para começar a programar, precisamos de uma forma de guardar informação. É para isso que servem as **variáveis**.

**Analogia:** Pensa numa variável como uma caixa. Podes pôr coisas dentro da caixa, dar-lhe uma etiqueta para saberes o que lá está, e depois usar o que está lá dentro. Em JavaScript, em vez de caixas físicas, temos "espaços na memória" do computador.

Para vermos o nosso código a funcionar, vamos usar uma ferramenta simples: a **consola do browser**.

> **Como abrir a consola:** Em qualquer página web (como o google.com), clica com o botão direito do rato, seleciona "Inspecionar" (ou "Inspect") e depois clica no separador "Consola" (ou "Console"). É aqui que podemos escrever e testar pequenos pedaços de JavaScript.

## `let`: A Caixa que Pode Mudar

Usamos a palavra-chave `let` para declarar uma variável cujo valor pode mudar.

**Analogia:** Pensa no placar de um jogo de futebol. O número de golos da tua equipa vai mudar ao longo do jogo.

Vamos criar uma variável para guardar os golos do Benfica. Escreve isto na consola e prime Enter:

```javascript
let golosBenfica = 1;
```

Agora, para ver o que está dentro da nossa "caixa", escreve o nome dela:

```javascript
golosBenfica; // Vai mostrar o número 1
```

O Benfica marcou outro golo! Vamos atualizar o valor:

```javascript
golosBenfica = 2;
```

Se verificares de novo, o valor mudou para 2. A "caixa" `let` permite-nos reatribuir o seu conteúdo.

## `const`: A Caixa "Não Mexer"

Usamos `const` (de "constante") para declarar uma variável cujo valor **não pode** e **não deve** mudar depois de ser definido.

**Analogia:** A tua data de nascimento. É um valor que foi definido uma vez e nunca mais vai mudar.

```javascript
const anoNascimento = 2005;
```

O que acontece se tentares mudar este valor?

```javascript
anoNascimento = 2006; // Isto vai dar um erro!
```

A consola vai reclamar com um `TypeError`, a dizer que não podes atribuir um novo valor a uma variável constante. Isto é uma funcionalidade de segurança muito útil para evitar que mudemos valores importantes por acidente.

### `let` vs `const`: Qual usar?

A regra de ouro da programação moderna é:

> **Usa `const` por defeito.** Usa `let` apenas quando tens a certeza absoluta de que o valor da variável precisa de ser alterado.

Isto torna o teu código mais seguro e mais fácil de entender.

## E o `var`? O Avô que já não se usa

Antigamente, usava-se a palavra-chave `var` para declarar variáveis. Vais vê-la em código mais antigo ou em tutoriais desatualizados.

**Por que não usamos `var`?** O `var` tem um comportamento estranho em relação ao "scope" (um conceito que vamos ver no Módulo 4) que pode causar bugs difíceis de encontrar. As palavras `let` e `const` foram introduzidas no ES6 (uma grande atualização do JavaScript em 2015) para resolver estes problemas.

**Resumindo: esquece que o `var` existe. Usa sempre `let` e `const`.**

## Boas Práticas para Nomes de Variáveis

As etiquetas das nossas caixas devem ser claras.

1.  **Usa `camelCase`:** A primeira palavra começa em minúscula e as seguintes em maiúscula. Ex: `nomeDoUtilizador`, `precoFinal`.
2.  **Nomes Descritivos:** `u` não é um bom nome. `nomeUtilizador` é. O código deve ser fácil de ler.
3.  **Nomes em Inglês:** Embora o curso seja em português, no mundo profissional o código (nomes de variáveis, funções, etc.) é quase sempre escrito em inglês. É uma boa prática para te habituares. Ex: `userName` em vez de `nomeUtilizador`. Nos nossos exemplos, vamos misturar um pouco, mas aponta para o inglês.

---

**Parabéns!** Já sabes como criar as "caixas" que guardam toda a informação num programa. Na próxima lição, vamos ver os diferentes "tipos de coisas" que podemos guardar dentro dessas caixas.