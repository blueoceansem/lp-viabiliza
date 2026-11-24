export function calcularSobra(faturamento: number, custos: number, despesas: number) {
  const sobra = faturamento - custos - despesas;
  const margem = faturamento > 0 ? (sobra / faturamento) * 100 : 0;
  return { sobra, margem };
}

export function precoAnualMensal(mensal: number) {
  // Plano anual: 2 meses grátis (paga 10, usa 12)
  return Math.round(((mensal * 10) / 12) * 100) / 100;
}

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
