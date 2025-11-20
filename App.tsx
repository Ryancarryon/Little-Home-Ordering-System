
import React, { useState, useEffect } from 'react';
import { UserRole, Order, Dish } from './types';
import { storageService } from './services/storage';
import { Menu } from './components/Menu';
import { ChefView } from './components/ChefView';
import { HistoryView } from './components/HistoryView';
import { Heart, UtensilsCrossed, ChefHat, List, RotateCcw } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'menu' | 'chef' | 'history'>('menu');
  const [role, setRole] = useState<UserRole>('wife');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      const savedOrders = storageService.getOrders();
      setOrders(savedOrders);
      setLoading(false);
    };
    loadData();
  }, []);

  // Auto-switch tab when role changes
  useEffect(() => {
    if (role === 'husband') {
      setActiveTab('chef');
    } else {
      setActiveTab('menu');
    }
  }, [role]);

  const handlePlaceOrder = async (dish: Dish, notes: string) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      dishId: dish.id,
      dishName: dish.name,
      notes: notes,
      status: 'pending',
      timestamp: Date.now(),
    };
    
    await storageService.saveOrder(newOrder);
    setOrders(prev => [newOrder, ...prev]);
    
    // Optional: Show a little notification (using simple alert for now, could be toast)
    alert("订单已发送给跳跳虎！❤️");
  };

  const handleCompleteOrder = async (orderId: string) => {
    await storageService.updateOrderStatus(orderId, 'completed');
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'completed' } : o));
  };

  const handleClearHistory = async () => {
      if(window.confirm("确定要清空历史记录吗？")) {
          storageService.clearHistory();
          setOrders(prev => prev.filter(o => o.status !== 'completed'));
      }
  }

  if (loading) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-warm-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-warm-500"></div>
        </div>
    );
  }

  const pendingCount = orders.filter(o => o.status === 'pending').length;

  return (
    <div className="min-h-screen bg-warm-50 font-sans text-stone-800 flex flex-col">
      
      {/* Header & Role Switcher */}
      <header className="bg-white shadow-sm px-4 py-3 flex justify-between items-center z-20 sticky top-0">
        <div className="flex items-center gap-2">
            <div className="bg-warm-500 p-1.5 rounded-lg text-white">
                <UtensilsCrossed size={20} />
            </div>
            <h1 className="font-bold text-lg tracking-tight text-warm-900">温馨小家餐厅</h1>
        </div>
        
        <div className="flex bg-gray-100 rounded-full p-1">
            <button 
                onClick={() => setRole('wife')}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${role === 'wife' ? 'bg-white shadow text-warm-600' : 'text-gray-500'}`}
            >
                维尼
            </button>
            <button 
                onClick={() => setRole('husband')}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${role === 'husband' ? 'bg-white shadow text-warm-600' : 'text-gray-500'}`}
            >
                跳跳虎
            </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow relative">
        {activeTab === 'menu' && <Menu onOrder={handlePlaceOrder} />}
        {activeTab === 'chef' && <ChefView orders={orders} onUpdateStatus={handleCompleteOrder} />}
        {activeTab === 'history' && <HistoryView orders={orders} onClearHistory={handleClearHistory} />}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 pb-safe pt-2 px-6 flex justify-around items-center z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button 
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'menu' ? 'text-warm-600' : 'text-gray-400 hover:text-gray-500'}`}
        >
            <List size={24} strokeWidth={activeTab === 'menu' ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">菜单</span>
        </button>

        <div className="relative">
            <button 
                onClick={() => setActiveTab('chef')}
                className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'chef' ? 'text-warm-600' : 'text-gray-400 hover:text-gray-500'}`}
            >
                <ChefHat size={24} strokeWidth={activeTab === 'chef' ? 2.5 : 2} />
                <span className="text-[10px] font-medium mt-1">厨房</span>
            </button>
            {pendingCount > 0 && (
                <span className="absolute top-1 right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">
                    {pendingCount}
                </span>
            )}
        </div>

        <button 
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'history' ? 'text-warm-600' : 'text-gray-400 hover:text-gray-500'}`}
        >
            <RotateCcw size={24} strokeWidth={activeTab === 'history' ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">历史</span>
        </button>
      </nav>
      
      {/* CSS for safe area padding on mobile */}
      <style>{`
        .pb-safe {
            padding-bottom: env(safe-area-inset-bottom, 20px);
        }
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in {
            animation: fadeIn 0.2s ease-out;
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;
