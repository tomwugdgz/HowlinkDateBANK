
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, BarChart3, Package, QrCode, Gift, Ticket } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import TrialList from './pages/TrialList';
import PickupFlow from './pages/PickupFlow';
import Evaluation from './pages/Evaluation';
import AdminPortal from './pages/AdminPortal';
import LuckyDraw from './pages/LuckyDraw';
import { TrialItem, TrialStatus, Gift as GiftType } from './types';

const INITIAL_TRIALS: TrialItem[] = [
  {
    id: '1',
    brand: '宝洁 (P&G)',
    productName: '碧浪三合一洗衣凝珠',
    imageUrl: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=400',
    category: '日化',
    stock: 500,
    description: '深层去渍，长效留香，专为家庭洗涤设计。',
    pointsReward: 50,
    status: TrialStatus.AVAILABLE,
    questions: [
      { id: 'q1', type: 'SELECT', label: '您喜欢这款香型吗？', options: ['很喜欢', '一般', '不喜欢'] }
    ]
  },
  {
    id: '2',
    brand: '联合利华',
    productName: '多芬密集滋养沐浴露',
    imageUrl: 'https://images.unsplash.com/photo-1559591937-e4359676e996?auto=format&fit=crop&q=80&w=400',
    category: '个人护理',
    stock: 200,
    description: '深层滋润肌肤，赋予柔滑触感。',
    pointsReward: 30,
    status: TrialStatus.AVAILABLE
  }
];

const Navigation = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', icon: <ShoppingBag size={20} />, label: '申领' },
    { path: '/pickup', icon: <QrCode size={20} />, label: '核销' },
    { path: '/luckydraw', icon: <Ticket size={20} />, label: '抽奖' },
    { path: '/dashboard', icon: <BarChart3 size={20} />, label: '决策' },
    { path: '/admin', icon: <Package size={20} />, label: '管理' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-around items-center z-50 md:top-0 md:bottom-auto md:flex-col md:w-20 md:h-screen md:border-r md:border-t-0">
      <div className="hidden md:block mb-8 mt-4">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">皓</div>
      </div>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`flex flex-col items-center gap-1 transition-colors ${
            location.pathname === item.path ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          {item.icon}
          <span className="text-[10px] font-medium">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

const App: React.FC = () => {
  const [trials, setTrials] = useState<TrialItem[]>(INITIAL_TRIALS);
  const [userPoints, setUserPoints] = useState(120);
  const [invitedCount, setInvitedCount] = useState(0);
  const [evaluations, setEvaluations] = useState<any[]>([]);

  const handleApply = (id: string) => {
    setTrials(prev => prev.map(t => t.id === id ? { ...t, status: TrialStatus.PENDING_PICKUP } : t));
  };

  const handleVerify = (id: string) => {
    setTrials(prev => prev.map(t => t.id === id ? { ...t, status: TrialStatus.PENDING_EVALUATION } : t));
  };

  const handleEvaluate = (id: string, evalData: any) => {
    setTrials(prev => prev.map(t => t.id === id ? { ...t, status: TrialStatus.COMPLETED } : t));
    // 基础积分 + 问卷完成积分（模拟额外+20）
    const baseReward = trials.find(t => t.id === id)?.pointsReward || 0;
    setUserPoints(prev => prev + baseReward + 20);
    setEvaluations(prev => [...prev, evalData]);
  };

  const handleAddTrial = (newTrial: TrialItem) => {
    setTrials(prev => [...prev, { ...newTrial, id: Date.now().toString(), status: TrialStatus.AVAILABLE }]);
  };

  // 模拟二级分享积分逻辑
  const handleShareReward = (level: 1 | 2) => {
    if (level === 1) {
      setUserPoints(prev => prev + 50); // 一级分享领取奖励
      setInvitedCount(prev => prev + 1);
    } else {
      setUserPoints(prev => prev + 15); // 二级分享领取奖励
    }
  };

  return (
    <HashRouter>
      <div className="min-h-screen md:pl-20 pb-20 md:pb-0 bg-slate-50">
        <header className="sticky top-0 z-40 glass-effect border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900">皓邻社区</h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">精准试用数据网络</p>
          </div>
          <div className="flex items-center gap-3">
            {invitedCount >= 6 && (
              <div className="hidden sm:flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 animate-pulse">
                <Ticket size={14} className="text-amber-600" />
                <span className="text-xs font-bold text-amber-700">满6人: 免单券已发放</span>
              </div>
            )}
            <div className="flex items-center gap-3 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              <User size={16} className="text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">{userPoints} 积分</span>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<TrialList trials={trials} onApply={handleApply} invitedCount={invitedCount} onMockReferral={() => handleShareReward(1)} />} />
            <Route path="/pickup" element={<PickupFlow trials={trials} onVerify={handleVerify} />} />
            <Route path="/evaluation/:id" element={<Evaluation trials={trials} onSubmit={handleEvaluate} />} />
            <Route path="/luckydraw" element={<LuckyDraw points={userPoints} setPoints={setUserPoints} />} />
            <Route path="/dashboard" element={<Dashboard evaluations={evaluations} />} />
            <Route path="/admin" element={<AdminPortal trials={trials} evaluations={evaluations} onAddTrial={handleAddTrial} />} />
          </Routes>
        </main>
        
        <Navigation />
      </div>
    </HashRouter>
  );
};

export default App;
