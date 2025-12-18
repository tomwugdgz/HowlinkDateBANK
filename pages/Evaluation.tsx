
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TrialItem, EvaluationData } from '../types';
import { Star, MessageSquare, AlertTriangle, ClipboardList } from 'lucide-react';

interface Props {
  trials: TrialItem[];
  onSubmit: (id: string, data: EvaluationData) => void;
}

const Evaluation: React.FC<Props> = ({ trials, onSubmit }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const trial = trials.find(t => t.id === id);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [intent, setIntent] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('MEDIUM');
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (!trial) return <div className="p-8 text-center">未找到项目</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return alert('请先给出评分');

    setSubmitting(true);
    setTimeout(() => {
      const data: EvaluationData = {
        trialId: trial.id,
        rating,
        usageExperience: comment,
        repurchaseIntent: intent,
        ageGroup: '25-35',
        familyStructure: '三口之家',
        customAnswers
      };
      onSubmit(trial.id, data);
      setSubmitting(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <header className="flex items-center gap-4 mb-8">
        <img src={trial.imageUrl} className="w-20 h-20 rounded-2xl object-cover shadow-sm border border-slate-100" />
        <div>
          <h2 className="text-2xl font-bold">{trial.productName}</h2>
          <p className="text-slate-500 text-sm">提交反馈激活 20 额外问卷积分</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
        {/* Basic Evaluation */}
        <div className="space-y-4">
          <label className="text-slate-900 font-bold block">1. 整体满意度评分</label>
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map(s => (
              <button key={s} type="button" onClick={() => setRating(s)} className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${rating >= s ? 'bg-amber-100 text-amber-500' : 'bg-slate-50 text-slate-300'}`}>
                <Star fill={rating >= s ? 'currentColor' : 'none'} size={24} />
              </button>
            ))}
          </div>
        </div>

        {/* Custom Questionnaire */}
        {trial.questions && trial.questions.length > 0 && (
          <div className="p-6 bg-blue-50 rounded-2xl space-y-6 border border-blue-100">
            <h4 className="font-bold text-blue-900 flex items-center gap-2">
              <ClipboardList size={18} />
              品牌定制调研 (额外 +20 积分)
            </h4>
            {trial.questions.map(q => (
              <div key={q.id} className="space-y-3">
                <label className="text-sm font-bold text-slate-700">{q.label}</label>
                {q.type === 'SELECT' ? (
                  <div className="flex flex-wrap gap-2">
                    {q.options?.map(opt => (
                      <button key={opt} type="button" onClick={() => setCustomAnswers({...customAnswers, [q.id]: opt})} className={`px-4 py-2 rounded-lg border text-sm transition-all ${customAnswers[q.id] === opt ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600'}`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none" onChange={e => setCustomAnswers({...customAnswers, [q.id]: e.target.value})} />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4">
          <label className="text-slate-900 font-bold block flex items-center gap-2">
            <MessageSquare size={18} className="text-blue-500" />
            详细体验（必填）
          </label>
          <textarea required rows={4} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="描述一下您的真实体验..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
        </div>

        <div className="bg-amber-50 p-4 rounded-xl flex items-start gap-3 border border-amber-100">
          <AlertTriangle className="text-amber-600 shrink-0" size={18} />
          <p className="text-xs text-amber-700">真实的反馈能帮助品牌改进。优秀评测用户可获得 500 积分大礼包。</p>
        </div>

        <button disabled={submitting || !comment} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 disabled:opacity-50">
          {submitting ? '提交中...' : '提交反馈，立即领积分'}
        </button>
      </form>
    </div>
  );
};

export default Evaluation;
