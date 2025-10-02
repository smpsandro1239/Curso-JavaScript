# Lição 8.2: Módulos ES6: `export` e `import`

!Tupperware

Já percebemos que precisamos de "tupperwares" para o nosso código. Agora, como é que pomos e tiramos coisas deles? O JavaScript moderno (ES6+) dá-nos duas palavras-chave para gerir isto: `export` e `import`.

**Analogia:**
-   `export`: É a etiqueta que pões no teu *tupperware*. Diz "Isto é frango com caril" e torna-o disponível para ser "comido".
-   `import`: É o ato de ires ao frigorífico, leres as etiquetas e tirares o *tupperware* específico que queres para o teu almoço.

## `export`: Partilhar o nosso Código

Existem duas formas principais de exportar código de um módulo (um ficheiro `.js`).

### 1. Exports Nomeados (Named Exports)

Podes exportar múltiplas variáveis ou funções de um único ficheiro, cada uma com o seu nome. Esta é a forma mais comum e explícita.

Vamos criar um módulo para os nossos cálculos de boleias.

**`utils/calculos.js`**
```javascript
// Exportamos a constante diretamente na sua declaração
export const PRECO_GASOLINA_POR_LITRO = 1.80;

// Exportamos a função diretamente na sua declaração
export function calcularCustoViagem(distanciaKm, consumoPor100Km) {
  const litrosNecessarios = (distanciaKm / 100) * consumoPor100Km;
  return litrosNecessarios * PRECO_GASOLINA_POR_LITRO;
}

// Esta função não é exportada, por isso é privada deste módulo.
// Ninguém de fora consegue chamá-la.
function logInterno(mensagem) {
  console.log(`[LOG INTERNO] ${mensagem}`);
}
```

### 2. Export por Defeito (Default Export)

Cada módulo pode ter **um (e apenas um)** *export default*. É usado para a "coisa principal" que o módulo exporta.

**`utils/formatacao.js`**
```javascript
export default function formatarMoeda(valor) {
  return `${valor.toFixed(2)}€`;
}
```

## `import`: Usar o Código Partilhado

Agora, no nosso ficheiro principal, podemos importar e usar estas ferramentas.

**`main.js`**
```javascript
// Importar exports nomeados: usamos chavetas {} e os nomes exatos.
import { PRECO_GASOLINA_POR_LITRO, calcularCustoViagem } from './utils/calculos.js';

// Importar um export default: podemos dar-lhe o nome que quisermos.
import formatadorDePreco from './utils/formatacao.js';

const distanciaViagem = 150; // km
const consumoCarro = 7.5; // L/100km

const custoTotal = calcularCustoViagem(distanciaViagem, consumoCarro);

console.log(`O custo da viagem é: ${formatadorDePreco(custoTotal)}`);
console.log(`Cálculo feito com gasolina a ${PRECO_GASOLINA_POR_LITRO}€/L.`);
```

## Como Usar Módulos no Browser

Para que o browser entenda esta sintaxe de `import`/`export`, temos de lhe dar uma pequena dica no nosso ficheiro HTML. O nosso `<script>` principal precisa de ter o atributo `type="module"`.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Boleia App</title>
    <!-- O 'defer' já não é estritamente necessário, pois os módulos são 'deferred' por defeito,
         mas é boa prática mantê-lo. -->
    <script type="module" src="main.js" defer></script>
  </head>
  <body>
    <h1>Calculadora de Boleias</h1>
  </body>
</html>
```

Ao usar `type="module"`, o browser sabe que pode encontrar `import` e `export` nos ficheiros e vai tratar de os carregar corretamente.

Na próxima lição, vamos ver como podemos importar módulos que não fomos nós a escrever, mas sim módulos feitos pela comunidade e disponíveis num "supermercado de código" gigante chamado NPM.