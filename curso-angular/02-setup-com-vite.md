# Lição 10.2: Setup com Vite: O teu Primeiro `create-react-app` Moderno

!Vite

Para começar a construir com React, precisamos de um ambiente de desenvolvimento. Este ambiente inclui:
-   Um servidor de desenvolvimento local para vermos as nossas alterações em tempo real.
-   Ferramentas que convertem o nosso código JSX em JavaScript que o browser entende.
-   Otimizações para quando quisermos "construir" a nossa aplicação para produção.

Antigamente, a ferramenta oficial era o `create-react-app`. Hoje, a comunidade e a própria equipa do React recomendam ferramentas mais rápidas e modernas, sendo a mais popular o **Vite** (pronuncia-se "vit", como em "convite").

**Analogia:** O Vite é como um motor de Fórmula 1 para o teu carro de Lego. Ele é incrivelmente rápido a arrancar e a mostrar as tuas alterações, tornando a experiência de desenvolvimento muito mais fluida.

## Criar um Projeto com Vite

Vamos criar o nosso projeto "MyFestival".

1.  Abre o teu terminal numa pasta onde guardas os teus projetos (ex: `Documentos/Projetos`).
2.  Corre o seguinte comando. Este comando vai descarregar e executar o script de criação do Vite.
    ```sh
    npm create vite@latest
    ```
3.  O Vite vai fazer-te algumas perguntas:
    -   **Project name:** Escreve `my-festival` e prime Enter.
    -   **Select a framework:** Usa as setas do teclado para navegar até **React** e prime Enter.
    -   **Select a variant:** Navega até **JavaScript** e prime Enter. (TypeScript é uma opção mais avançada que veremos mais tarde).

4.  O Vite vai criar uma nova pasta `my-festival` com todos os ficheiros necessários. Agora, segue as instruções que ele te dá no terminal:
    ```sh
    # Entra na pasta do projeto
    cd my-festival

    # Instala todas as dependências do projeto (o React e outras ferramentas)
    npm install

    # Arranca o servidor de desenvolvimento
    npm run dev
    ```

5.  O teu terminal vai mostrar um endereço local, normalmente `http://localhost:5173/`. Abre este endereço no teu browser.

Parabéns! Tens a tua primeira aplicação React a correr! Vais ver uma página com o logo do Vite e do React e um contador.

## A Estrutura de um Projeto Vite

Abre a pasta `my-festival` no VS Code. As pastas e ficheiros mais importantes são:

-   **`index.html`**: Sim, ainda há um `index.html`! Mas repara que ele é muito simples. Tem apenas um `<div id="root"></div>`. A nossa aplicação React inteira será "injetada" dentro desta div.

-   **`src/`**: A pasta "source" (código-fonte). É aqui que vamos passar 99% do nosso tempo.
    -   **`main.jsx`**: Este é o ponto de entrada do nosso JavaScript. É ele que encontra a `<div id="root">` e diz ao React para renderizar a nossa aplicação lá dentro.
    -   **`App.jsx`**: Este é o nosso primeiro componente React! É o componente principal da nossa aplicação.
    -   **`App.css`** e **`index.css`**: Ficheiros de estilo para os nossos componentes.

-   **`package.json`**: Tal como nos nossos projetos Node.js, este ficheiro lista as nossas dependências (`react`, `react-dom`) e os nossos scripts (`dev`, `build`).

### O que é `.jsx`?

Repara que os ficheiros têm a extensão `.jsx`. Isto indica que o ficheiro contém uma sintaxe especial chamada **JSX**, que nos permite escrever "HTML" dentro do nosso JavaScript. É o que vamos explorar em detalhe na próxima lição.

Podes agora parar o servidor de desenvolvimento no terminal premindo **Ctrl+C**.

Na próxima lição, vamos abrir o `App.jsx`, apagar o conteúdo de exemplo e começar a escrever o nosso próprio JSX para entender como ele funciona.