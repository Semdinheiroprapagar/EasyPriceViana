export type MarginType = 'percentage' | 'fixed';

export type AdditionalCost = {
  name: string;
  value: number;
};

export type Product = {
  id: string;
  name: string;
  baseCost: number;          // custo do produto (sem adicionais)
  imageUri?: string;
  createdAt: number;
  updatedAt: number;
  additionalCosts: AdditionalCost[]; // custos adicionais com nomes
  marginType: MarginType;
  marginValue: number;       // se percentage, 0–100; se fixed, valor em R$
  taxPercent: number;        // 0–100 (imposto calculado sobre o valor final)
  isActive: boolean;         // produto ativo/inativo
  lastCalculation?: Calculation;
};

export type Calculation = {
  id: string;
  productName: string;
  baseCost: number;          // custo base do produto
  additionalCosts: AdditionalCost[]; // custos adicionais com nomes
  totalCost: number;         // baseCost + soma dos custos adicionais
  marginType: MarginType;
  marginValue: number;       // valor da margem
  profit: number;            // valor do lucro
  priceBeforeTax: number;    // preço antes do imposto
  taxPercent: number;        // percentual do imposto
  tax: number;               // valor do imposto
  finalPrice: number;        // preço final (já com imposto)
  createdAt: number;         // data de criação
};