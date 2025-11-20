
import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, getDishImageUrl } from '../constants';
import { Dish, DishCategory } from '../types';
import { Search, Utensils, Flame } from 'lucide-react';
import { DishModal } from './DishModal';

interface MenuProps {
  onOrder: (dish: Dish, notes: string) => void;
}

export const Menu: React.FC<MenuProps> = ({ onOrder }) => {
  const [selectedCategory, setSelectedCategory] = useState<DishCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const categories = ['All', ...Object.values(DishCategory)];

  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter(dish => {
      const matchesCategory = selectedCategory === 'All' || dish.category === selectedCategory;
      const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            dish.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pb-20">
      {/* Search Bar */}
      <div className="sticky top-0 z-10 bg-warm-50/95 backdrop-blur-sm p-4 shadow-sm">
        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-warm-400 focus:border-transparent sm:text-sm transition-shadow"
            placeholder="搜索想吃的菜..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Categories */}
        <div className="flex overflow-x-auto gap-2 mt-3 pb-1 hide-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as DishCategory | 'All')}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat 
                  ? 'bg-warm-500 text-white shadow-md transform scale-105' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:bg-warm-100'
              }`}
            >
              {cat === 'All' ? '全部菜品' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dish Grid */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDishes.length > 0 ? (
          filteredDishes.map(dish => (
            <div 
              key={dish.id} 
              onClick={() => setSelectedDish(dish)}
              className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow border border-warm-100 flex flex-row sm:flex-col h-28 sm:h-auto"
            >
              <div className="w-28 sm:w-full sm:h-48 flex-shrink-0 bg-gray-100 relative">
                <img 
                  src={getDishImageUrl(dish, 400, 300)}
                  alt={dish.name} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {dish.spicyLevel && dish.spicyLevel > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full flex items-center shadow-sm">
                        <Flame size={10} className="mr-0.5" fill="currentColor" />
                        {Array(dish.spicyLevel).fill(0).map((_, i) => '🌶️').join('')}
                    </div>
                )}
              </div>
              <div className="p-3 flex flex-col justify-between flex-1">
                <div>
                    <div className="flex justify-between items-start">
                         <h3 className="font-bold text-warm-900 text-lg leading-tight">{dish.name}</h3>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{dish.description}</p>
                </div>
                <div className="mt-2 flex justify-between items-center">
                    <span className="text-xs text-warm-600 bg-warm-50 px-2 py-0.5 rounded-md border border-warm-100">
                        {dish.category}
                    </span>
                    <div className="bg-warm-100 p-1.5 rounded-full text-warm-600">
                         <Utensils size={14} />
                    </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-gray-400">
            <p>没有找到想吃的菜呢 🥺</p>
          </div>
        )}
      </div>

      {selectedDish && (
        <DishModal 
          dish={selectedDish} 
          isOpen={!!selectedDish} 
          onClose={() => setSelectedDish(null)}
          onConfirm={(notes) => {
            onOrder(selectedDish, notes);
            setSelectedDish(null);
          }}
        />
      )}
    </div>
  );
};
