
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, Target, CheckCircle2 } from 'lucide-react';

const data = [
  { name: '1月', active: 150, completion: 70, cost: 15 },
  { name: '2月', active: 320, completion: 72, cost: 14 },
  { name: '3月', active: 580, completion: 75, cost: 13 },
  { name: '4月', active: 850, completion: 78, cost: 12 },
  { name: '5月', active: 1100, completion: 82, cost: 12 },
];

const StatCard = ({ title, value, icon, color, trend }: { title: string, value: string, icon: React.ReactNode, color: string, trend?: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
      {trend && <span className="text-green-500 text-xs font-bold">{trend}</span>}
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC<{ evaluations: any[] }> = ({ evaluations }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="App 月活提升" value="+45.8%" icon={<TrendingUp size={24} className="text-blue-600" />} color="bg-blue-50" trend="↑ 12%" />
        <StatCard title="评测完成率" value="78.2%" icon={<CheckCircle2 size={24} className="text-emerald-600" />} color="bg-emerald-50" trend="↑ 5%" />
        <StatCard title="人均评测成本" value="¥ 12.0" icon={<Target size={24} className="text-purple-600" />} color="bg-purple-50" trend="↓ 8%" />
        <StatCard title="实名住户总数" value="3,240万" icon={<Users size={24} className="text-orange-600" />} color="bg-orange-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Users size={20} className="text-blue-600" />
            用户增长趋势 (MAU)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="active" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorActive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-emerald-600" />
            闭环转化效率
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Line type="monotone" dataKey="completion" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold mb-2">CEO 战略视角</h2>
          <p className="opacity-90">
            我们不仅仅是在派发试用品，更是在通过每一个真实社区行为，构建不可逾越的数据资产护城河。
            当前 3000万+ 用户规模下，单次精准派发的价值已经比传统线上流量高出 4.2 倍。
          </p>
        </div>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors whitespace-nowrap">
          下载季度报告
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
