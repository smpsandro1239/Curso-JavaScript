// Importar as funções que queremos testar do nosso módulo
import { calcularCustoViagem, dividirCusto } from '../utils/calculos.js';

// O 'describe' agrupa os testes para o nosso módulo de cálculos
describe('Módulo de Cálculos de Boleia', () => {

  describe('função calcularCustoViagem', () => {
    it('deve calcular o custo total da viagem corretamente', () => {
      // Arrange
      const distancia = 100; // km
      const consumo = 8; // L/100km
      // PRECO_GASOLINA_POR_LITRO é 1.80

      // Act
      const resultado = calcularCustoViagem(distancia, consumo);

      // Assert
      // (100 / 100) * 8 * 1.80 = 14.4
      expect(resultado).toBe(14.4);
    });

    it('deve retornar 0 se a distância for 0', () => {
      expect(calcularCustoViagem(0, 8)).toBe(0);
    });
  });

  describe('função dividirCusto', () => {
    it('deve dividir o custo igualmente entre as pessoas', () => {
      const custoTotal = 50;
      const numeroPessoas = 5;
      expect(dividirCusto(custoTotal, numeroPessoas)).toBe(10);
    });

    it('deve retornar o custo total se houver apenas 1 pessoa', () => {
      expect(dividirCusto(50, 1)).toBe(50);
    });

    // Edge Case: Divisão por zero em JavaScript retorna Infinity, não lança um erro.
    it('deve retornar Infinity se o número de pessoas for 0', () => {
      expect(dividirCusto(50, 0)).toBe(Infinity);
    });
  });

});