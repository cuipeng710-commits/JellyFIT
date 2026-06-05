import { useState, useMemo } from 'react';
import { useStore, START_DATE, getDateForWorkout } from '../lib/store';
import { RAW_PLAN_DATA } from '../data/planData';
import { FloatingInput } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { format, subDays, addDays } from 'date-fns';
import { Calendar } from 'lucide-react';

export function ReviewTab() {
  const { reviews, saveReview, getStatsForRange } = useStore();
  const [activeWeek, setActiveWeek] = useState(1);
  
  // Review form states for activeWeek
  const currentReview = reviews[activeWeek] || { weight: '', waist: '', progress: '', problem: '', adjustment: '' };

  const handleChange = (field: keyof typeof currentReview, value: string) => {
    saveReview(activeWeek, { ...currentReview, [field]: value });
  };

  // Stats selection
  const [dateRangeStr, setDateRangeStr] = useState('7'); // '7', '14', '30', 'all'
  
  const stats = useMemo(() => {
    const end = new Date();
    let start = new Date();
    
    if (dateRangeStr === 'all') {
      start = START_DATE;
    } else {
      const days = parseInt(dateRangeStr);
      start = subDays(end, days);
    }
    
    return getStatsForRange(start, addDays(end, 1));
  }, [dateRangeStr, getStatsForRange]);

  const chartData = [
    { name: '总组数', value: stats.totalSets, color: '#0A84FF' },
    { name: '总次数', value: stats.totalReps, color: '#30D158' },
    { name: '总容量(kg)', value: Math.round(stats.totalVolume), color: '#FF9F0A' }
  ];

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300 w-full relative z-10 pb-20">
      
      {/* Target Stats Chart */}
      <div className="bg-white/80 rounded-3xl p-5 shadow-sm border border-white backdrop-blur-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-blue-950">数据统计柱形图</h2>
          <select 
            className="bg-blue-50 border-none text-xs font-bold text-blue-600 rounded-lg py-1.5 px-2 outline-none"
            value={dateRangeStr}
            onChange={(e) => setDateRangeStr(e.target.value)}
          >
            <option value="7">过去 7 天</option>
            <option value="14">过去 14 天</option>
            <option value="30">过去 30 天</option>
            <option value="all">自定义(全部)</option>
          </select>
        </div>

        <div className="h-48 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: 'rgba(10, 132, 255, 0.05)' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '12px', fontWeight: 'bold', color: '#1e293b' }}
              />
              <Bar dataKey="value" radius={[6, 6, 6, 6]} barSize={36}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Review Form */}
      <div className="bg-white/80 rounded-3xl p-5 shadow-sm border border-white backdrop-blur-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-blue-950">周日复盘记录</h2>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-3 custom-scrollbar">
          {RAW_PLAN_DATA.map(w => {
            // Find Sunday date
            const sundayDate = getDateForWorkout(w.id, 7);
            return (
              <button
                key={w.id}
                onClick={() => setActiveWeek(w.id)}
                className={`px-4 py-2 flex flex-col items-center justify-center rounded-xl whitespace-nowrap transition-all border shrink-0 ${
                  activeWeek === w.id 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                    : 'bg-white/60 text-blue-900/60 border-white hover:bg-white'
                }`}
              >
                <span className="text-xs font-bold">{w.name}</span>
                <span className={`text-[10px] ${activeWeek === w.id ? 'text-blue-200' : 'text-blue-900/40'}`}>
                  {format(sundayDate, 'MM月dd日')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-col gap-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
             <FloatingInput
                label="体重 (kg)"
                type="number"
                value={currentReview.weight}
                onChange={(e) => handleChange('weight', e.target.value)}
                inputMode="decimal"
              />
              <FloatingInput
                label="腰围 (cm)"
                type="number"
                value={currentReview.waist}
                onChange={(e) => handleChange('waist', e.target.value)}
                inputMode="decimal"
              />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-blue-900/60 ml-1">本周主项进步</label>
            <textarea 
              className="bg-white border border-blue-100 rounded-xl p-3 text-sm text-blue-950 outline-none focus:ring-2 focus:ring-blue-400 min-h-[60px] resize-none shadow-inner"
              placeholder="例如：卧推达到目标次数"
              value={currentReview.progress}
              onChange={e => handleChange('progress', e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-blue-900/60 ml-1">本周问题 (卡点/睡眠/蛋白)</label>
            <textarea 
              className="bg-white border border-blue-100 rounded-xl p-3 text-sm text-blue-950 outline-none focus:ring-2 focus:ring-blue-400 min-h-[60px] resize-none shadow-inner"
              placeholder="例如：睡眠不足，动作卡住"
              value={currentReview.problem}
              onChange={e => handleChange('problem', e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-blue-900/60 ml-1">下周调整</label>
            <textarea 
              className="bg-white border border-blue-100 rounded-xl p-3 text-sm text-blue-950 outline-none focus:ring-2 focus:ring-blue-400 min-h-[60px] resize-none shadow-inner"
              placeholder="例如：降低重量，增加恢复"
              value={currentReview.adjustment}
              onChange={e => handleChange('adjustment', e.target.value)}
            />
          </div>

          <div className="text-[10px] text-blue-900/40 bg-blue-50/50 p-2 rounded-lg font-medium">
            复盘要点：① 主项重量是否达标 ② 是否全程 RPE 8-9 ③ 哪些动作卡住 ④ 蛋白/睡眠是否到位
          </div>
        </div>
      </div>

    </div>
  );
}
