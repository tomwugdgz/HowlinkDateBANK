
import React from 'react';
import { TrialItem, TrialStatus } from '../types';
import { Timer, ArrowRight, Check, Share2, Users } from 'lucide-react';

interface Props {
  trials: TrialItem[];
  onApply: (id: string) => void;
  invitedCount: number;
  onMockReferral: () => void;
}

const TrialList: React.FC<Props> = ({ trials, onApply, invitedCount, onMockReferral }) => {
  const handleShare = (trial: TrialItem) => {
    const shareText = `快来参加皓邻社区的精准试用活动，免费领样 ${trial.brand} ${trial.productName}！`;
    if (navigator.share) {
      navigator.share({
        title: `皓邻社区 - 免费申领`,
        text: shareText,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`分享链接已复制，好友通过此链接领取，您将获得推荐积分！\n邀请满6人可额外获得免单礼品。`);
    }
    // 模拟一个好友通过分享领取
    setTimeout(onMockReferral, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-slate-900">精准试用</h2>
          <p className="text-slate-500">基于您的社区画像，为您精准匹配的高质量试用装</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-blue-100 flex items-center gap-4 shadow-sm">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">邀请好友进度</div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-slate-900">{invitedCount} / 6</span>
              <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${Math.min(100, (invitedCount / 6) * 100)}%` }}></div>
              </div>
            </div>
            <p className="text-[10px] text-blue-600 font-bold mt-1">满 6 人必得高价值正装小样</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trials.map((trial) => (
          <div key={trial.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col group relative">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={trial.imageUrl} 
                alt={trial.productName} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-blue-600 uppercase shadow-sm">
                  {trial.brand}
                </span>
                <span className="bg-blue-600 px-2 py-1 rounded-md text-[10px] font-bold text-white shadow-sm">
                  {trial.category}
                </span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); handleShare(trial); }}
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-600 hover:text-blue-600 hover:bg-white transition-all shadow-sm"
              >
                <Share2 size={16} />
              </button>
            </div>
            
            <div className="p-5 flex-grow">
              <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">{trial.productName}</h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">{trial.description}</p>
              
              <div className="flex items-center justify-between text-xs mb-4 p-2 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                  <Timer size={14} className="text-blue-500" />
                  剩余 {trial.stock} 份
                </div>
                <div className="text-blue-600 font-bold">
                  申领 +{trial.pointsReward} | 评测 +20
                </div>
              </div>

              {trial.status === TrialStatus.AVAILABLE ? (
                <button 
                  onClick={() => onApply(trial.id)}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                >
                  立即领样
                  <ArrowRight size={18} />
                </button>
              ) : trial.status === TrialStatus.PENDING_PICKUP ? (
                <div className="w-full bg-orange-50 text-orange-600 py-3 rounded-xl font-bold flex items-center justify-center gap-2 border border-orange-100">
                  待到店核销
                </div>
              ) : (
                <div className="w-full bg-slate-100 text-slate-500 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                  <Check size={18} />
                  已参与
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrialList;
