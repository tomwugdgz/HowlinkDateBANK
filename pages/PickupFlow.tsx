
import React, { useState } from 'react';
import { TrialItem, TrialStatus } from '../types';
import { QrCode, MapPin, Camera, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Props {
  trials: TrialItem[];
  onVerify: (id: string) => void;
}

const PickupFlow: React.FC<Props> = ({ trials, onVerify }) => {
  const [scanning, setScanning] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const pendingTrials = trials.filter(t => t.status === TrialStatus.PENDING_PICKUP);

  const simulateScan = (trialId: string) => {
    setScanning(true);
    // Simulate API delay
    setTimeout(() => {
      setScanning(false);
      onVerify(trialId);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold">线下核销领取</h2>
        <p className="text-slate-500">请前往指定的社区智能柜或物业办公室进行扫码领取</p>
      </div>

      {pendingTrials.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <QrCode size={32} />
          </div>
          <p className="text-slate-500 font-medium">当前暂无待领取的试用品</p>
          <button className="text-blue-600 font-bold">去领样中心看看 &rarr;</button>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingTrials.map(trial => (
            <div key={trial.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-4">
                <img src={trial.imageUrl} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-grow">
                  <h3 className="font-bold">{trial.productName}</h3>
                  <div className="flex items-center gap-1 text-slate-400 text-xs">
                    <MapPin size={12} />
                    <span>皓邻 A 区 3 号智能柜 (已开启物理围栏)</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3 border border-blue-100">
                <AlertCircle className="text-blue-600 flex-shrink-0" size={18} />
                <p className="text-xs text-blue-700 leading-relaxed font-medium">
                  请确认您已到达设备现场。核销成功后柜门将自动开启。
                  <br />注意：逾期未领取将降低您的社区信用值。
                </p>
              </div>

              <button
                disabled={scanning}
                onClick={() => simulateScan(trial.id)}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  scanning ? 'bg-slate-100 text-slate-400' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100'
                }`}
              >
                {scanning ? (
                  <>
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    核销中...
                  </>
                ) : (
                  <>
                    <Camera size={20} />
                    扫码开柜
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      )}

      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-xs w-full animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">领取成功!</h3>
            <p className="text-slate-500 text-sm mb-6">柜门已开启，请尽快取出。别忘了稍后在 App 完成评测赚积分！</p>
            <div className="w-full bg-emerald-50 text-emerald-700 py-3 rounded-xl font-bold text-sm">
              +15 活跃分
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PickupFlow;
