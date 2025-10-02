# Lição 6.4: Eventos – Ouvir o que o Utilizador Faz

!Ouvindo

A nossa página é interativa, mas o nosso JavaScript ainda não sabe disso. Ele precisa de uma forma de "ouvir" o que o utilizador está a fazer. A isto chamamos **gestão de eventos** (*event handling*).

**Analogia:** O teu filtro do Instagram está pronto. Agora, o telemóvel tem de usar a câmara para "ouvir" por eventos: "o utilizador piscou o olho?", "o utilizador abriu a boca?". Quando um desses eventos acontece, o teu código reage (ex: lança corações dos olhos).

O JavaScript permite-nos ouvir centenas de eventos diferentes. Os mais comuns são:
-   `click`: Um clique do rato.
-   `mouseover`: O cursor do rato passa por cima de um elemento.
-   `keydown`: Uma tecla do teclado é pressionada.
-   `submit`: Um formulário é submetido.

## O "Ouvinte de Eventos": `addEventListener`

A forma moderna e correta de ouvir um evento é usar o método `.addEventListener()`.

A sua sintaxe é: `elemento.addEventListener('tipoDeEvento', funcaoCallback);`

1.  **`elemento`**: O elemento do DOM que vai "ouvir" (ex: um botão, uma imagem).
2.  **`'tipoDeEvento'`**: O nome do evento que queremos detetar, como uma string.
3.  **`funcaoCallback`**: A função que será executada **automaticamente** quando o evento ocorrer.

### Exemplo: O Botão Mágico

Vamos imaginar que temos um botão no nosso HTML:
`<button id="meu-botao">Clica em mim!</button>`

Agora, no nosso JavaScript:

```javascript
// 1. Selecionamos o botão
const botao = document.querySelector('#meu-botao');

// 2. Definimos a função que vai correr quando o botão for clicado
function quandoClicar() {
  console.log("O botão foi clicado!");
  document.body.style.backgroundColor = 'lightblue'; // Muda a cor de fundo da página
}

// 3. Adicionamos o ouvinte de eventos
botao.addEventListener('click', quandoClicar);
```

Repara que passamos o nome da função `quandoClicar` **sem parênteses**. Não estamos a executar a função, estamos a dizer ao `addEventListener`: "guarda esta função e executa-a tu mesmo quando o clique acontecer".

## O Objeto `event`

A função de callback recebe automaticamente um argumento especial: o objeto `event`. Este objeto contém imensa informação sobre o evento que acabou de acontecer (ex: em que coordenadas do ecrã o clique ocorreu, que tecla foi pressionada, etc.).

```javascript
function quandoClicar(event) {
  console.log(event); // Explora este objeto na consola!
  console.log(`Tipo de evento: ${event.type}`); // 'click'
  console.log(`Elemento alvo:`, event.target); // O próprio botão
}

botao.addEventListener('click', quandoClicar);
```

---

**Módulo 6 Concluído!** 🚀

Parabéns! Chegaste a um dos marcos mais importantes. Agora sabes como:
-   Navegar na árvore do **DOM**.
-   **Selecionar** qualquer elemento.
-   **Manipular** o conteúdo e o estilo desses elementos.
-   **Ouvir** e reagir a eventos do utilizador.

Com isto, tens a base para criar praticamente qualquer interface web interativa. Estás pronto para aplicar tudo isto e construir o nosso mini-jogo "Tap the Bifana"!