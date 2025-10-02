# Lição 9.3: Configurar Jest: O Nosso Primeiro Teste

!Ferramentas

Temos a teoria, temos o nosso ficheiro de teste à espera. Agora, vamos montar o nosso "posto de segurança" (Jest) para o projeto `boleia-js`.

## Passo 1: Instalar o Jest

O Jest é uma ferramenta que usamos durante o desenvolvimento, mas que não é necessária para a nossa aplicação final funcionar. A este tipo de pacote chamamos uma **dependência de desenvolvimento**.

Para a instalar, usamos a flag `--save-dev` ou `-D`.

1.  Abre o terminal na pasta do projeto `boleia-js`.
2.  Corre o comando:
    ```sh
    npm install --save-dev jest
    ```
3.  Se abrires o `package.json`, vais ver uma nova secção chamada `"devDependencies"` com o `jest` lá dentro.

## Passo 2: Configurar o Script de Teste

Queremos uma forma fácil de correr os nossos testes. Vamos adicionar um script ao `package.json`.

1.  Abre o `package.json`.
2.  Na secção `"scripts"`, substitui a linha `"test"` existente por:
    ```json
    "scripts": {
      "start": "node main.js",
      "test": "jest"
    },
    ```

Agora, sempre que correres `npm test` no terminal, o NPM vai executar o comando `jest`. O Jest, por sua vez, vai procurar por todos os ficheiros que terminem em `.test.js` (ou que estejam numa pasta `__tests__`) e executá-los.

## Passo 3: Correr e... Falhar (O Momento de Aprendizagem)

Vamos correr o nosso teste:
```sh
npm test
```

Vais deparar-te com um erro, provavelmente algo como `SyntaxError: Cannot use import statement outside a module`.

**O que aconteceu?** O nosso código usa a sintaxe de Módulos ES6 (`import`/`export`). O Node.js entende isto, mas o Jest, ao correr os testes no ambiente Node, precisa de uma pequena ajuda para processar esta sintaxe moderna corretamente.

## Passo 4: A Solução – Babel, o "Tradutor"

Para resolver isto, usamos um **transpilador** como o **Babel**.

**Analogia:** O Babel é um tradutor poliglota. Ele pega em código JavaScript moderno (com `import`, *arrow functions*, etc.) e "traduz" para uma versão mais antiga que qualquer ambiente (como a versão do Node que o Jest usa) consegue entender sem problemas.

Vamos instalar as ferramentas necessárias para o Babel funcionar com o Jest.

1.  No terminal, corre:
    ```sh
    npm install --save-dev babel-jest @babel/core @babel/preset-env
    ```

## Passo 5: Configurar o Babel

Agora, precisamos de dizer ao Babel como se deve comportar.

1.  Na raiz do teu projeto `boleia-js`, cria um novo ficheiro chamado `babel.config.json`.
2.  Cola o seguinte conteúdo nesse ficheiro:
    ```json
    {
      "presets": [
        ["@babel/preset-env", { "targets": { "node": "current" } }]
      ]
    }
    ```
    Isto diz ao Babel para usar o preset `@babel/preset-env`, que é um conjunto de regras inteligentes que transpila o nosso código para ser compatível com a versão atual do Node.js que estamos a usar.

## Passo 6: Correr e... Ter Sucesso!

Agora que o Jest está configurado para usar o Babel como tradutor, vamos tentar novamente.

1.  Completa o teu primeiro teste no ficheiro `__tests__/calculos.test.js` (vê o próximo passo).
2.  Corre o comando:
    ```sh
    npm test
    ```

Desta vez, deverás ver uma mensagem de sucesso a verde, a indicar que o teu teste passou!

Acabaste de configurar um ambiente de testes profissional. Na próxima lição, vamos levar isto mais longe e automatizar a execução destes testes sempre que enviares código para o GitHub.

---

### O Nosso Primeiro Teste Completo

Vamos preencher o `TODO` no nosso ficheiro de teste.

**`__tests__/calculos.test.js`**
```javascript
import { calcularCustoViagem } from '../utils/calculos.js';

describe('Módulo de Cálculos de Boleia', () => {
  test('deve calcular o custo total da viagem corretamente', () => {
    // Arrange
    const distancia = 100;
    const consumo = 8;
    // PRECO_GASOLINA_POR_LITRO é 1.80

    // Act
    const resultado = calcularCustoViagem(distancia, consumo);

    // Assert
    // (100 / 100) * 8 * 1.80 = 14.4
    expect(resultado).toBe(14.4);
  });
});
```