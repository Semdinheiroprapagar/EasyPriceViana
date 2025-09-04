import { create } from 'zustand';
import { Product, Calculation } from '../types';
import * as storage from '../lib/storage';
import { calculatePrice } from '../utils/calculations';

type Store = {
  // Products state
  products: Product[];
  loadProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  toggleProductStatus: (productId: string) => Promise<void>;
  
  // Calculations state
  calculations: Calculation[];
  loadCalculations: () => Promise<void>;
  addCalculation: (calculation: Omit<Calculation, 'id' | 'createdAt'>) => Promise<void>;
  deleteCalculation: (calculationId: string) => Promise<void>;
  recalculate: (product: Product) => Promise<Calculation>;
  
  // UI state
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  
  // Initialize
  initialize: () => Promise<void>;
};

export const useStore = create<Store>((set, get) => ({
  // Products state
  products: [],
  
  loadProducts: async () => {
    const products = await storage.getProducts();
    set({ products });
  },
  
  addProduct: async (productData) => {
    const product: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isActive: true, // Novos produtos são ativos por padrão
    };
    
    // Calculate and save last calculation
    const calculation = calculatePrice(product);
    product.lastCalculation = calculation;
    
    await storage.saveProduct(product);
    await storage.saveCalculation(calculation);
    
    const { loadProducts, loadCalculations } = get();
    await loadProducts();
    await loadCalculations();
  },
  
  updateProduct: async (product) => {
    // Calculate and update last calculation
    const calculation = calculatePrice(product);
    product.lastCalculation = calculation;
    
    await storage.saveProduct(product);
    await storage.saveCalculation(calculation);
    
    const { loadProducts, loadCalculations } = get();
    await loadProducts();
    await loadCalculations();
  },
  
  deleteProduct: async (productId) => {
    try {
      console.log('Store: Iniciando exclusão do produto:', productId);
      await storage.deleteProduct(productId);
      console.log('Store: Produto excluído do storage, recarregando dados...');
      const { loadProducts, loadCalculations } = get();
      await loadProducts();
      await loadCalculations();
      console.log('Store: Dados recarregados com sucesso');
    } catch (error) {
      console.error('Store: Erro ao excluir produto:', error);
      throw error;
    }
  },

  toggleProductStatus: async (productId) => {
    const { products } = get();
    const product = products.find(p => p.id === productId);
    
    if (product) {
      const updatedProduct = { ...product, isActive: !product.isActive, updatedAt: Date.now() };
      await storage.saveProduct(updatedProduct);
      
      const { loadProducts, loadCalculations } = get();
      await loadProducts();
      await loadCalculations();
    }
  },
  
  // Calculations state
  calculations: [],
  
  loadCalculations: async () => {
    const calculations = await storage.getCalculations();
    
    // Sort by date (most recent first)
    calculations.sort((a, b) => b.createdAt - a.createdAt);
    set({ calculations });
  },

  addCalculation: async (calculationData) => {
    const calculation: Calculation = {
      ...calculationData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
    };
    
    await storage.saveCalculation(calculation);
    
    const { loadCalculations } = get();
    await loadCalculations();
  },

  deleteCalculation: async (calculationId) => {
    await storage.deleteCalculation(calculationId);
    
    const { loadCalculations } = get();
    await loadCalculations();
  },
  
  recalculate: async (product) => {
    const calculation = calculatePrice(product);
    await storage.saveCalculation(calculation);
    
    const { loadCalculations } = get();
    await loadCalculations();
    
    return calculation;
  },
  
  // UI state
  isDarkMode: false,
  
  toggleDarkMode: () => {
    const { isDarkMode } = get();
    set({ isDarkMode: !isDarkMode });
  },
  
  // Initialize
  initialize: async () => {
    // Initialize sample data
    await storage.initializeSampleData();
    
    // Load data
    const { loadProducts, loadCalculations } = get();
    await loadProducts();
    await loadCalculations();
  },
}));