# Lição 10.5: State & Eventos: Dar Vida aos Componentes com `useState`

!Motor a trabalhar

Os nossos componentes `FestivalCard` são ótimos para mostrar dados, mas são "burros". Eles não têm memória. Se quisermos que um componente se lembre de algo que pode mudar ao longo do tempo (como se um botão de "favorito" foi clicado ou não), precisamos de lhe dar **estado** (*state*).

**Analogia:** As `props` são as instruções que vêm de fora e não mudam (o nome do festival). O `state` é o motor interno do nosso carro de Lego. É a informação que o próprio componente controla e que pode mudar (o carro está ligado ou desligado, a luz está acesa ou apagada).

A regra mais importante do React é: **Quando o estado de um componente muda, o React re-renderiza (redesenha) esse componente automaticamente.**

## O Hook `useState`

Para adicionar estado a um componente de função, usamos uma função especial do React chamada *Hook*. O hook mais básico é o `useState`.

Para o usar, temos de o importar do React.

`import { useState } from 'react';`

A chamada a `useState` faz duas coisas:
1.  Cria uma "peça de estado" no nosso componente.
2.  Retorna um array com exatamente duas coisas:
    -   O valor atual do estado.
    -   Uma função para atualizar esse estado.

Usamos *destructuring* de array para lhes dar nomes:

```jsx
// Dentro da tua função de componente
const [valor, setValor] = useState(valorInicial);
```

## Eventos em React

Para reagir a ações do utilizador, como um clique, o JSX tem atributos especiais como `onClick`. Atribuímos-lhe uma função que será executada quando o evento ocorrer.

## Juntar Tudo: O Botão de Favoritos

Vamos adicionar um botão de "favorito" ao nosso `FestivalCard`.

1.  Primeiro, importa o `useState` no teu ficheiro `FestivalCard.jsx`.
2.  Dentro do componente, antes do `return`, adiciona a peça de estado.

**`src/components/FestivalCard.jsx`**
```jsx
import { useState } from 'react';

function FestivalCard({ nome, local, data }) {
  // 1. Criar a peça de estado 'isFavorito'.
  // O valor inicial é 'false'.
  // 'isFavorito' guarda o valor atual.
  // 'setIsFavorito' é a função que usamos para o mudar.
  const [isFavorito, setIsFavorito] = useState(false);

  // 2. Criar a função que vai lidar com o clique
  function handleFavoritoClick() {
    // 3. Usamos a função 'setIsFavorito' para atualizar o estado.
    // Invertemos o valor atual. Se era 'false', passa a 'true', e vice-versa.
    setIsFavorito(!isFavorito);
    console.log(`O festival ${nome} é favorito?`, !isFavorito);
  }

  return (
    // Adicionamos uma classe dinâmica baseada no estado 'isFavorito'
    <div className={`festival-card ${isFavorito ? 'favorito' : ''}`}>
      <h2>{nome}</h2>
      <p>{local}</p>
      <p>{data}</p>
      {/* 4. Adicionar o botão e o evento onClick */}
      <button onClick={handleFavoritoClick}>
        {/* O texto do botão muda com base no estado */}
        {isFavorito ? '★ Remover Favorito' : '☆ Adicionar Favorito'}
      </button>
    </div>
  );
}

export default FestivalCard;
```

Agora, quando clicares no botão:
1.  A função `handleFavoritoClick` é chamada.
2.  `setIsFavorito(!isFavorito)` é executado.
3.  O React deteta que o estado `isFavorito` mudou.
4.  O React **re-renderiza** o componente `FestivalCard` com o novo valor de `isFavorito`.
5.  A classe `favorito` é adicionada/removida e o texto do botão muda, tudo automaticamente!

---

**Módulo 10 Concluído!** 🚀

Parabéns! Construíste a tua primeira aplicação com React. Agora sabes:
-   Pensar em **Componentes**.
-   Configurar um projeto com **Vite**.
-   Escrever UIs com **JSX**.
-   Passar dados com **Props**.
-   Gerir estado e eventos com **`useState`** e `onClick`.

Estes são os fundamentos para construir qualquer aplicação React. No próximo módulo, vamos levar a nossa app "MyFestival" mais longe, adicionando um backend com Node.js para guardar os nossos dados.

```

### 2. CSS Styling for `my-festival`

To make our application look like the examples, let's add some CSS. You can create these files if they don't exist or replace their content.

**`src/index.css`**
```diff
--- /dev/null
+++ b/my-festival/src/index.css
@@ -0,0 +1,16 @@
+:root {
+  font-family: 'Poppins', system-ui, Avenir, Helvetica, Arial, sans-serif;
+  line-height: 1.5;
+  font-weight: 400;
+
+  color-scheme: light dark;
+  color: rgba(255, 255, 255, 0.87);
+  background-color: #242424;
+}
+
+body {
+  margin: 0;
+  display: flex;
+  place-items: center;
+  min-width: 320px;
+  min-height: 100vh;
+}
```

**`src/App.css`**
```diff
--- /dev/null
+++ b/my-festival/src/App.css
@@ -0,0 +1,33 @@
+#root {
+  max-width: 1280px;
+  margin: 0 auto;
+  padding: 2rem;
+  text-align: center;
+}
+
+.app-container {
+  display: flex;
+  flex-direction: column;
+  gap: 2rem;
+}
+
+.festivals-list {
+  display: flex;
+  gap: 1.5rem;
+  justify-content: center;
+  flex-wrap: wrap;
+}
+
+.festival-card {
+  border: 1px solid #555;
+  border-radius: 8px;
+  padding: 1.5rem;
+  width: 250px;
+  background-color: #2f2f2f;
+  transition: transform 0.2s, border-color 0.2s;
+}
+
+.festival-card.favorito {
+  border-color: #ffd700; /* Dourado */
+  transform: scale(1.05);
+}
```

And a small adjustment to `App.jsx` to use these new styles.

**`src/App.jsx`**
```diff
--- a/my-festival/src/App.jsx
+++ b/my-festival/src/App.jsx
@@ -1,13 +1,18 @@
 import FestivalCard from './components/FestivalCard';
+import './App.css';
 
 function App() {
   return (
-    <>
-      <h1>MyFestival App</h1>
-      <FestivalCard nome="NOS Alive" local="Passeio Marítimo de Algés" data="11-13 Julho" />
-      <FestivalCard nome="Super Bock Super Rock" local="Praia do Meco" data="18-20 Julho" />
-      <FestivalCard nome="Vodafone Paredes de Coura" local="Praia Fluvial do Taboão" data="14-17 Agosto" />
-    </>
+    <div className="app-container">
+      <h1>MyFestival App</h1>
+      <div className="festivals-list">
+        <FestivalCard nome="NOS Alive" local="Passeio Marítimo de Algés" data="11-13 Julho" />
+        <FestivalCard nome="Super Bock Super Rock" local="Praia do Meco" data="18-20 Julho" />
+        <FestivalCard nome="Vodafone Paredes de Coura" local="Praia Fluvial do Taboão" data="14-17 Agosto" />
+      </div>
+    </div>
   );
 }
 
 export default App;
```

<!--
[PROMPT_SUGGESTION]Cria os exercícios (bronze, prata, ouro) para o Módulo 10.[/PROMPT_SUGGESTION]
[PROMPT_SUGGESTION]Escreve o `README.md` para o Módulo 11 ("Backend com Node + Express + MongoDB").[/PROMPT_SUGGESTION]
-->