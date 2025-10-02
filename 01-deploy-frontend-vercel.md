# Lição 12.1: Deploy do Frontend: O Palco Principal com Vercel

!Vercel

A nossa aplicação React está a funcionar lindamente em `localhost`. Agora, vamos partilhá-la com o mundo. Para fazer o *deploy* de aplicações frontend modernas (como React, Vue, Svelte, etc.), uma das melhores e mais fáceis plataformas é a **Vercel**.

**Analogia:** A Vercel é o promotor de eventos que se especializa em bandas de um só músico ou pequenas bandas de rock (sites estáticos e frontends Jamstack). Eles tratam de tudo: dão-te um palco, ligam o som, e garantem que tudo funciona na perfeição com uma rapidez incrível. Eles são os criadores do Next.js, um framework React, por isso a integração é perfeita.

## Pré-requisitos

1.  O teu projeto (`my-festival`) tem de estar num repositório no **GitHub**.
2.  Precisas de uma conta na Vercel.

## Passo 1: Criar uma Conta na Vercel

1.  Vai a vercel.com.
2.  Clica em "Sign Up" e escolhe a opção **"Continue with GitHub"**.
3.  Autoriza a Vercel a aceder aos teus repositórios do GitHub. Isto é seguro e permite que a Vercel faça o deploy do teu código automaticamente.

## Passo 2: Importar e Fazer o Deploy do Projeto

A Vercel torna este processo incrivelmente simples.

1.  No teu *dashboard* da Vercel, clica em **"Add New... > Project"**.
2.  A Vercel vai mostrar uma lista dos teus repositórios do GitHub. Encontra o teu repositório `my-festival` e clica em **"Import"**.
3.  **Configurar o Projeto:**
    *   **Project Name:** A Vercel sugere um nome (ex: `my-festival`). Podes mantê-lo.
    *   **Framework Preset:** A Vercel é inteligente e deve detetar automaticamente que é um projeto **Vite**. Não precisas de mexer em nada aqui.
    *   **Build and Output Settings:** As configurações por defeito para um projeto Vite (`npm run build`, diretório de output `dist`) já estão corretas. Não precisas de alterar.

## Passo 3: Configurar Variáveis de Ambiente

A nossa aplicação React precisa de saber o endereço do nosso backend. Não devemos "hardcodar" `http://localhost:4000` no nosso código, porque em produção o endereço será outro.

A solução é usar **variáveis de ambiente**.

1.  No ecrã de configuração do projeto na Vercel, abre a secção **"Environment Variables"**.
2.  Vamos criar uma variável.
    *   **Name:** `VITE_API_URL` (Em projetos Vite, as variáveis de ambiente que queres expor ao frontend têm de começar com `VITE_`).
    *   **Value:** Por agora, podemos deixar isto em branco ou pôr um placeholder como `http://meu-backend.com`. Vamos preenchê-lo com o URL real do nosso backend na próxima lição.
3.  Clica em **"Add"**.

Agora, no nosso código React, podemos aceder a esta variável:

**`App.jsx` (Exemplo de como usar)**
```jsx
// Em vez de:
// const response = await fetch('http://localhost:4000/api/festivais');

// Usamos:
const apiUrl = import.meta.env.VITE_API_URL;
const response = await fetch(`${apiUrl}/api/festivais`);
```

Isto torna o nosso código flexível. Em desenvolvimento, ele pode apontar para `localhost`, e em produção, para o nosso servidor online.

## Passo 4: Deploy!

Clica no botão **"Deploy"**.

A Vercel vai agora fazer o seguinte:
1.  Clonar o teu repositório.
2.  Correr o comando `npm install`.
3.  Correr o comando `npm run build` para criar uma versão otimizada e estática da tua aplicação.
4.  Publicar os ficheiros resultantes na sua rede global (CDN).

Em menos de um minuto, vais ver uma mensagem de sucesso com confetes! A Vercel vai dar-te um link público (algo como `my-festival-xxxx.vercel.app`).

Clica no link. A tua aplicação React está agora **online**, acessível a qualquer pessoa no mundo!

(*Nota: Por agora, a lista de festivais não vai aparecer, porque ainda não fizemos o deploy do backend e não configurámos o URL da API corretamente, mas a aplicação em si já está a funcionar.*)

Na próxima lição, vamos fazer o mesmo para o nosso backend, usando um serviço chamado Render.