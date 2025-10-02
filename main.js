// Este é o nosso ficheiro principal, o "ponto de entrada" da aplicação.
// Ele importa as ferramentas de que precisa e orquestra a lógica.

// Importar exports nomeados: usamos chavetas {} e os nomes exatos.
import { PRECO_GASOLINA_POR_LITRO, calcularCustoViagem } from './utils/calculos.js';

// Importar um export default: podemos dar-lhe o nome que quisermos.
import formatadorDePreco from './utils/formatacao.js';

const distanciaViagem = 150; // km
const consumoCarro = 7.5; // L/100km

const custoTotal = calcularCustoViagem(distanciaViagem, consumoCarro);

console.log(`O custo da viagem é: ${formatadorDePreco(custoTotal)}`);
console.log(`Cálculo feito com gasolina a ${PRECO_GASOLINA_POR_LITRO}€/L.`);