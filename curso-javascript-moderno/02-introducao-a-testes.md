# Lição 9.2: Introdução a Testes: O "Porquê" e o "Como" com Jest

!Segurança

Escrever código que funciona é ótimo. Escrever código que **continua** a funcionar depois de fazeres alterações ou adicionares novas funcionalidades é o que te torna um developer profissional. Como garantimos isso? Com **testes automáticos**.

**Analogia:** Um teste é o teu segurança pessoal para o código. Antes de uma nova funcionalidade entrar na "área VIP" (o teu código principal), o segurança (o teste) verifica-a de cima a baixo para garantir que ela se comporta como esperado e não vai causar problemas.

## Porquê Testar? (A Rede de Segurança)

1.  **Confiança para Mudar (Refatorar):** Queres melhorar o nome de uma variável ou a lógica de uma função? Com testes, podes fazer essas alterações e, se os testes continuarem a passar, tens uma grande confiança de que não partiste nada.

2.  **Prevenção de Regressões:** Uma "regressão" é quando uma alteração numa parte do código quebra, inesperadamente, outra parte que antes funcionava. Os testes apanham estas regressões automaticamente.

3.  **Documentação Viva:** Um bom teste descreve exatamente o que uma função deve fazer com determinados inputs. Serve como documentação que nunca fica desatualizada.

4.  **Melhor Design de Código:** Se uma função é difícil de testar, é muitas vezes um sinal de que ela está a fazer demasiadas coisas. Testar incentiva-te a escrever funções mais pequenas, focadas e modulares.

## O que é Jest?

**Jest** é um *framework* de testes de JavaScript criado pelo Facebook. É extremamente popular porque é "zero-configuração": vem com tudo o que precisas para começar a testar de imediato.

-   É um **Test Runner**: encontra e executa os teus testes.
-   Tem uma **Assertion Library**: permite-te verificar se os resultados são os esperados.
-   Tem ferramentas para **Mocking**: permite-te simular partes do teu código.

## A Anatomia de um Teste em Jest

Um ficheiro de teste em Jest (geralmente com o nome `*.test.js`) é composto por algumas funções principais:

```javascript
// describe: Agrupa um conjunto de testes relacionados. É o "capítulo" do teu livro de testes.
describe('função somar', () => {

  // it (ou test): Descreve um caso de teste específico. O nome deve ser uma frase clara.
  it('deve somar dois números positivos corretamente', () => {
    
    // A estrutura de um teste é "Arrange, Act, Assert" (AAA)
    
    // 1. Arrange (Arranjar): Prepara os dados e condições para o teste.
    const a = 2;
    const b = 3;

    // 2. Act (Agir): Executa o código que queres testar.
    const resultado = somar(a, b);

    // 3. Assert (Afirmar): Verifica se o resultado é o esperado.
    expect(resultado).toBe(5);
  });

  it('deve lidar com números negativos', () => {
    expect(somar(-1, -1)).toBe(-2);
  });
});
```

### `expect` e os `matchers`

-   `expect(valor)`: Envolve o valor que recebeste da tua função. Diz "Eu espero que este valor...".
-   `.toBe(valorEsperado)`: É um **matcher**. Completa a frase: "...seja exatamente este outro valor".

Existem dezenas de *matchers* em Jest:
-   `.toEqual(objeto)`: para comparar objetos ou arrays.
-   `.not.toBe(valor)`: para verificar se não é igual.
-   `.toBeNull()`: para verificar se é nulo.
-   ... e muitos mais!

Na próxima lição, vamos instalar o Jest no nosso projeto `boleia-js` e escrever o nosso primeiro teste real para as nossas funções de cálculo.