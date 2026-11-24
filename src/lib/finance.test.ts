import { describe, expect, it } from "vitest";
import { calcularSobra, precoAnualMensal } from "./finance";

describe("calculadora", () => {
  it("sobra = faturamento - custos - despesas", () => {
    expect(calcularSobra(100000, 55000, 30000)).toEqual({ sobra: 15000, margem: 15 });
  });
});
describe("plano anual", () => {
  it("Básico anual equivale a 2 meses grátis", () => {
    expect(precoAnualMensal(99)).toBe(82.5);
  });
});
