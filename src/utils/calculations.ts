import { Product, Calculation, MarginType, AdditionalCost } from '../types';

/**
 * Calcula o preço final do produto usando as fórmulas especificadas
 */
export function calculatePrice(product: Product): Calculation {
  // 1. totalBase = baseCost + sum(additionalCosts)
  const totalBase = product.baseCost + product.additionalCosts.reduce((sum, cost) => sum + cost.value, 0);
  
  // 2. marginValueInBRL = marginType === 'percentage' ? totalBase * (marginValue / 100) : marginValue
  const marginValueInBRL = product.marginType === 'percentage' 
    ? totalBase * (product.marginValue / 100) 
    : product.marginValue;
  
  // 3. subtotalBeforeTax = totalBase + marginValueInBRL
  const subtotalBeforeTax = totalBase + marginValueInBRL;
  
  // 4. Imposto é calculado sobre o valor final:
  // finalPrice = subtotalBeforeTax / (1 - taxPercent / 100)
  const finalPrice = subtotalBeforeTax / (1 - product.taxPercent / 100);
  
  // 5. taxValue = finalPrice * (taxPercent / 100)
  const taxValue = finalPrice * (product.taxPercent / 100);
  
  // 6. marginPercent = marginValueInBRL / totalBase
  const marginPercent = totalBase > 0 ? marginValueInBRL / totalBase : 0;

  return {
    id: Math.random().toString(36).substr(2, 9),
    productName: product.name,
    baseCost: product.baseCost,
    additionalCosts: product.additionalCosts,
    totalCost: totalBase,
    marginType: product.marginType,
    marginValue: product.marginValue,
    profit: marginValueInBRL,
    priceBeforeTax: subtotalBeforeTax,
    taxPercent: product.taxPercent,
    tax: taxValue,
    finalPrice: finalPrice,
    createdAt: Date.now(),
  };
}

/**
 * Calcula o preço em tempo real durante a edição
 */
export function calculatePriceRealTime(
  baseCost: number,
  additionalCosts: AdditionalCost[],
  marginType: MarginType,
  marginValue: number,
  taxPercent: number
) {
  const totalBase = baseCost + additionalCosts.reduce((sum, cost) => sum + cost.value, 0);
  const marginValueInBRL = marginType === 'percentage' ? totalBase * (marginValue / 100) : marginValue;
  const subtotalBeforeTax = totalBase + marginValueInBRL;
  const finalPrice = subtotalBeforeTax / (1 - taxPercent / 100);
  const taxValue = finalPrice * (taxPercent / 100);
  const marginPercent = totalBase > 0 ? marginValueInBRL / totalBase : 0;

  return {
    totalBase,
    marginValueInBRL,
    marginPercent,
    subtotalBeforeTax,
    taxValue,
    finalPrice,
  };
}