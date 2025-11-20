
import React from 'react';
import { Order } from '../types';
import { CheckCircle, Clock, Coffee, AlertCircle } from 'lucide-react';
import { Badge } from './Badge';

interface ChefViewProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: 'completed') => void;
}

export const ChefView: React.FC<ChefViewProps> = ({ orders, onUpdateStatus }) => {
  const activeOrders = orders.filter(o => o.status !== 'completed');
  
  // Sort by timestamp (oldest first)
  const sortedOrders = [...activeOrders].sort((a, b) => a.timestamp - a.timestamp);

  if (sortedOrders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400 p-4 text-center">
        <Coffee size={64} className="mb-4 text-warm-300" />
        <h3 className="text-xl font-medium text-warm-800">目前没有待做订单</h3>
        <p className="mt-2">跳跳虎可以休息一会儿，或者去陪陪维尼~ ❤️</p>
      </div>
    );
  }

  return (
    <div className="p-4 pb-20 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-warm-900 mb-6 flex items-center gap-2">
        <Clock className="text-warm-500" />
        待做清单 ({sortedOrders.length})
      </h2>

      <div className="space-y-4">
        {sortedOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl shadow-md border-l-4 border-warm-500 overflow-hidden animate-fade-in-up">
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800">{order.dishName}</h3>
                <span className="text-xs text-gray-400 font-mono">
                  {new Date(order.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
              
              {order.notes && (
                <div className="bg-yellow-50 p-3 rounded-lg mb-4 flex items-start gap-2 text-yellow-800 text-sm">
                   <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                   <span><span className="font-bold">备注：</span>{order.notes}</span>
                </div>
              )}

              {!order.notes && (
                  <p className="text-gray-400 text-sm italic mb-4">无特殊备注，正常做就好~</p>
              )}

              <div className="flex justify-end mt-2">
                <button
                  onClick={() => onUpdateStatus(order.id, 'completed')}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
                >
                  <CheckCircle size={18} />
                  做好啦！
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
