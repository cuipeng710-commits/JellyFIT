import { useState } from 'react';
import { RAW_PLAN_DATA } from '../data/planData';
import { useStore } from '../lib/store';
import { Check, ChevronDown, ChevronUp, Dumbbell, Flame, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const contentVariants = {
  initial: { opacity: 0, scale: 0.96, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 25 } },
  exit: { opacity: 0, scale: 0.96, y: -10, transition: { duration: 0.15 } }
};

export function PlanTab() {
  const { logs, saveSet } = useStore();
  const [activeWeek, setActiveWeek] = useState(1);
  const [activeDay, setActiveDay] = useState(1); // 1 to 7

  const weekData = RAW_PLAN_DATA.find(w => w.id === activeWeek);
  const dayData = weekData?.days.find(d => d.dayOfWeek === activeDay);

  const [expandedEx, setExpandedEx] = useState<string | null>(null);

  const toggleEx = (id: string) => {
    setExpandedEx(prev => prev === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-300 w-full relative z-10 pb-20">
      {/* Week Selector */}
      <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {RAW_PLAN_DATA.map(w => (
          <button
            key={w.id}
            onClick={() => { setActiveWeek(w.id); setActiveDay(1); setExpandedEx(null); }}
            className={`px-4 py-2 rounded-xl whitespace-nowrap text-xs font-bold transition-all border ${
              activeWeek === w.id 
                ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                : 'bg-white/60 text-blue-900/60 border-white hover:bg-white'
            }`}
          >
            {w.name}
          </button>
        ))}
      </div>

      {/* Day Selector */}
      <div className="grid grid-cols-7 gap-1 bg-white/40 p-1 rounded-2xl backdrop-blur-md border border-white">
        {[1, 2, 3, 4, 5, 6, 7].map(day => {
          const isRest = !weekData?.days.some(d => d.dayOfWeek === day);
          return (
            <button
              key={day}
              onClick={() => { setActiveDay(day); setExpandedEx(null); }}
              className={`flex flex-col items-center py-2 rounded-xl transition-all ${
                activeDay === day 
                  ? 'bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] text-blue-600' 
                  : 'text-blue-900/50 hover:bg-white/50'
              }`}
            >
              <span className="text-[10px] font-bold">周{['一','二','三','四','五','六','日'][day-1]}</span>
              {isRest && <span className="w-1 h-1 rounded-full bg-orange-400 mt-1"></span>}
            </button>
          )
        })}
      </div>

      {/* Exercise List */}
      <div className="flex flex-col gap-3 mt-2 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeWeek}-${activeDay}`}
            variants={contentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex flex-col gap-3 w-full"
          >
            {!dayData ? (
          <div className="bg-white/60 rounded-2xl p-8 text-center border border-white">
            <p className="text-sm font-bold text-orange-600">本周日完全休息</p>
            <p className="text-xs text-blue-900/50 mt-2">点击『复盘统计』填写本周总结</p>
          </div>
            ) : (
              dayData.exercises.map((ex, exIndex) => {
                const isExpanded = expandedEx === ex.id;
                const logKey = `${activeWeek}_${dayData.id}_${ex.id}`;
                const exLogs = logs[logKey] || {};
                
                const ExIcon = ex.type === '主' ? Dumbbell : ex.type === '辅' ? Flame : Activity;
                const iconColor = ex.type === '主' ? 'text-blue-500' : ex.type === '辅' ? 'text-orange-500' : 'text-green-500';
            
            // Check if all sets are completed
            let allCompleted = true;
            for(let i=0; i<ex.sets; i++) {
              if(!exLogs[i]?.completed) allCompleted = false;
            }

            return (
              <div key={ex.id} className="bg-white/80 rounded-2xl overflow-hidden border border-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-md transition-all">
                <button 
                  onClick={() => toggleEx(ex.id)}
                  className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      allCompleted ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {allCompleted ? <Check className="w-4 h-4" /> : exIndex + 1}
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <ExIcon className={`w-4 h-4 ${iconColor}`} />
                        <span className="font-bold text-blue-950 text-sm">{ex.name}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                          ex.type === '主' ? 'bg-blue-100 text-blue-600' :
                          ex.type === '辅' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'
                        }`}>
                          {ex.type}
                        </span>
                      </div>
                      <span className="text-xs text-blue-900/60 mt-0.5 font-medium">
                        目标: {ex.defaultWeight}kg × {ex.defaultReps}次 • RPE {ex.rpe}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-blue-900/40" /> : <ChevronDown className="w-5 h-5 text-blue-900/40" />}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-blue-50/30 border-t border-blue-100/50 flex flex-col gap-3">
                    <div className="flex justify-between items-center text-[10px] font-bold text-blue-900/40 px-2">
                      <span className="w-8 text-center">组数</span>
                      <span className="flex-1 text-center">实际重量 (kg)</span>
                      <span className="flex-1 text-center">实际次数</span>
                      <span className="w-10 text-center">完成</span>
                    </div>

                    {[...Array(ex.sets)].map((_, sIdx) => {
                      const currentLog = exLogs[sIdx] || { weight: ex.defaultWeight, reps: ex.defaultReps, completed: false };

                      return (
                        <div key={sIdx} className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm border border-blue-50">
                          <span className="w-8 text-center text-xs font-bold text-blue-900/40">{sIdx + 1}</span>
                          <input 
                            type="number"
                            className="flex-1 bg-gray-50 border border-gray-100 rounded-lg py-1.5 text-center text-sm font-bold text-blue-950 outline-none focus:ring-2 focus:ring-blue-400"
                            value={currentLog.weight}
                            onChange={(e) => saveSet(logKey, sIdx, { ...currentLog, weight: e.target.value })}
                            placeholder={ex.defaultWeight}
                          />
                          <input 
                            type="text"
                            className="flex-1 bg-gray-50 border border-gray-100 rounded-lg py-1.5 text-center text-sm font-bold text-blue-950 outline-none focus:ring-2 focus:ring-blue-400"
                            value={currentLog.reps}
                            onChange={(e) => saveSet(logKey, sIdx, { ...currentLog, reps: e.target.value })}
                            placeholder={ex.defaultReps}
                          />
                          <button 
                            className={`w-10 h-8 rounded-lg flex items-center justify-center transition-all ${
                              currentLog.completed ? 'bg-green-500 text-white shadow-md shadow-green-500/20 scale-105' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                            }`}
                            onClick={() => saveSet(logKey, sIdx, { ...currentLog, completed: !currentLog.completed })}
                          >
                            <Check className="w-4 h-4" strokeWidth={3} />
                          </button>
                        </div>
                      )
                    })}

                    <div className="mt-2 flex justify-between text-[10px] text-blue-900/50 bg-white/50 px-3 py-2 rounded-lg">
                      <span>组间休息: {ex.rest}</span>
                      <span>备注: {ex.note || '无'}</span>
                    </div>
                  </div>
                )}
              </div>
            )
          })
        )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
