# Lição 7.4: `fetch` & JSON: Pedir e Entender os Dados

!API

Chegámos à última peça do puzzle. Já sabemos *como* pedir dados, mas *o que* estamos a pedir e *em que formato* vêm eles?

## O que é uma API?

**API** significa *Application Programming Interface* (Interface de Programação de Aplicações).

**Analogia:** Uma API é o menu de um restaurante.
-   O menu diz-te o que podes pedir (os **endpoints** ou URLs).
-   Diz-te que ingredientes tens de fornecer (os **parâmetros**, como o ID de uma cidade).
-   Garante que vais receber um prato específico (a **resposta**), sem precisares de saber como a cozinha funciona.

Quando usamos `fetch("https://api.ipma.pt/...")`, estamos a "fazer um pedido do menu" da API do IPMA. Nós não sabemos como os servidores deles funcionam, e não precisamos. A API é o contrato que nos permite comunicar.

## O que é JSON?

**JSON** significa *JavaScript Object Notation*. É o formato de texto mais comum para a troca de dados na web.

A boa notícia? A sintaxe do JSON é praticamente idêntica à dos objetos JavaScript que já conheces!

-   Os dados são pares de "chave": "valor".
-   As chaves são sempre strings, entre aspas duplas.
-   Os valores podem ser strings, números, booleanos, arrays ou outros objetos.

**Analogia:** O JSON é a língua que o empregado e a cozinha falam. É um idioma universalmente entendido no mundo das APIs.

Quando fazemos `response.json()`, estamos a dizer ao JavaScript: "pega neste texto em formato JSON que o servidor enviou e converte-o num verdadeiro objeto JavaScript com que eu possa trabalhar".

```json
// Exemplo de um pedaço de resposta da API do IPMA em JSON
{
  "owner": "IPMA",
  "country": "PT",
  "data": [
    {
      "precipitaProb": "88.0",
      "tMin": "15.4",
      "tMax": "21.1",
      "predWindDir": "NW",
      "idWeatherType": 3,
      "classWindSpeed": 2,
      "longitude": "-9.12",
      "forecastDate": "2024-05-20",
      "latitude": "38.76"
    }
  ],
  "globalIdLocal": 1110600,
  "dataUpdate": "2024-05-20T19:31:05"
}
```

## Juntar Tudo: O Código Final

Vamos criar a nossa função final para ir buscar a previsão do tempo, agora com uma verificação de erros mais robusta.

```javascript
async function buscarPrevisao(localId) {
  const url = `https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/${localId}.json`;
  
  try {
    const response = await fetch(url);

    // Boa prática: verificar se a resposta foi bem-sucedida (status 200-299)
    // O fetch só rejeita a promise em caso de erro de rede, não para erros HTTP como 404 ou 500.
    if (!response.ok) {
      // Se a resposta não for 'ok', criamos o nosso próprio erro.
      throw new Error(`Erro HTTP! Status: ${response.status}`);
    }

    const data = await response.json();

    // Agora, vamos extrair a informação que queremos do objeto 'data'
    const previsaoHoje = data.data[0]; // O primeiro dia da previsão
    const tempMaxima = previsaoHoje.tMax;
    const tempMinima = previsaoHoje.tMin;

    console.log(`Previsão para ${data.globalIdLocal}:`);
    console.log(`- Máxima: ${tempMaxima}ºC`);
    console.log(`- Mínima: ${tempMinima}ºC`);

  } catch (error) {
    // O nosso 'catch' agora apanha tanto erros de rede como os erros HTTP que criámos.
    console.error("Não foi possível obter a previsão:", error);
  }
}

buscarPrevisao('1110600'); // Lisboa
```

Com este conhecimento, tens tudo o que precisas para construir o projeto do módulo: o teu próprio widget de meteorologia que vai buscar dados reais à internet!