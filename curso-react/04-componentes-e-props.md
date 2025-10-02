# Lição 10.4: Componentes & Props – Os Blocos de Lego

!Blocos de Lego

Já entendemos a filosofia dos componentes. Agora, vamos construí-los. Em React, um componente é, na sua forma mais simples, uma **função JavaScript que retorna JSX**.

**Regra de Ouro:** Nomes de componentes React têm de começar sempre com uma letra maiúscula (ex: `MeuComponente`, e não `meuComponente`). É assim que o React os distingue de tags HTML normais.

## Criar o nosso Primeiro Componente

Vamos criar um componente para representar um cartão de um festival.

1.  Dentro da pasta `src` do nosso projeto `my-festival`, cria uma nova pasta chamada `components`.
2.  Dentro de `src/components`, cria um novo ficheiro chamado `FestivalCard.jsx`.
3.  Cola o seguinte código nesse ficheiro:

**`src/components/FestivalCard.jsx`**
```jsx
function FestivalCard() {
  return (
    <div className="festival-card">
      <h2>NOS Alive</h2>
      <p>Passeio Marítimo de Algés</p>
      <p>11-13 Julho</p>
    </div>
  );
}

export default FestivalCard;
```

## Usar o Componente

Agora, no nosso `App.jsx`, podemos importar e usar este componente como se fosse uma tag HTML.

**`src/App.jsx`**
```jsx
import FestivalCard from './components/FestivalCard';

function App() {
  return (
    <>
      <h1>MyFestival App</h1>
      <FestivalCard />
      <FestivalCard />
      <FestivalCard />
    </>
  );
}

export default App;
```

Se fores ao teu browser, vais ver três cartões idênticos. Já estamos a reutilizar código! Mas... são todos iguais. Como é que os tornamos dinâmicos?

## `props`: As Instruções do Lego

**`props`** (abreviação de *properties*) é um objeto que um componente-pai passa para um componente-filho. É a forma de passar dados para baixo na árvore de componentes.

**Analogia:** As `props` são as instruções que vêm no manual do Lego. Dizem à peça "roda" que a sua cor deve ser preta. Dizem ao nosso `FestivalCard` qual deve ser o seu nome, local e data.

A nossa função de componente recebe as `props` como o seu primeiro (e único) argumento.

Vamos modificar o nosso `FestivalCard` para aceitar `props`:

**`src/components/FestivalCard.jsx`**
```jsx
function FestivalCard(props) {
  console.log(props); // Explora este objeto na consola!

  return (
    <div className="festival-card">
      <h2>{props.nome}</h2>
      <p>{props.local}</p>
      <p>{props.data}</p>
    </div>
  );
}

export default FestivalCard;
```

Agora, no `App.jsx`, podemos passar estes dados como se fossem atributos HTML:

**`src/App.jsx`**
```jsx
import FestivalCard from './components/FestivalCard';

function App() {
  return (
    <>
      <h1>MyFestival App</h1>
      <FestivalCard nome="NOS Alive" local="Passeio Marítimo de Algés" data="11-13 Julho" />
      <FestivalCard nome="Super Bock Super Rock" local="Praia do Meco" data="18-20 Julho" />
      <FestivalCard nome="Vodafone Paredes de Coura" local="Praia Fluvial do Taboão" data="14-17 Agosto" />
    </>
  );
}

export default App;
```

Agora tens três cartões diferentes, todos gerados pelo mesmo componente reutilizável!

### Dica Pro: Destructuring de Props

Para um código mais limpo, é comum fazer o *destructuring* do objeto `props` diretamente nos parâmetros da função:

```jsx
// Em vez de function FestivalCard(props)
function FestivalCard({ nome, local, data }) {
  return (
    <div className="festival-card">
      {/* Agora podes usar as variáveis diretamente */}
      <h2>{nome}</h2>
      <p>{local}</p>
      <p>{data}</p>
    </div>
  );
}
```

Na próxima lição, vamos aprender a dar "memória" aos nossos componentes com o hook `useState`, permitindo-lhes gerir dados que mudam ao longo do tempo (como um botão de "favorito" que pode estar ligado ou desligado).