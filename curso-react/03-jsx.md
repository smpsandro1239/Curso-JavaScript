# Lição 10.3: JSX – O Melhor de Dois Mundos

!HTML e JS

Quando abriste o ficheiro `App.jsx`, deves ter reparado em algo estranho: parece HTML, mas está dentro de um ficheiro JavaScript.

```jsx
function App() {
  return (
    // Isto parece HTML, mas não é!
    <div>
      <h1>Olá, React!</h1>
    </div>
  )
}
```

Isto é **JSX (JavaScript XML)**. É uma extensão de sintaxe para o JavaScript que nos permite escrever código que se parece com HTML diretamente nos nossos ficheiros JavaScript.

**Analogia:** O JSX é como o Portunhol. É uma mistura de duas línguas (HTML e JavaScript) que, no contexto certo (um ficheiro `.jsx` processado pelo Vite/Babel), é perfeitamente entendida e nos permite comunicar de forma muito mais rápida e intuitiva.

O browser não entende JSX. A nossa ferramenta de *build* (Vite) "traduz" (transpila) este código JSX para chamadas de funções JavaScript normais (`React.createElement()`) que o browser consegue entender.

## Regras do JSX

O JSX é muito parecido com HTML, mas tem algumas regras importantes:

1.  **Um Único Elemento Raiz:** Um componente só pode retornar um único elemento "pai". Se precisares de retornar múltiplos elementos, tens de os envolver numa `div` ou, de forma mais comum, num "Fragmento" (`<>...</>`).

    ```jsx
    // CORRETO
    return (
      <>
        <h1>Título</h1>
        <p>Parágrafo</p>
      </>
    )

    // INCORRETO (dois elementos no topo)
    return (
      <h1>Título</h1>
      <p>Parágrafo</p>
    )
    ```

2.  **`className` em vez de `class`:** Como `class` é uma palavra reservada em JavaScript (para criar classes), em JSX usamos `className` para atribuir classes CSS.

    ```jsx
    <div className="meu-cartao">...</div>
    ```

3.  **Atributos em `camelCase`:** Atributos HTML com hífen, como `onclick` ou `background-color` (em CSS), são escritos em `camelCase` em JSX: `onClick`, `backgroundColor`.

4.  **Todas as Tags Têm de Fechar:** Tags que em HTML podem não fechar, como `<img>` ou `<br>`, têm de ser explicitamente fechadas em JSX: `<img />`, `<br />`.

## O Superpoder do JSX: Expressões JavaScript

A verdadeira magia do JSX é que podemos "escapar" de volta para o JavaScript a qualquer momento usando chavetas `{}`.

Vamos limpar o nosso `App.jsx` e experimentar. Apaga tudo e substitui por isto:

**`src/App.jsx`**
```jsx
function App() {
  const nomeUtilizador = "Sandro";
  const precoBilhete = 74;
  const isVip = true;

  return (
    <>
      <h1>MyFestival App</h1>
      {/* Usar uma variável */}
      <p>Bem-vindo, {nomeUtilizador}!</p>

      {/* Fazer matemática */}
      <p>Preço do bilhete: {precoBilhete}€</p>
      <p>Preço com IVA: {precoBilhete * 1.23}€</p>

      {/* Usar um operador ternário para renderização condicional */}
      <p>Status: {isVip ? 'Bilhete VIP' : 'Bilhete Normal'}</p>
    </>
  )
}

export default App;
```

Guarda o ficheiro e vê o teu browser a atualizar-se automaticamente. O React pegou nas tuas variáveis e expressões JavaScript e renderizou-as como HTML.

Na próxima lição, vamos pegar neste conceito e usá-lo para criar os nossos próprios componentes reutilizáveis, passando-lhes dados através de `props`.