# Lição 11.5: Ligar o Frontend ao Backend

!Ligação

Temos um cliente (React app) e uma cozinha (Express API). Agora, como é que o empregado de mesa (o pedido `fetch`) consegue ir da mesa do cliente à cozinha? Por defeito, ele não consegue, por uma razão de segurança dos browsers chamada **Same-Origin Policy** (Política da Mesma Origem).

**Analogia:** A tua aplicação React a correr em `http://localhost:5173` é uma "casa". O teu backend a correr em `http://localhost:4000` é *outra* "casa". Por segurança, o browser não permite que uma casa faça pedidos a outra, a menos que a casa de destino dê permissão explícita.

## CORS: O Porteiro que dá Permissão

**CORS (Cross-Origin Resource Sharing)** é o mecanismo que permite ao nosso servidor dizer ao browser: "Está tudo bem, eu confio em pedidos que vêm daquela outra casa".

No Express, fazer isto é muito simples com o pacote `cors`.

### Passo 1: Instalar e Usar o `cors` no Backend

1.  No terminal, dentro da pasta `my-festival-backend`, instala o pacote:
    ```sh
    npm install cors
    ```
2.  No teu `server.js`, importa e usa-o como um *middleware*. O `app.use(cors())` deve vir antes das tuas rotas.

**`server.js` (Atualizado)**
```javascript
import express from 'express';
import cors from 'cors'; // Importar
// ... outros imports

const app = express();

// --- Middlewares ---
app.use(cors()); // Permite pedidos de outras origens
app.use(express.json());

// ... resto do código ...
```

É só isto! O nosso backend agora aceita pedidos do nosso frontend.

## Passo 2: Ir Buscar os Dados no Frontend (React)

Agora, vamos modificar a nossa aplicação React para, em vez de usar um array `festivaisData` fixo, ir buscar os dados à nossa API.

Para fazer um pedido quando o componente é montado pela primeira vez, usamos um novo hook do React: `useEffect`.

### O Hook `useEffect`

O `useEffect` permite-nos executar "efeitos secundários" (*side effects*) nos nossos componentes. Pedidos a APIs, subscrições, ou manipulação manual do DOM são exemplos de efeitos secundários.

A sua sintaxe é: `useEffect(funcaoCallback, [arrayDeDependencias]);`
-   `funcaoCallback`: A função que contém a lógica do efeito.
-   `arrayDeDependencias`: Um array que diz ao React quando deve re-executar o efeito. Se o deixarmos **vazio (`[]`)**, o efeito só corre **uma vez**, quando o componente é montado. Perfeito para ir buscar dados iniciais!

### Passo 3: Refatorar o `App.jsx`

Vamos alterar o nosso `App.jsx` para usar `useEffect` e `fetch`.

**`src/App.jsx` (Atualizado)**
```jsx
import { useState, useEffect } from 'react'; // Importar useEffect
import FestivalCard from './components/FestivalCard';
// ... outros imports

function App() {
  // O estado agora começa como um array vazio.
  const [festivais, setFestivais] = useState([]);
  const [favoritos, setFavoritos] = useState([]);

  // useEffect para ir buscar os dados quando o componente monta
  useEffect(() => {
    async function fetchFestivais() {
      try {
        // Faz o pedido à nossa API backend!
        const response = await fetch('http://localhost:4000/api/festivais'); // Assumindo que criaste esta rota
        const data = await response.json();
        setFestivais(data); // Atualiza o estado com os dados da API
      } catch (error) {
        console.error("Erro ao buscar festivais:", error);
      }
    }

    fetchFestivais();
  }, []); // O array vazio [] garante que isto só corre uma vez.

  // ... a função handleToggleFavorito continua igual ...

  return (
    <div className="app-container">
      {/* ... Header ... */}
      <div className="festivals-list">
        {/* Mapeamos sobre o estado 'festivais' que vem da API */}
        {festivais.map((festival) => (
          <FestivalCard
            key={festival._id} // MongoDB usa _id em vez de id
            festival={festival}
            isFavorito={favoritos.includes(festival._id)}
            onToggleFavorito={handleToggleFavorito}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
```

---

**Módulo 11 Concluído!** 🏆

Acabaste de construir uma aplicação Full-Stack! Agora sabes como:
-   Criar um servidor **Node.js** com **Express**.
-   Modelar e interagir com uma base de dados **MongoDB** usando **Mongoose**.
-   Construir uma **API REST** com rotas **CRUD**.
-   Lidar com **CORS** e ligar uma aplicação **React** ao teu próprio backend.

No módulo final, vamos pegar em tudo isto e publicá-lo na internet.