import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, Calculation } from '../types';

const PRODUCTS_KEY = 'products';
const CALCULATIONS_KEY = 'calculations';

export const getProducts = async (): Promise<Product[]> => {
  try {
    const data = await AsyncStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
    return [];
  }
};

export const saveProduct = async (product: Product): Promise<void> => {
  try {
    const products = await getProducts();
    const existingIndex = products.findIndex(p => p.id === product.id);
    
    if (existingIndex >= 0) {
      products[existingIndex] = product;
    } else {
      products.push(product);
    }
    
    await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Erro ao salvar produto:', error);
  }
};

export const deleteProduct = async (productId: string): Promise<void> => {
  try {
    console.log('Storage: Iniciando exclusão do produto:', productId);
    const products = await getProducts();
    console.log('Storage: Produtos encontrados:', products.length);
    const filteredProducts = products.filter(p => p.id !== productId);
    console.log('Storage: Produtos após filtro:', filteredProducts.length);
    await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(filteredProducts));
    console.log('Storage: Produto excluído com sucesso:', productId);
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    throw error;
  }
};

export const getCalculations = async (): Promise<Calculation[]> => {
  try {
    const data = await AsyncStorage.getItem(CALCULATIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao carregar cálculos:', error);
    return [];
  }
};

export const saveCalculation = async (calculation: Calculation): Promise<void> => {
  try {
    const calculations = await getCalculations();
    const existingIndex = calculations.findIndex(c => c.id === calculation.id);
    
    if (existingIndex >= 0) {
      calculations[existingIndex] = calculation;
    } else {
      calculations.push(calculation);
    }
    
    await AsyncStorage.setItem(CALCULATIONS_KEY, JSON.stringify(calculations));
  } catch (error) {
    console.error('Erro ao salvar cálculo:', error);
  }
};

export const deleteCalculation = async (calculationId: string): Promise<void> => {
  try {
    const calculations = await getCalculations();
    const filteredCalculations = calculations.filter(c => c.id !== calculationId);
    await AsyncStorage.setItem(CALCULATIONS_KEY, JSON.stringify(filteredCalculations));
  } catch (error) {
    console.error('Erro ao deletar cálculo:', error);
  }
};

export const initializeSampleData = async (): Promise<void> => {
  try {
    const existingProducts = await getProducts();
    
    if (existingProducts.length === 0) {
      const sampleProduct: Product = {
        id: 'sample-1',
        name: 'Produto Exemplo',
        baseCost: 50.00,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        additionalCosts: [
          { name: 'Embalagem', value: 10.00 },
          { name: 'Frete', value: 5.00 }
        ],
        marginType: 'percentage',
        marginValue: 0.3, // 30%
        taxPercent: 0.18, // 18%
        isActive: true,
      };
      
      await saveProduct(sampleProduct);
    }
  } catch (error) {
    console.error('Erro ao inicializar dados de exemplo:', error);
  }
};