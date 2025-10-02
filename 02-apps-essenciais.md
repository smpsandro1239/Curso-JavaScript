# Lição 1.2: As Apps Essenciais – Instalação do Ambiente

![Instalando Apps](https://media.giphy.com/media/3o7TKSjRrfIPjeiVyE/giphy.gif)

Ok, já percebemos o que é programar. Agora, vamos à parte prática: instalar as "apps" essenciais no nosso computador para podermos começar a criar. Pensa nisto como pegar num telemóvel novo e instalar o WhatsApp, o Instagram e uma app para editar fotos. Sem elas, o telemóvel é só um pisa-papéis caro.

## O Terminal: A nossa "Linha de Comandos"

Antes de mais, vais precisar de conhecer o teu novo melhor amigo: o **terminal** (ou **linha de comandos**).

- **No Windows:** Chama-se **PowerShell** ou **CMD**. Podes encontrá-lo pesquisando no Menu Iniciar.
- **No macOS/Linux:** Chama-se **Terminal**.

**Analogia:** O terminal é como a barra de pesquisa universal do teu telemóvel, mas em modo *pro*. Em vez de clicares em ícones, dás ordens diretas ao computador escrevendo comandos. É super rápido e poderoso quando te habituas.

---

## 1. Node.js: O "Motor" do nosso JavaScript

**Analogia:** O Node.js é como o sistema operativo (Android/iOS) do teu telemóvel. Não o vês diretamente, mas é ele que permite que as apps corram.

**O que é?** É um ambiente que nos permite executar código JavaScript fora de um browser. É essencial para o desenvolvimento moderno, desde criar servidores a automatizar tarefas. Ao instalares o Node.js, também instalas o **NPM** (*Node Package Manager*), que é a "App Store" para pacotes de código.

**Como instalar:**

1.  Vai a [nodejs.org](https://nodejs.org/).
2.  Descarrega a versão **LTS** (Long Term Support). Esta é a versão estável e recomendada, como se fosse a versão oficial do software, sem bugs inesperados.
3.  Executa o instalador e segue os passos (podes deixar todas as opções por defeito).

**Verificação:**
Abre um **novo** terminal e escreve os seguintes comandos, um de cada vez, carregando em Enter depois de cada um:

```sh
# Verifica a versão do Node.js
node -v

# Verifica a versão do NPM
npm -v
```

Se aparecerem números de versão (ex: `v20.11.0`), está tudo a funcionar!

---

## 2. Visual Studio Code (VS Code): O nosso "Estúdio Criativo"

**Analogia:** O VS Code é a tua app de edição de vídeo e fotos, como o CapCut ou o Lightroom. É aqui que vais criar e dar estilo ao teu conteúdo (o código).

**O que é?** É um editor de código fonte moderno, gratuito e super popular. Ajuda-te a escrever código mais depressa com cores, sugestões automáticas e milhares de extensões.

**Como instalar:**

1.  Vai a code.visualstudio.com.
2.  Descarrega e instala a versão para o teu sistema operativo.

**Extensões recomendadas (o nosso "pack de filtros"):**
Dentro do VS Code, vai ao ícone de Extensões (parece umas peças de Lego) e instala:
- `Prettier - Code formatter`: Para manter o teu código sempre arrumado e formatado.
- `Live Server`: Para veres as tuas páginas web a serem atualizadas em tempo real no browser.
- `vscode-icons`: Para teres ícones bonitos para cada tipo de ficheiro.

---

## 3. Git: A nossa "Máquina do Tempo" e "Backup na Cloud"

**Analogia:** O Git é como o Google Photos ou o iCloud para o teu código. Guarda "snapshots" (fotos) do teu progresso. Se fizeres asneira, podes voltar a uma versão anterior. Também é o que te permite partilhar o teu "álbum" (projeto) com outros developers.

**O que é?** É um sistema de controlo de versões, a ferramenta standard da indústria para gerir o histórico de um projeto de software.

**Como instalar:**

1.  Vai a git-scm.com/downloads.
2.  Descarrega e executa o instalador. A instalação pode parecer assustadora com tantas opções, mas por agora podes simplesmente clicar em "Next" em todos os passos, aceitando as opções por defeito.

**Verificação:**
Abre um novo terminal e escreve:

```sh
git --version
```

Se aparecer algo como `git version 2.43.0`, estás pronto!

---

**Parabéns!** O teu computador está agora equipado com o mesmo *setup* que os developers profissionais usam todos os dias. Estás pronto para a próxima lição: criar o teu primeiro projeto e publicá-lo no GitHub.