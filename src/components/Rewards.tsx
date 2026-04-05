import { Gift, Award } from "lucide-react";

export function Rewards({ onNavigate }: { onNavigate?: (s: string) => void }) {
  return (
    <div className="flex-1 pb-24 px-4 pt-6 overflow-y-auto w-full max-w-lg mx-auto">
      <div className="flex flex-col items-center justify-center py-10">
        <div className="w-24 h-24 rounded-full bg-pink-500/20 flex flex-col items-center justify-center border-4 border-pink-500/50 mb-6 shadow-[0_0_50px_rgba(236,72,153,0.3)] animate-pulse">
          <Gift className="w-10 h-10 text-pink-400" />
        </div>
        <h2 className="text-3xl font-bold mb-2">Rewards Center</h2>
        <p className="text-gray-400 text-center text-sm">Exchange your hard-earned XP for exclusive app themes, badges, and AI boosts!</p>
      </div>

      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-4 mb-4">Your Badges</h3>
      <div className="grid grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="aspect-square bg-[#121212] border border-white/5 rounded-2xl flex flex-col items-center justify-center p-2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
            <Award className="w-8 h-8 text-yellow-500 mb-2" />
            <span className="text-[10px] font-bold text-center leading-tight">Locked</span>
          </div>
        ))}
      </div>
    </div>
  );
}
