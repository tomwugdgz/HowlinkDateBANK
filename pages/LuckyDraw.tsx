
import React, { useState } from 'react';
import { Ticket, Sparkles, Gift as GiftIcon, RotateCcw } from 'lucide-react';
import { Prize } from '../types';

const PRIZES: Prize[] = [
  { id: 1, name: '免单礼品券', type: 'GIFT' },
  { id: 2, name: '10 积分', type: 'POINTS', value: 10 },
  { id: 3, name: '谢谢参与', type: 'NONE' },
  { id: 4, name: '品牌满减券', type: 'GIFT' },
  { id: 5, name: '50 积分', type: 'POINTS', value: 50 },
  { id: 6, name: '再来一次', type: 'NONE' },
];

const LuckyDraw: React.FC<{ points: number, setPoints: React.Dispatch<React.SetStateAction<number>> }> = ({ points, setPoints }) => {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Prize | null>(null);

  const startDraw = () => {
    if (points < 20) {
      alert('积分不足，每次抽奖需要 20 积分');
      return;
    }
    setPoints(prev => prev - 20);
    setSpinning(true);
    setResult(null);

    // 模拟抽奖旋转
    setTimeout(() => {
      const winIndex = Math.floor(Math.random() * PRIZES.length);
      const wonPrize = PRIZES[winIndex];
      setSpinning(false);
      setResult(wonPrize);
      
      if (wonPrize.type === 'POINTS') {
        setPoints(prev => prev + (wonPrize.value as number));
      }
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">积分大转盘</h2>
        <p className="text-slate-500">20 积分 / 次，100% 中奖概率</p>
      </div>

      <div className="relative aspect-square max-w-sm mx-auto flex items-center justify-center p-4 bg-white rounded-full border-[12px] border-blue-600 shadow-2xl">
        <div className={`grid grid-cols-2 w-full h-full gap-2 transition-transform duration-[2000ms] ease-out ${spinning ? 'rotate-[1080deg]' : ''}`}>
          {PRIZES.map((p, idx) => (
            <div key={p.id} className="flex flex-col items-center justify-center bg-blue-50 rounded-lg p-2 text-center">
              <span className="text-[10px] font-bold text-blue-600">{p.name}</span>
            </div>
          ))}
        </div>
        <button 
          onClick={startDraw}
          disabled={spinning}
          className="absolute z-10 w-24 h-24 bg-blue-600 text-white rounded-full font-bold shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform disabled:bg-slate-300"
        >
          {spinning ? '抽奖中...' : 'GO!'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
            <Ticket size={24} />
          </div>
          <div>
            <div className="text-sm font-bold">我的奖品库</div>
            <div className="text-xs text-slate-500">已获得 0 件礼品</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
            <Sparkles size={24} />
          </div>
          <div>
            <div className="text-sm font-bold">累计中奖积分</div>
            <div className="text-xs text-slate-500">+0 积分</div>
          </div>
        </div>
      </div>

      {result && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-xs w-full animate-in zoom-in">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <GiftIcon size={40} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">恭喜中奖!</h3>
            <p className="text-slate-500 text-sm mb-6">获得奖品: <span className="text-blue-600 font-bold">{result.name}</span></p>
            <button onClick={() => setResult(null)} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">太棒了</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LuckyDraw;
