# Lição 1.3: O Primeiro "Olá Mundo" – Configurar o Repositório

![Publicando a Story](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2N4a2N5c3JqY254b250b294c251b294c251b294c251b294/3oKIPsH2k5m9pN2o5G/giphy.gif)

Temos as ferramentas, temos o "estúdio". Agora falta criar e publicar o nosso primeiro conteúdo. Esta lição é o equivalente a publicares a tua primeira *Story* no Instagram. Vamos criar um projeto, fazer uma pequena alteração e partilhá-lo com o mundo.

## Passo 1: GitHub – A nossa Rede Social para Código

O **GitHub** é a plataforma onde vais guardar os teus projetos.

**Analogia:** Pensa no GitHub como o teu perfil do Instagram, mas em vez de fotos e vídeos, publicas projetos de código. É o teu portfólio, o teu currículo e o local onde colaboras com outros developers.

Se ainda não tens uma conta, cria uma agora:
1.  Vai a [github.com](https://github.com).
2.  Clica em "Sign up" e segue os passos. Escolhe um nome de utilizador que soe profissional (o teu nome ou uma variação é uma boa aposta).

## Passo 2: Criar o nosso Primeiro "Post" (Repositório)

Um "repositório" (ou "repo") é simplesmente uma pasta para o teu projeto.

1.  No canto superior direito do GitHub, clica no ícone `+` e seleciona **"New repository"**.
2.  **Repository name:** `ola-mundo` (usa letras minúsculas, sem espaços).
3.  **Description:** "O meu primeiro projeto no curso de JavaScript!" (opcional, mas boa prática).
4.  Seleciona **Public**. Assim, todos podem ver o teu trabalho (ótimo para o portfólio).
5.  **Marca a caixa** ✅ **"Add a README file"**. Este é o ficheiro de apresentação do teu projeto.
6.  **Clica em "Add .gitignore"** e, na caixa de pesquisa, escreve e seleciona **"Node"**. Isto vai ignorar ficheiros desnecessários.
7.  **Clica em "Choose a license"** e seleciona **"MIT License"**. Isto diz aos outros como podem usar o teu código.
8.  Clica em **"Create repository"**.

Parabéns, o teu primeiro repositório está criado no GitHub!

## Passo 3: "Descarregar o Álbum" para o Computador (Clonar)

Agora, precisamos de uma cópia deste projeto no nosso computador para podermos trabalhar nele. A isto chama-se "clonar".

1.  Na página do teu repositório, clica no botão verde **`< > Code`**.
2.  Verifica que o separador **HTTPS** está selecionado e copia o URL (clica no ícone de copiar).
3.  Abre o teu **terminal**.
4.  Navega para uma pasta onde queres guardar os teus projetos (ex: `Documentos/Projetos`). Podes usar o comando `cd` (change directory) para navegar.
5.  Escreve o comando `git clone` seguido do URL que copiaste e prime Enter:
    ```sh
    git clone https://github.com/TEU-NOME-DE-UTILIZADOR/ola-mundo.git
    ```
6.  Agora, entra na pasta que acabaste de criar:
    ```sh
    cd ola-mundo
    ```
7.  Para abrir o projeto no VS Code, escreve:
    ```sh
    code .
    ```
    (O `.` significa "a pasta atual").

## Passo 4: Editar a nossa "Story" (Fazer uma Alteração)

Com o projeto aberto no VS Code, vais ver os ficheiros que o GitHub criou: `README.md`, `LICENSE` e `.gitignore`.

1.  Clica no ficheiro `README.md`.
2.  Adiciona uma nova linha de texto. Pode ser qualquer coisa:
    `## O meu primeiro commit!`
    `Estou a aprender a usar Git e GitHub. É mais fixe do que eu pensava!`
3.  Guarda o ficheiro (Ctrl+S ou Cmd+S).

## Passo 5: Publicar a "Story" (O Ciclo do Git)

Fizeste uma alteração. Agora, como é que a envias de volta para o GitHub? Usando o ciclo de 3 passos do Git.

**Analogia:**
-   `git add`: Escolher as fotos/vídeos que queres incluir na tua Story.
-   `git commit`: Escrever a legenda e guardar a Story como um rascunho.
-   `git push`: Carregar no botão "Publicar" e enviar para os teus seguidores.

Vamos fazer isto no terminal (dentro da pasta `ola-mundo`):

1.  **Adiciona os ficheiros alterados à "staging area"**:
    ```sh
    # O ponto (.) significa "todos os ficheiros alterados nesta pasta"
    git add .
    ```
2.  **Cria um "snapshot" (commit) com uma mensagem descritiva**:
    A mensagem deve ser clara e seguir um padrão (commits semânticos). `docs:` significa que alterámos documentação.
    ```sh
    git commit -m "docs: Atualiza README com mensagem de boas-vindas"
    ```
3.  **Envia as tuas alterações (commits) para o GitHub**:
    ```sh
    git push
    ```

## Passo 6: Ver a Magia Acontecer

Volta à página do teu repositório `ola-mundo` no browser e faz refresh (F5).

Vais ver que o teu `README.md` foi atualizado com o texto que escreveste. A tua alteração está agora online, guardada e visível para o mundo!

---

**Missão Cumprida!** 🏆

Acabaste de completar o ciclo de trabalho mais fundamental de um developer. Repetirás estes passos milhares de vezes na tua carreira. Agora estás oficialmente pronto para começar a escrever código a sério.

Partilha o link do teu repositório `ola-mundo` no Discord do curso para receberes feedback!