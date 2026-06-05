import { Activity, Home, Calendar as CalendarIcon, BarChart3, Calculator } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HomeTab } from "./tabs/HomeTab";
import { PlanTab } from "./tabs/PlanTab";
import { ReviewTab } from "./tabs/ReviewTab";
import { ToolsTab } from "./tabs/ToolsTab";

const tabVariants = {
  initial: { opacity: 0, y: 10, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 25 } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.15 } }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"HOME" | "PLAN" | "REVIEW" | "TOOLS">("HOME");

  return (
    <div className="min-h-screen w-full flex justify-center bg-slate-50 sm:items-center relative font-sans">
      <main className="w-full max-w-[480px] min-h-screen sm:min-h-[850px] flex flex-col relative bg-gradient-to-b from-blue-50/50 to-white sm:rounded-[40px] sm:shadow-2xl overflow-hidden sm:border-[8px] sm:border-white">
        
        {/* Header */}
        <header className="flex flex-col items-center pt-8 pb-4 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-2">
            <Activity className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-800 to-blue-500 tracking-tight">
            全息训练引擎
          </h1>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto px-4 pb-24 custom-scrollbar relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              {activeTab === "HOME" && <HomeTab />}
              {activeTab === "PLAN" && <PlanTab />}
              {activeTab === "REVIEW" && <ReviewTab />}
              {activeTab === "TOOLS" && <ToolsTab />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-slate-100 pb-2 pt-2 px-6 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
          <div className="flex justify-between items-center pb-4 pt-1 max-w-sm mx-auto relative">
            <button onClick={() => setActiveTab("HOME")} className={`relative flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === "HOME" ? "text-blue-600 scale-105" : "text-slate-400 hover:text-slate-500"}`}>
              <div className={`p-1.5 rounded-xl transition-colors ${activeTab === "HOME" ? "bg-blue-50" : ""}`}>
                 <Home className="w-[22px] h-[22px]" strokeWidth={activeTab === "HOME" ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold">主页</span>
            </button>
            <button onClick={() => setActiveTab("PLAN")} className={`relative flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === "PLAN" ? "text-blue-600 scale-105" : "text-slate-400 hover:text-slate-500"}`}>
              <div className={`p-1.5 rounded-xl transition-colors ${activeTab === "PLAN" ? "bg-blue-50" : ""}`}>
                 <CalendarIcon className="w-[22px] h-[22px]" strokeWidth={activeTab === "PLAN" ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold">计划</span>
            </button>
            <button onClick={() => setActiveTab("REVIEW")} className={`relative flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === "REVIEW" ? "text-blue-600 scale-105" : "text-slate-400 hover:text-slate-500"}`}>
               <div className={`p-1.5 rounded-xl transition-colors ${activeTab === "REVIEW" ? "bg-blue-50" : ""}`}>
                 <BarChart3 className="w-[22px] h-[22px]" strokeWidth={activeTab === "REVIEW" ? 2.5 : 2} />
               </div>
              <span className="text-[10px] font-bold">复盘</span>
            </button>
            <button onClick={() => setActiveTab("TOOLS")} className={`relative flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === "TOOLS" ? "text-blue-600 scale-105" : "text-slate-400 hover:text-slate-500"}`}>
              <div className={`p-1.5 rounded-xl transition-colors ${activeTab === "TOOLS" ? "bg-blue-50" : ""}`}>
                 <Calculator className="w-[22px] h-[22px]" strokeWidth={activeTab === "TOOLS" ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold">计算</span>
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
