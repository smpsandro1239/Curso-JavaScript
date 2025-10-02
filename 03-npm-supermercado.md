# Lição 8.3: NPM – O Supermercado do Código

!Supermercado

Já sabemos como organizar os nossos próprios "tupperwares" (módulos). Mas e se precisarmos de um ingrediente que não sabemos fazer, como molho de caril? Em vez de aprendermos a receita do zero, podemos simplesmente ir ao supermercado e comprar um frasco já feito.

**NPM (Node Package Manager)** é o maior supermercado de código do mundo. É um registo online com milhões de "frascos de molho" (chamados **pacotes** ou **bibliotecas**) que podemos descarregar e usar nos nossos projetos.

**Analogia:** O NPM é o Pingo Doce Online do JavaScript. Queres uma função para formatar datas de forma complexa? Há um pacote para isso. Queres criar gráficos interativos? Há um pacote para isso.

## O que é um Projeto Node.js?

Para usar o NPM, precisamos de transformar a nossa pasta de projeto num "projeto Node.js" oficial. Isto não significa que o código só vai correr em servidores; significa apenas que vamos usar o ecossistema do Node.js para gerir as nossas ferramentas e dependências.

### `npm init`: Começar um Projeto

O primeiro passo é "inicializar" o projeto.

1.  Abre o teu terminal **dentro da pasta do teu projeto** (ex: `cd projectos/boleia-js`).
2.  Corre o comando:
    ```sh
    npm init
    ```
3.  O NPM vai fazer-te uma série de perguntas (nome do pacote, versão, descrição, etc.). Por agora, podes simplesmente carregar em **Enter** para aceitar os valores por defeito para todas elas.
4.  No final, ele pergunta "Is this OK?". Escreve `yes` e prime Enter.

**Atalho:** Para aceitar todas as opções por defeito sem responder às perguntas, podes correr `npm init -y`.

## O Ficheiro `package.json`

O que é que o `npm init` fez? Ele criou um novo ficheiro no teu projeto chamado `package.json`.

Este ficheiro é a "certidão de nascimento" do teu projeto. É um ficheiro de configuração em formato JSON que contém metadados importantes:
-   O nome do projeto.
-   A versão.
-   O autor.
-   E, o mais importante, uma lista de todas as "compras" (dependências) que fizeste no "supermercado" NPM.

```json
// Exemplo de um package.json simples
{
  "name": "boleia-js",
  "version": "1.0.0",
  "description": "",
  "main": "main.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "",
  "license": "ISC"
}
```

Este ficheiro é crucial. É ele que permite que outro developer descarregue o teu projeto e instale exatamente as mesmas dependências que tu usaste, garantindo que o projeto funciona em qualquer máquina.

Na próxima lição, vamos finalmente fazer as nossas primeiras compras! Vamos aprender a usar o comando `npm install` para descarregar um pacote externo e usá-lo no nosso projeto `boleia-js`.