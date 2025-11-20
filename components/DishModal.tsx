
import React, { useState } from 'react';
import { Dish } from '../types';
import { X, Check } from 'lucide-react';
import { getDishImageUrl } from '../constants';

interface DishModalProps {
  dish: Dish;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (notes: string) => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, isOpen, onClose, onConfirm }) => {
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm(notes);
    setNotes(''); // Reset notes
  };

  const quickTags = ["少盐", "少油", "加辣", "不加葱", "不加蒜", "清淡点"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform transition-all scale-100">
        <div className="relative h-48 bg-gray-200">
           <img 
            src={getDishImageUrl(dish, 600, 400)} 
            alt={dish.name} 
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 bg-white/80 hover:bg-white rounded-full p-2 shadow-sm transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
             <h2 className="text-2xl font-bold text-white">{dish.name}</h2>
          </div>
        </div>

        <div className="p-6">
          <p className="text-gray-600 mb-4">{dish.description}</p>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">特殊备注 (给跳跳虎的话):</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {quickTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setNotes(prev => prev ? `${prev}，${tag}` : tag)}
                  className="text-xs bg-warm-100 text-warm-900 px-2 py-1 rounded-md border border-warm-200 hover:bg-warm-200 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
            <textarea 
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-warm-400 focus:border-transparent outline-none resize-none"
              rows={3}
              placeholder="例如：如果不麻烦的话，想吃稍微软一点的..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button 
            onClick={handleConfirm}
            className="w-full bg-warm-500 hover:bg-warm-600 text-white font-bold py-3 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <Check size={20} />
            <span>提交订单</span>
          </button>
        </div>
      </div>
    </div>
  );
};
