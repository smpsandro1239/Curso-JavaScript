# Lição 6.3: Manipulação – Mudar o Conteúdo e o Estilo

!Pintando a parede

O nosso empreiteiro (JavaScript) já tem o endereço e encontrou o elemento na casa (DOM). E agora? Agora, começa a parte divertida: mudar as coisas! Podemos pintar paredes, mudar a mobília, escrever nas paredes...

**Analogia:** Já aplicaste o filtro do Instagram na tua cara. Agora vais efetivamente mudar a cor dos teus olhos, adicionar as orelhas de cão ou escrever texto por cima da imagem.

Vamos ver as propriedades mais comuns para manipular um elemento que já selecionámos.

```javascript
// Vamos assumir que já selecionámos o nosso título para todos os exemplos
const titulo = document.querySelector('h1');
```

## Mudar o Conteúdo

### `innerText` e `textContent`

Ambas as propriedades servem para alterar o conteúdo de texto de um elemento.

-   `innerText`: Altera o texto "visível" para o utilizador. É mais lento porque tem em conta o estilo CSS (por exemplo, não inclui texto de elementos escondidos com `display: none`).
-   `textContent`: Altera todo o conteúdo de texto, ignorando o CSS. É mais rápido e geralmente a escolha preferida.

```javascript
console.log(titulo.textContent); // "Tap the Bifana!"

// Vamos mudar o título
titulo.textContent = "Carrega na Bifana o mais rápido que conseguires!";
```

### `innerHTML`

E se quisermos adicionar HTML, como um `<strong>` para pôr texto a negrito? Para isso, usamos o `innerHTML`.

```javascript
const scoreContainer = document.querySelector('.score-container p');

// Adiciona um <strong> à volta do contador
scoreContainer.innerHTML = 'Bifanas comidas: <strong><span id="score-counter">0</span></strong>';
```

**Cuidado:** Usar `innerHTML` com texto que vem de um utilizador (como um comentário num post) é **perigoso**. Um utilizador malicioso poderia inserir uma tag `<script>` e executar código na tua página (um ataque chamado Cross-Site Scripting ou XSS). Usa `innerHTML` com cuidado e apenas com conteúdo que controlas.

## Mudar o Estilo

### `element.style`

Podemos aceder diretamente aos estilos CSS de um elemento através da propriedade `style`. Isto adiciona estilos *inline* ao elemento.

As propriedades CSS com hífen (ex: `background-color`) são convertidas para `camelCase` em JavaScript (ex: `backgroundColor`).

```javascript
// Vamos deixar o título verde
titulo.style.color = 'green';

// E aumentar o tamanho da fonte
titulo.style.fontSize = '2.5rem';

titulo.style.backgroundColor = '#e7f3ff'; // Cor de fundo azul clara
```

Isto é útil para alterações rápidas e dinâmicas, mas não é a melhor prática para mudanças de estado complexas.

### A Forma Correta: `element.classList`

A melhor forma de alterar a aparência de um elemento é ter classes CSS pré-definidas e usar JavaScript para as adicionar, remover ou alternar.

Imagina que temos uma classe no nosso CSS:
```css
.titulo-destacado {
  color: #ff0000; /* Vermelho */
  transform: scale(1.1);
}
```

Agora, em JavaScript, podemos gerir esta classe:

-   **`.add()`**: Adiciona uma classe.
    `titulo.classList.add('titulo-destacado');`

-   **`.remove()`**: Remove uma classe.
    `titulo.classList.remove('titulo-destacado');`

-   **`.toggle()`**: Adiciona a classe se ela não existir, e remove-a se já existir. Perfeito para menus, modo escuro, etc.
    `titulo.classList.toggle('titulo-destacado');`

Esta abordagem mantém a nossa lógica (JavaScript) separada do nosso estilo (CSS), o que torna o código muito mais limpo e fácil de manter.

Na próxima lição, vamos juntar tudo: vamos "ouvir" as ações do utilizador (como um clique) e, em resposta, vamos manipular o DOM!