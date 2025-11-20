
export enum DishCategory {
  ChineseMeat = '大口吃肉',
  ChineseVeg = '清淡素食',
  ChineseSeafood = '江河湖海',
  Western = '西式佳肴',
  Michelin = '简易米其林',
  Soup = '暖心汤羹',
  Staple = '主食点心',
}

export interface Dish {
  id: string;
  name: string;
  enName: string; // English name for image generation
  category: DishCategory;
  description: string;
  spicyLevel?: number; // 0-3
}

export type OrderStatus = 'pending' | 'cooking' | 'completed';

export interface Order {
  id: string;
  dishId: string;
  dishName: string;
  notes: string;
  status: OrderStatus;
  timestamp: number;
}

export type UserRole = 'wife' | 'husband'; // Wife = Orderer, Husband = Chef
