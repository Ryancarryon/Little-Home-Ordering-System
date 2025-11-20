import React from 'react';
import { Order } from '../types';
import { Calendar, Trash2 } from 'lucide-react';

interface HistoryViewProps {
  orders: Order[];
  onClearHistory: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ orders, onClearHistory }) => {
  const completedOrders = orders.filter(o => o.status === 'completed').sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="p-4 pb-20 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-warm-900 flex items-center gap-2">
          <Calendar className="text-warm-500" />
          点单回忆 ({completedOrders.length})
        </h2>
        {completedOrders.length > 0 && (
          <button 
            onClick={onClearHistory}
            className="text-xs text-red-400 hover:text-red-600 flex items-center gap-1 border border-red-200 px-2 py-1 rounded-md hover:bg-red-50 transition-colors"
          >
            <Trash2 size={12} /> 清空
          </button>
        )}
      </div>

      {completedOrders.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <p>还没有完成的订单哦，快去点菜吧！</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm divide-y divide-gray-100 border border-gray-100">
          {completedOrders.map(order => (
            <div key={order.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
              <div>
                <h4 className="font-medium text-gray-800">{order.dishName}</h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  {new Date(order.timestamp).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
                {order.notes && <p className="text-xs text-warm-600 mt-1">注: {order.notes}</p>}
              </div>
              <div className="flex items-center">
                 <span className="inline-block px-2 py-1 bg-green-100 text-green-600 text-xs rounded-full">
                    已享用
                 </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};