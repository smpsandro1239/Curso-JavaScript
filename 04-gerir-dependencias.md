# Lição 8.4: Gerir Dependências com `package.json`

!Carrinho de Compras

Temos o nosso projeto inicializado e o `package.json` a postos. Agora, vamos fazer a nossa primeira compra no "supermercado" NPM.

**Analogia:** Já tens o teu carrinho de compras (`package.json`). Agora vais ao corredor dos molhos, escolhes o teu frasco de caril e metes no carrinho.

## `npm install`: Fazer Compras

O comando para instalar um pacote é `npm install`. Vamos instalar um pacote muito útil chamado `date-fns`. É uma biblioteca moderna e leve para manipular e formatar datas.

1.  No teu terminal, dentro da pasta do projeto `boleia-js`, corre o comando:
    ```sh
    npm install date-fns
    ```
2.  Espera um pouco enquanto o NPM descarrega o pacote e as suas próprias dependências.

## O que Aconteceu? Três Coisas Mágicas

Depois de correres o `npm install`, vais reparar em três mudanças importantes no teu projeto:

### 1. A Pasta `node_modules`

Apareceu uma nova pasta gigante chamada `node_modules`.

**Analogia:** Esta pasta é a tua despensa. O NPM foi ao supermercado e não trouxe só o teu frasco de caril (`date-fns`); trouxe também todos os ingredientes que o fabricante usou para fazer esse molho.

A pasta `node_modules` contém o código de todos os pacotes que instalaste. **NUNCA** deves alterar o código dentro desta pasta manualmente. E, muito importante, **NUNCA** deves enviar esta pasta para o GitHub. O nosso ficheiro `.gitignore` já está configurado para a ignorar.

### 2. O Ficheiro `package.json` foi Atualizado

Se abrires o teu `package.json`, vais ver uma nova secção:

```json
"dependencies": {
  "date-fns": "^3.6.0"
}
```

O NPM registou a tua "compra". Agora, qualquer pessoa que clone o teu projeto pode simplesmente correr `npm install` (sem mais nada) e o NPM vai ler esta lista e instalar exatamente as mesmas dependências.

### 3. O Ficheiro `package-lock.json`

Apareceu também um novo ficheiro, `package-lock.json`.

**Analogia:** Se o `package.json` é a tua lista de compras ("molho de caril"), o `package-lock.json` é o talão detalhado da caixa. Ele diz: "compraste o molho de caril da marca X, lote Y, com validade Z, e os seus ingredientes eram da marca A, B, C...".

Este ficheiro garante que, independentemente de quando ou onde o `npm install` é corrido, serão instaladas as **versões exatas** de cada pacote. Isto é crucial para evitar que uma atualização de um pacote parta a tua aplicação (o famoso "na minha máquina funciona!").

## Usar o Pacote Instalado

Agora que o `date-fns` está na nossa "despensa" (`node_modules`), podemos importá-lo e usá-lo no nosso código, tal como fazemos com os nossos próprios módulos.

Vamos atualizar o `main.js` para mostrar a data da viagem.

```javascript
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';

// ... o resto do nosso código ...

const dataDaViagem = new Date(); // Pega na data e hora atuais
const dataFormatada = format(dataDaViagem, "eeee, dd 'de' MMMM 'de' yyyy", { locale: pt });

console.log(`Relatório de viagem para ${dataFormatada}:`);
// ...
```

Repara como importamos a função `format` diretamente do pacote `date-fns`. Não precisamos de especificar o caminho completo para `node_modules`; o Node.js sabe procurar lá.

---

**Módulo 8 Concluído!** 🚀

Agora sabes organizar o teu código como um profissional:
-   Dividir o código em **módulos** com `export` e `import`.
-   Inicializar um projeto com `npm init`.
-   Gerir dependências externas com `npm install` e o `package.json`.

Estás pronto para o próximo nível, onde vamos começar a usar ferramentas de *build* e a focar-nos em frameworks modernos.