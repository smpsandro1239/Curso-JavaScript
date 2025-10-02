// Este módulo tem a responsabilidade única de formatar dados para apresentação.

export default function formatarMoeda(valor) {
  return `${valor.toFixed(2)}€`;
}