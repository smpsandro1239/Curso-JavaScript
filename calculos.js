// Este módulo é responsável por todos os cálculos matemáticos.

// Exportamos a constante diretamente na sua declaração
export const PRECO_GASOLINA_POR_LITRO = 1.80;

// Exportamos a função diretamente na sua declaração
export function calcularCustoViagem(distanciaKm, consumoPor100Km) {
  const litrosNecessarios = (distanciaKm / 100) * consumoPor100Km;
  return litrosNecessarios * PRECO_GASOLINA_POR_LITRO;
}

// Funções não exportadas são privadas a este ficheiro.