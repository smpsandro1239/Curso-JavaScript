# Lição 3.4: Loops `while` – Repetir até Mandar Parar

!Procurando

O `loop for` é ótimo quando sabemos o número exato de repetições. Mas e se não soubermos? E se precisarmos de repetir uma ação *enquanto* uma certa condição for verdadeira? Para isso, usamos o `loop while`.

**Analogia:** Estás na fila para um concerto e não encontras o bilhete no bolso. Começas a procurar. Não sabes se vais ter de procurar 1, 5 ou 20 vezes. Só sabes que tens de continuar a procurar **enquanto** não encontrares o bilhete.

## A Estrutura `while`

A sintaxe do `while` é mais simples que a do `for`. Ele apenas tem uma condição.

`while (condição)`

-   Antes de cada repetição, o `while` verifica se a `condição` é `true`.
-   Se for `true`, o bloco de código `{}` é executado.
-   Se for `false`, o loop termina e o programa continua.

### Exemplo: Carregar a bateria do telemóvel

Vamos simular o carregamento de uma bateria até aos 100%.

```javascript
let nivelBateria = 15; // Começa com 15%

console.log("Bateria fraca. A carregar...");

while (nivelBateria < 100) {
  console.log(`Bateria a ${nivelBateria}%...`);
  nivelBateria += 5; // A cada "ciclo", a bateria carrega 5%
}

console.log(`Carregamento completo! Bateria a ${nivelBateria}%.`);
```

**O que acontece aqui?**
-   O loop começa porque `15 < 100` é `true`.
-   Dentro do loop, o nível da bateria é aumentado.
-   O processo repete-se. `20 < 100`... `95 < 100`...
-   Quando `nivelBateria` chega a `100`, a condição `100 < 100` torna-se `false`. O loop para.

## O Perigo do Loop Infinito

**Atenção!** É absolutamente crucial que algo dentro do `loop while` eventualmente faça a condição tornar-se `false`. Se te esqueceres da linha `nivelBateria += 5;`, o `nivelBateria` seria sempre `15`, a condição `15 < 100` seria sempre `true`, e o teu programa ficaria preso para sempre a imprimir "Bateria a 15%...". A isto chama-se um **loop infinito**.

Se isto acontecer no browser, a página vai congelar. Se acontecer no terminal, terás de o fechar à força (Ctrl+C).

## `for` vs. `while`: Qual usar?

A regra geral é bastante simples:

-   Usa um **`loop for`** quando sabes exatamente quantas vezes queres repetir uma ação.
    -   *Exemplo:* Percorrer todos os itens de um `Array`.

-   Usa um **`loop while`** quando não sabes o número de repetições, mas sabes qual é a condição para parar.
    -   *Exemplo:* Um jogo que continua enquanto o jogador não perder.

---

**Parabéns!** 🏆

Concluíste a parte teórica do Módulo 3. Agora já sabes como controlar o fluxo do teu código, tomando decisões com `if/else` e repetindo tarefas com `for` e `while`. Estas são as ferramentas mais importantes da caixa de ferramentas de qualquer programador.

Agora, vamos aplicar tudo isto nos exercícios e no projeto do módulo!