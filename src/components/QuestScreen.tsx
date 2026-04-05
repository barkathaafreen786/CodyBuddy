import { useStore } from "@/store/useStore";
import { problems } from "@/data/problems";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, UploadCloud } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function QuestScreen({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const { currentProblemIndex, nextProblem, prevProblem, codes, setCode } = useStore();
  const problem = problems[currentProblemIndex];
  
  const [slideDir, setSlideDir] = useState(0); 
  const [success, setSuccess] = useState(false);

  const handleNext = () => {
    setSlideDir(1);
    nextProblem();
    setSuccess(false);
  };

  const handlePrev = () => {
    setSlideDir(-1);
    prevProblem();
    setSuccess(false);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(problem.id, e.target.value);
  };

  const currentCode = codes[problem.id] ?? problem.starterCode;

  const handleSubmit = () => {
    setTimeout(() => {
      setSuccess(true);
    }, 800);
  };

  return (
    <div className="flex-1 relative overflow-hidden flex flex-col bg-[#0A0A0A] w-full max-w-lg mx-auto">
      <AnimatePresence initial={false} custom={slideDir} mode="wait">
        <motion.div
          key={problem.id}
          custom={slideDir}
          initial={{ x: slideDir > 0 ? "100%" : "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: slideDir > 0 ? "-100%" : "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute inset-0 flex flex-col pt-4 px-4 overflow-y-auto pb-48"
        >
          {/* Problem Details */}
          <div className="mb-6">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 mt-2">Active Boss Battle</h3>
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{problem.title}</h1>
              <span className={cn("text-xs font-bold px-3 py-1 rounded-full border", 
                problem.difficulty === "Easy" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                problem.difficulty === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                "bg-red-500/10 text-red-400 border-red-500/20"
              )}>
                {problem.difficulty}
              </span>
            </div>
            <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed bg-[#121212] p-4 rounded-xl border border-white/5">
              {problem.description}
            </p>
          </div>

          {/* Code Editor Surface */}
          <div className="flex-1 min-h-[300px] flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#121212] shadow-2xl relative">
            <div className="h-10 bg-[#1A1A1A] border-b border-white/5 flex items-center px-4 justify-between text-xs text-muted-foreground">
              <span className="font-mono text-primary flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span> solution.js</span>
              <span className="opacity-50">JavaScript</span>
            </div>
            
            <textarea
              value={currentCode}
              onChange={handleCodeChange}
              className="flex-1 bg-transparent text-indigo-100 p-4 font-mono text-sm resize-none focus:outline-none placeholder:text-gray-700 w-full"
              placeholder="Write your logic to defeat this algorithm..."
              spellCheck={false}
            />
          </div>
          
          {success && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex flex-col items-center justify-center text-center space-y-2 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
            >
              <h2 className="text-emerald-400 font-black text-xl tracking-wider">BOSS DEFEATED! ⚔️</h2>
              <span className="text-sm font-bold text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full">+150 XP Gained</span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Swipe Controls (Arrows overlay) */}
      <div className="absolute top-[40%] -translate-y-1/2 left-0 right-0 px-2 flex justify-between pointer-events-none z-20">
        {currentProblemIndex > 0 ? (
          <button onClick={handlePrev} className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/80 text-white shadow-lg transition-transform active:scale-95">
            <ChevronLeft className="w-6 h-6" />
          </button>
        ) : <div/>}
        
        {currentProblemIndex < problems.length - 1 ? (
           <button onClick={handleNext} className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/80 text-white shadow-lg transition-transform active:scale-95">
           <ChevronRight className="w-6 h-6" />
         </button>
        ) : <div />}
      </div>

      {/* Sticky Bottom Actions - Restructured to not overlap bottom nav */}
      <div className="absolute bottom-20 left-0 right-0 p-4 flex gap-3 z-30">
        <button className="flex-1 flex items-center justify-center gap-2 bg-[#1A1A1A] border border-white/10 text-white py-3.5 rounded-xl font-bold shadow-sm transition-transform active:scale-95 hover:bg-[#252525]">
          <Play className="w-4 h-4 fill-current" />
          Test
        </button>
        <button 
          onClick={handleSubmit}
          className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3.5 rounded-xl font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-transform active:scale-95 relative overflow-hidden group"
        >
          <UploadCloud className="w-4 h-4" />
          Submit Code
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:animate-shimmer" />
        </button>
      </div>
    </div>
  );
}
