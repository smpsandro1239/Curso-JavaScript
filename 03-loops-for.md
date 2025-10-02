# Lição 3.3: Loops `for` – Repetir com Controlo

!Repetição

Os programas são ótimos a fazer tarefas repetitivas. Em vez de escrevermos o mesmo código 10 vezes, podemos simplesmente dizer ao computador: "faz isto 10 vezes". A ferramenta mais comum para fazer isto é o `loop for`.

**Analogia:** Pensa numa banda a tocar a *setlist* de um concerto. Eles sabem exatamente quantas músicas vão tocar e tocam-nas uma a uma, por ordem. O `loop for` é ideal para quando sabemos de antemão quantas vezes queremos repetir uma ação.

## A Anatomia de um `loop for`

A estrutura de um `loop for` pode parecer estranha à primeira vista, mas é composta por três partes essenciais, separadas por ponto e vírgula `;`:

`for (inicialização; condição; incremento)`

1.  **Inicialização:** Onde tudo começa. Criamos uma variável "contador", que por convenção se chama `i` (de "índice" ou "iterador"). Ex: `let i = 0;`
2.  **Condição:** A regra que mantém o loop a funcionar. Enquanto esta condição for `true`, o loop continua. Ex: `i < 5;` (continua enquanto `i` for menor que 5).
3.  **Incremento:** O que acontece no final de cada repetição (iteração). Normalmente, aumentamos o contador em 1. Ex: `i++` (o mesmo que `i = i + 1`).

### Exemplo: Contar até 5

Vamos ver isto em ação. Queremos que o computador conte de 1 a 5.

```javascript
console.log("Vamos começar a contagem!");

for (let i = 1; i <= 5; i++) {
  console.log(`Número: ${i}`);
}

console.log("Contagem terminada!");
```

**O que acontece aqui?**
-   **1ª vez:** `i` começa em `1`. A condição `1 <= 5` é `true`. Executa o `console.log(1)`. No fim, `i` passa a `2`.
-   **2ª vez:** `i` é `2`. A condição `2 <= 5` é `true`. Executa o `console.log(2)`. No fim, `i` passa a `3`.
-   ...e assim por diante...
-   **5ª vez:** `i` é `5`. A condição `5 <= 5` é `true`. Executa o `console.log(5)`. No fim, `i` passa a `6`.
-   **6ª vez:** `i` é `6`. A condição `6 <= 5` é `false`. O loop para. O código continua a executar o que vem a seguir (`"Contagem terminada!"`).

## Usar `loops for` com Arrays

A verdadeira magia dos `loops for` acontece quando os combinamos com `Arrays`. Podemos "visitar" cada item de uma lista.

**Analogia:** Percorrer a tua playlist do Spotify, música a música, e mostrar o nome de cada uma.

Vamos usar o nosso `Array` do cartaz do festival:

```javascript
const cartazFestival = ["The National", "Jungle", "The Smile", "Phoenix", "Justice"];

console.log("Artistas confirmados:");

// O loop vai desde o índice 0 até ao último índice do array
for (let i = 0; i < cartazFestival.length; i++) {
  // Em cada iteração, 'i' será 0, 1, 2, 3, 4
  const artista = cartazFestival[i]; // Acedemos ao artista na posição 'i'
  console.log(`- ${artista}`);
}
```

Repara no truque: `i < cartazFestival.length`. Usamos a propriedade `.length` do `Array` para que o loop saiba exatamente quando parar, mesmo que adicionemos ou removamos artistas da lista!

Isto é um padrão extremamente comum em programação. Dominar o `loop for` para percorrer `Arrays` é um passo de gigante para te tornares um developer.

Na próxima lição, vamos ver outro tipo de loop, o `while`, que é útil para quando não sabemos exatamente quantas vezes precisamos de repetir uma tarefa.