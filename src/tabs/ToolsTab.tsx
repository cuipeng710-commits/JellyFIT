import { useState, useRef, useMemo, useEffect } from "react";
import { calculate1RM, calculateTargetWeight, RPE_CHART, snapWeight, getMultiplier } from "../lib/math";
import { GlassCard, FloatingInput, PrimaryButton } from "../components/ui";
import { Calculator, Target } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const subTabVariants = {
  initial: { opacity: 0, scale: 0.96, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 25 } },
  exit: { opacity: 0, scale: 0.96, y: -10, transition: { duration: 0.15 } }
};

export function ToolsTab() {
  const [activeSubTab, setActiveSubTab] = useState<"1RM" | "TARGET">("1RM");
  
  // Shared State
  const [global1RM, setGlobal1RM] = useState<string>("");
  const [plateIncrement, setPlateIncrement] = useState<number>(2.5);

  // 1RM State
  const [weight, setWeight] = useState<string>("");
  const [reps, setReps] = useState<string>("");
  const [rpe, setRpe] = useState<string>("10");
  const [exact1RM, setExact1RM] = useState<number | null>(null);

  // Target State
  const [targetReps, setTargetReps] = useState<string>("");
  const [targetRpe, setTargetRpe] = useState<string>("8");
  const [resultTarget, setResultTarget] = useState<number | null>(null);
  const [targetExact, setTargetExact] = useState<number | null>(null);
  const [targetPct, setTargetPct] = useState<number | null>(null);

  // Chart State
  const [selectedCell, setSelectedCell] = useState<{ rep: number; rpe: number } | null>(null);
  const chartCellRef = useRef<HTMLTableCellElement>(null);

  useEffect(() => {
    if (activeSubTab === "TARGET" && chartCellRef.current) {
      setTimeout(() => {
        chartCellRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }, 300);
    }
  }, [activeSubTab, selectedCell]);

  const handleCalculate1RM = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps, 10);
    const rp = parseFloat(rpe);
    if (!isNaN(w) && !isNaN(r) && !isNaN(rp)) {
      const rm = calculate1RM(w, r, rp);
      setExact1RM(rm);
      setGlobal1RM(rm.toFixed(1));
      setActiveSubTab("TARGET");
    }
  };

  const handleCalculateTarget = () => {
    const orm = parseFloat(global1RM);
    const tr = parseInt(targetReps, 10);
    const trp = parseFloat(targetRpe);
    if (!isNaN(orm) && !isNaN(tr) && !isNaN(trp)) {
      const targetW = calculateTargetWeight(orm, tr, trp);
      setTargetExact(targetW);
      setResultTarget(snapWeight(targetW, plateIncrement));
      const mult = getMultiplier(tr, trp);
      setTargetPct(mult * 100);
      setSelectedCell({ rep: tr, rpe: trp });
    }
  };

  const rpes = useMemo(() => [10, 9.5, 9.0, 8.5, 8.0, 7.5, 7.0, 6.5, 6.0], []);
  const repsList = useMemo(() => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], []);
  const rmNum = parseFloat(global1RM);
  const isValidRM = !isNaN(rmNum) && rmNum > 0;

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300 w-full relative z-10 pb-20">
      <div className="relative flex bg-blue-100/40 p-1 rounded-xl mx-auto w-full max-w-[240px] shadow-inner border border-blue-200/50">
        <div 
          className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-sm transition-transform duration-300 cubic-bezier(0.4, 0, 0.2, 1) ${
            activeSubTab === "1RM" ? "translate-x-0" : "translate-x-full ml-2"
          }`} 
        />
        <button
          onClick={() => setActiveSubTab("1RM")}
          className={`relative flex-1 py-2 text-xs font-bold transition-colors z-10 ${
            activeSubTab === "1RM" ? "text-blue-700" : "text-blue-900/50 hover:text-blue-900/80"
          }`}
        >
          推算 1RM
        </button>
        <button
          onClick={() => setActiveSubTab("TARGET")}
          className={`relative flex-1 py-2 text-xs font-bold transition-colors z-10 ${
            activeSubTab === "TARGET" ? "text-blue-700" : "text-blue-900/50 hover:text-blue-900/80"
          }`}
        >
          目标重量
        </button>
      </div>

      <div className="relative w-full pb-2">
        <AnimatePresence mode="wait">
          {activeSubTab === "1RM" && (
            <motion.div
              key="1RM"
              variants={subTabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <GlassCard withGlow className="flex gap-5 flex-col">
                <div className="text-center mb-2">
                  <h2 className="text-xl font-bold text-blue-950">估算极限 (1RM)</h2>
                  <p className="text-xs text-blue-900/50 mt-1">换算你的绝对力量</p>
                </div>

                <FloatingInput label="训练重量 (kg)" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} inputMode="decimal" />
                <FloatingInput label="完成次数 (次)" type="number" value={reps} onChange={(e) => setReps(e.target.value)} inputMode="numeric" />
                <FloatingInput label="RPE (6-10)" type="number" step="0.5" min="6" max="10" value={rpe} onChange={(e) => setRpe(e.target.value)} inputMode="decimal" />

                <PrimaryButton onClick={handleCalculate1RM} className="mt-2 flex justify-center items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  计算极限
                </PrimaryButton>
              </GlassCard>
            </motion.div>
          )}

          {activeSubTab === "TARGET" && (
            <motion.div
              key="TARGET"
              variants={subTabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex flex-col gap-6"
            >
              <GlassCard withGlow className="flex gap-5 flex-col">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-blue-950">目标负荷计算</h2>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-blue-900/50 font-semibold mb-1">配重盘刻度</span>
                    <select
                      className="bg-white/50 border border-white rounded-lg text-xs font-bold text-blue-900 outline-none p-1"
                      value={plateIncrement}
                      onChange={(e) => setPlateIncrement(parseFloat(e.target.value))}
                    >
                      <option value={2.5}>2.5 kg</option>
                      <option value={1.25}>1.25 kg</option>
                      <option value={1.0}>1.0 kg</option>
                      <option value={0}>精确</option>
                    </select>
                  </div>
                </div>

                <FloatingInput label="最大极限重量 (1RM kg)" type="number" value={global1RM} onChange={(e) => setGlobal1RM(e.target.value)} inputMode="decimal" />
                
                <div className="grid grid-cols-2 gap-3">
                  <FloatingInput label="目标次数" type="number" value={targetReps} onChange={(e) => setTargetReps(e.target.value)} inputMode="numeric" />
                  <FloatingInput label="目标RPE" type="number" step="0.5" min="6" max="10" value={targetRpe} onChange={(e) => setTargetRpe(e.target.value)} inputMode="decimal" />
                </div>

                <PrimaryButton onClick={handleCalculateTarget} className="mt-2 flex justify-center items-center gap-2">
                  <Target className="w-5 h-5" />
                  生成重量
                </PrimaryButton>

                {resultTarget !== null && targetExact !== null && (
                  <div className="mt-2 bg-white/60 p-5 rounded-2xl border border-blue-200 flex flex-col items-center justify-center shadow-inner relative overflow-hidden">
                    <span className="text-xs font-bold text-blue-900/50 mb-1 z-10">推荐训练重量 ({targetPct?.toFixed(1)}%)</span>
                    <div className="flex items-baseline gap-1 z-10">
                      <span className="text-4xl font-extrabold text-blue-600">{resultTarget.toFixed(1)}</span>
                      <span className="text-lg font-bold text-blue-900/60">kg</span>
                    </div>
                  </div>
                )}
              </GlassCard>

              {/* RPE Grid Table */}
              <div className="w-full relative glass-panel rounded-2xl overflow-hidden shadow-sm border border-white border-opacity-70 p-0.5 mt-[-10px]">
                 <div className="bg-white/40 border-b border-white px-4 py-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-blue-900/70">RPE 动态对照表</span>
                    <span className="text-[10px] bg-blue-100 text-blue-600 px-2 rounded-full font-bold">1RM: {isValidRM ? global1RM : "--"} kg</span>
                  </div>
                  <div className="overflow-x-auto w-full max-h-[50vh] custom-scrollbar rounded-b-[14px]">
                    <table className="w-full text-center border-collapse min-w-[700px]">
                      <thead className="sticky top-0 z-20">
                        <tr>
                          <th className="sticky left-0 z-30 p-2 bg-blue-50 border-b border-r border-blue-600/10 text-xs font-bold text-blue-900/70">Reps</th>
                          {rpes.map((c) => (
                            <th key={c} className={`p-2 border-b border-blue-600/10 text-[11px] font-bold ${selectedCell?.rpe === c ? "bg-blue-200/60 text-blue-600" : "bg-blue-50/90 text-blue-900/70"}`}>
                              RPE {c.toFixed(1)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {repsList.map((r) => (
                          <tr key={r}>
                            <td className={`sticky left-0 z-10 p-2 border-r border-b border-blue-600/5 text-xs font-semibold ${selectedCell?.rep === r ? "bg-blue-200/60 text-blue-600" : "bg-blue-50/95 text-blue-900"}`}>{r} rep{r > 1 ? 's' : ''}</td>
                            {rpes.map((c) => {
                              const pct = RPE_CHART[c]?.[r] || 0;
                              const rawWeight = isValidRM ? (rmNum * pct) / 100 : 0;
                              const displayWeight = isValidRM ? snapWeight(rawWeight, plateIncrement).toFixed(1) : "-";
                              const isSelected = selectedCell?.rep === r && selectedCell?.rpe === c;
                              const inCross = selectedCell?.rep === r || selectedCell?.rpe === c;
                              return (
                                <td key={`${r}-${c}`} ref={isSelected ? chartCellRef : null} onClick={() => {
                                  setTargetReps(r.toString()); setTargetRpe(c.toString()); setSelectedCell({ rep: r, rpe: c });
                                  if (isValidRM) {
                                    const newW = calculateTargetWeight(rmNum, r, c);
                                    setResultTarget(snapWeight(newW, plateIncrement)); setTargetExact(newW); setTargetPct(pct);
                                  }
                                }} className={`p-2 border-b border-blue-600/5 cursor-pointer ${isSelected ? "bg-white rounded-md shadow-md ring-2 ring-blue-600" : inCross ? "bg-blue-100/60" : "bg-transparent"}`}>
                                  <div className="flex flex-col items-center">
                                    <span className={`font-bold transition-all ${isSelected ? "text-blue-600 text-[15px]" : inCross ? "text-blue-900 text-[14px]" : "text-blue-900/80 text-[13px]"}`}>{displayWeight}</span>
                                    <span className={`text-[9px] ${isSelected ? "text-blue-500 font-bold" : "text-blue-900/40"}`}>{pct}%</span>
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
