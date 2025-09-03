export function formatDecimal(value: number) {
  return Intl.NumberFormat('pt-BR', {
    style: 'decimal',
  }).format(value);
}
