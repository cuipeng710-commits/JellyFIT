import { differenceInDays, format } from 'date-fns';
import { Target, CalendarDays, BarChart2 } from 'lucide-react';
import { START_DATE } from '../lib/store';

const TARGET_DATE = new Date(2026, 6, 12); // July 12, 2026 (Month is 0-indexed: 6 = July)

export function HomeTab() {
  const today = new Date();
  const daysLeft = differenceInDays(TARGET_DATE, today);
  const daysPassed = differenceInDays(today, START_DATE);
  
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300 relative z-10 w-full">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-400/20 rounded-full blur-xl -ml-5 -mb-5"></div>
        
        <h2 className="text-white/80 font-medium text-sm mb-1">DEXA 目标倒计时</h2>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-5xl font-extrabold text-white">{Math.max(0, daysLeft)}</span>
          <span className="text-blue-100 font-medium pb-1">天</span>
        </div>
        <div className="text-xs text-blue-200/80 font-medium flex justify-between items-center">
          <span>目标日期: 2026/07/12</span>
          <span>已进行: {Math.max(0, daysPassed)} 天</span>
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between">
          <div className="flex flex-col">
            <span className="text-blue-200/70 text-[10px]">总目标</span>
            <span className="text-white text-xs font-bold mt-0.5">主项平均 +2.5kg</span>
          </div>
          <div className="flex flex-col">
            <span className="text-blue-200/70 text-[10px]">体型指征</span>
            <span className="text-white text-xs font-bold mt-0.5">体脂 16% 持平</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-blue-200/70 text-[10px]">瘦体重</span>
            <span className="text-white text-xs font-bold mt-0.5">+0.5~1kg</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/60 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-white flex flex-col gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <CalendarDays className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-blue-950 text-sm mt-1">严格执行</h3>
          <p className="text-xs text-blue-900/60 leading-relaxed">
            每组最后一两次达到 RPE 8-9，宁轻勿重；动作质量 &gt; 重量。
          </p>
        </div>
        <div className="bg-white/60 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-white flex flex-col gap-2">
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <Target className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-orange-950 text-sm mt-1">饮食与恢复</h3>
          <p className="text-xs text-orange-900/60 leading-relaxed">
            热量盈余 200-300kcal，蛋白 120-130g。每晚睡眠 7-8 小时。
          </p>
        </div>
      </div>
    </div>
  );
}
