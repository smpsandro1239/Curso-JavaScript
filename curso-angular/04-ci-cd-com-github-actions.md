# Lição 9.4: CI/CD com GitHub Actions: O Robô que Testa por Ti

!Robô

Correr `npm test` no nosso computador é ótimo, mas como garantimos que o código de toda a equipa funciona em conjunto? E como evitamos que alguém envie código "partido" para o ramo principal do nosso repositório?

A resposta é **CI/CD (Continuous Integration / Continuous Deployment)**.

**Analogia:** O teu segurança pessoal (Jest) é bom, mas agora vais contratar uma equipa de segurança para o teu evento (o teu repositório). Esta equipa, os **GitHub Actions**, vai verificar automaticamente a "pulseira" de cada "convidado" (cada `commit`) que tenta entrar na "área VIP" (o ramo `main`).

## O que é Integração Contínua (CI)?

**Integração Contínua** é a prática de automatizar a integração de alterações de código de múltiplos contribuidores num único projeto de software. O "coração" da CI é um processo automatizado que:
1.  Deteta que novo código foi enviado (`git push`).
2.  Cria um ambiente limpo numa máquina virtual.
3.  Descarrega o código.
4.  Instala as dependências (`npm install`).
5.  **Corre os testes (`npm test`)**.
6.  Reporta o sucesso ou a falha.

Isto garante que o código no ramo principal está sempre funcional.

## GitHub Actions: O Nosso Robô de CI

O GitHub oferece uma ferramenta de CI/CD fantástica e gratuita para projetos públicos, chamada **GitHub Actions**. Configuramos a nossa automação criando ficheiros de texto especiais (em formato YAML) numa pasta `.github/workflows`.

### Passo 1: Criar a Estrutura de Pastas

Na raiz do teu projeto `boleia-js`, cria a seguinte estrutura de pastas:

```
.github/
└── workflows/
```

### Passo 2: Criar o Ficheiro de Workflow

Dentro da pasta `workflows`, cria um novo ficheiro chamado `ci.yml`. O nome pode ser qualquer um, mas `ci.yml` (ou `main.yml`) é uma convenção comum.

Cola o seguinte conteúdo no teu ficheiro `ci.yml`:

```yaml
# Nome do nosso workflow, que aparecerá no GitHub
name: CI de Testes

# Evento: Este workflow corre sempre que houver um 'push'
# para os ramos 'main' ou 'develop', ou numa 'pull_request' para 'main'.
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

# Trabalhos (Jobs): Lista de trabalhos a executar.
jobs:
  # Nome do nosso trabalho (pode ser qualquer nome)
  build-and-test:
    # Máquina virtual onde o trabalho vai correr
    runs-on: ubuntu-latest

    # Passos (Steps): A sequência de tarefas a executar
    steps:
      # 1. Faz o checkout do teu código para a máquina virtual
      - name: Checkout do código
        uses: actions/checkout@v4

      # 2. Configura o ambiente Node.js
      - name: Setup do Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20' # Usa uma versão LTS do Node

      # 3. Instala as dependências do projeto
      - name: Instalar dependências
        run: npm install

      # 4. Corre os testes
      - name: Correr os testes
        run: npm test
```

### Passo 3: Fazer Push e Ver a Magia

1.  Faz `add`, `commit` e `push` destes novos ficheiros para o teu repositório no GitHub.
2.  Vai à página do teu repositório e clica no separador **"Actions"**.
3.  Vais ver o teu workflow "CI de Testes" a correr! Podes clicar nele para ver os detalhes de cada passo. Se tudo correr bem, verás um visto verde.

### Passo 4: O Badge de Status

Para mostrar ao mundo que o teu código é de alta qualidade, podes adicionar um "badge" de status ao teu `README.md`.
1.  No separador "Actions", clica no teu workflow na lista à esquerda.
2.  Clica no botão "..." no canto superior direito e seleciona "Create status badge".
3.  Copia o Markdown do badge e cola-o no topo do teu `README.md` do projeto.

Parabéns! Agora tens um pipeline de CI/CD profissional a proteger o teu projeto.