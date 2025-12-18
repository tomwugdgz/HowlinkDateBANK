
import React, { useState } from 'react';
import { TrialItem, EvaluationData, Question } from '../types';
import { generateInsightReport } from '../services/geminiService';
import { syncToGateApp } from '../services/gateApi';
import { Sparkles, FileText, ChevronRight, Activity, PieChart, Plus, X, Globe, ClipboardList, Send } from 'lucide-react';

interface Props {
  trials: TrialItem[];
  evaluations: EvaluationData[];
  onAddTrial: (trial: TrialItem) => void;
}

const AdminPortal: React.FC<Props> = ({ trials, evaluations, onAddTrial }) => {
  const [selectedTrial, setSelectedTrial] = useState<TrialItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [syncStatus, setSyncStatus] = useState<Record<string, boolean>>({});

  // Form states
  const [formData, setFormData] = useState<Partial<TrialItem>>({
    brand: '',
    productName: '',
    category: '日化',
    stock: 100,
    description: '',
    pointsReward: 50,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400',
    questions: []
  });

  const [newQuestionLabel, setNewQuestionLabel] = useState('');

  const handleGenerateReport = async (trial: TrialItem) => {
    setLoading(true);
    setReport(null);
    setSelectedTrial(trial);
    const trialEvals = evaluations.filter(e => e.trialId === trial.id);
    const result = await generateInsightReport(trialEvals.length > 0 ? trialEvals : [], trial.productName);
    setReport(result);
    setLoading(false);
  };

  const handleGateSync = async (trial: TrialItem) => {
    setSyncStatus(prev => ({...prev, [trial.id]: true}));
    await syncToGateApp(trial);
    alert(`活动 "${trial.productName}" 已成功同步上架至亲邻开门App！`);
    setSyncStatus(prev => ({...prev, [trial.id]: false}));
  };

  const addQuestion = () => {
    if (!newQuestionLabel) return;
    const q: Question = { id: Date.now().toString(), type: 'SELECT', label: newQuestionLabel, options: ['好用', '一般', '不好用'] };
    setFormData({...formData, questions: [...(formData.questions || []), q]});
    setNewQuestionLabel('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTrial(formData as TrialItem);
    setShowForm(false);
  };

  return (
    <div className="space-y-8 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">品牌商管理后台</h2>
          <p className="text-slate-500">定义深度问卷，同步上架外部App渠道</p>
        </div>
        <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
          <Plus size={18} />
          定义新活动
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="text-xl font-bold">发布新试用 & 定义问卷</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
            </div>
            <form onSubmit={handleFormSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="品牌名称" className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" onChange={e => setFormData({...formData, brand: e.target.value})} />
                <input required placeholder="产品名称" className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" onChange={e => setFormData({...formData, productName: e.target.value})} />
              </div>
              
              <div className="bg-blue-50 p-6 rounded-2xl space-y-4">
                <h4 className="text-sm font-bold text-blue-800 flex items-center gap-2"><ClipboardList size={16} />定义专属问卷问题</h4>
                <div className="flex gap-2">
                  <input placeholder="例如：您觉得气味如何？" className="flex-grow p-3 border border-blue-200 rounded-xl outline-none" value={newQuestionLabel} onChange={e => setNewQuestionLabel(e.target.value)} />
                  <button type="button" onClick={addQuestion} className="bg-blue-600 text-white px-4 rounded-xl text-sm font-bold">添加</button>
                </div>
                <div className="space-y-2">
                  {formData.questions?.map(q => (
                    <div key={q.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-blue-100 text-sm">
                      <span>{q.label}</span>
                      <button type="button" className="text-rose-500" onClick={() => setFormData({...formData, questions: formData.questions?.filter(i => i.id !== q.id)})}><X size={14} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">
                确认发布
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">项目概览</h3>
          <div className="space-y-3">
            {trials.map(trial => (
              <div key={trial.id} className={`p-4 rounded-2xl border transition-all ${selectedTrial?.id === trial.id ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-100'}`}>
                <div className="flex justify-between items-start mb-4" onClick={() => handleGenerateReport(trial)}>
                  <div className="font-bold cursor-pointer">{trial.productName}</div>
                  <ChevronRight size={16} className="opacity-40" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleGateSync(trial)} disabled={syncStatus[trial.id]} className={`flex-grow py-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 ${selectedTrial?.id === trial.id ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}>
                    <Globe size={12} />
                    {syncStatus[trial.id] ? '上架中...' : '上架亲邻App'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {!selectedTrial ? (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl h-full min-h-[500px] flex flex-col items-center justify-center p-12 text-center text-slate-400">
              <PieChart size={48} className="mb-4 opacity-20" />
              <p>点击左侧活动项，提取 AI 生成的问卷分析与消费者洞察</p>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm min-h-[600px] animate-in slide-in-from-right-10">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <p className="text-slate-500 font-medium tracking-tight">AI 正在深度分析调研数据...</p>
                </div>
              ) : report ? (
                <div className="space-y-8">
                  <header className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <Sparkles className="text-blue-600" size={24} />
                      <h3 className="text-xl font-bold">精准试用洞察报告</h3>
                    </div>
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full border border-blue-100 uppercase tracking-widest">PRO INSIGHT</span>
                  </header>
                  <p className="text-slate-700 leading-relaxed text-lg border-l-4 border-blue-600 pl-4">{report.summary}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <h5 className="text-xs font-bold text-emerald-800 mb-2 uppercase">正面因子</h5>
                      <ul className="text-xs text-emerald-700 space-y-1">
                        {report.topFeedback.positive.map((i: string) => <li key={i}>· {i}</li>)}
                      </ul>
                    </div>
                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                      <h5 className="text-xs font-bold text-rose-800 mb-2 uppercase">待优化项</h5>
                      <ul className="text-xs text-rose-700 space-y-1">
                        {report.topFeedback.negative.map((i: string) => <li key={i}>· {i}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="p-6 bg-slate-900 rounded-2xl text-white">
                    <h5 className="text-sm font-bold text-blue-400 mb-2">行动建议 (Action Plan)</h5>
                    <ul className="space-y-3">
                      {report.actionableInsights.map((i: string) => <li key={i} className="flex items-start gap-2 text-sm"><Send size={14} className="mt-1 shrink-0 text-blue-400" />{i}</li>)}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 text-slate-400">选择活动提取数据报告</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;
