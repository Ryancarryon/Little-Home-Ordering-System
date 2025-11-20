import { Order, OrderStatus } from '../types';
import { STORAGE_KEYS } from '../constants';

// Helper to simulate network delay for realistic feel
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const storageService = {
  getOrders: (): Order[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to load orders", e);
      return [];
    }
  },

  saveOrder: async (order: Order): Promise<void> => {
    await delay(300); // Fake loading
    const orders = storageService.getOrders();
    const newOrders = [order, ...orders];
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(newOrders));
  },

  updateOrderStatus: async (orderId: string, status: OrderStatus): Promise<void> => {
    await delay(200);
    const orders = storageService.getOrders();
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status } : o);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updatedOrders));
  },

  deleteOrder: async (orderId: string): Promise<void> => {
    const orders = storageService.getOrders();
    const newOrders = orders.filter(o => o.id !== orderId);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(newOrders));
  },

  clearHistory: (): void => {
    const orders = storageService.getOrders();
    // Keep only pending or cooking
    const activeOrders = orders.filter(o => o.status !== 'completed');
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(activeOrders));
  }
};