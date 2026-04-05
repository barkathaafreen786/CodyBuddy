import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { Flame, Star, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";

export function Dashboard({ onNavigate }: { onNavigate: (s: string) => void }) {
  const { data: session } = useSession();
  const { streak } = useStore();

  return (
    <div className="flex-1 pb-24 px-4 pt-6 overflow-y-auto w-full max-w-lg mx-auto">
      {/* Header Profile */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          {session?.user?.image ? (
            <img src={session.user.image} className="w-12 h-12 rounded-full border-2 border-indigo-500/50" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border-2 border-indigo-500/50">
              <span className="font-bold text-indigo-400">C</span>
            </div>
          )}
          <div>
            <h2 className="text-white font-bold">{session?.user?.name || "Player 1"}</h2>
            <div className="text-xs text-indigo-400 font-medium">Level 5 Novice</div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-1 bg-orange-500/10 px-3 py-1.5 rounded-full border border-orange-500/20">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-bold text-orange-500">{streak}</span>
          </div>
          <div className="flex items-center gap-1 bg-yellow-500/10 px-3 py-1.5 rounded-full border border-yellow-500/20">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-bold text-yellow-500">120</span>
          </div>
        </div>
      </div>

      {/* Main Quest Banner */}
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Current Quest</h3>
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onNavigate('quest')}
        className="w-full text-left bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 p-5 rounded-2xl relative overflow-hidden backdrop-blur-md shadow-lg group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Star className="w-24 h-24" />
        </div>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-1">Arrays \u0026 Hashing</h1>
          <p className="text-sm text-indigo-200 mb-4">Complete 3 algorithms to unlock the boss battle.</p>
          <div className="flex items-center justify-between">
            <div className="flex-1 bg-black/50 h-2 rounded-full overflow-hidden mr-4">
              <div className="bg-indigo-500 h-full w-1/3" />
            </div>
            <span className="text-xs font-bold text-indigo-400">1/3</span>
          </div>
        </div>
      </motion.button>
      
      {/* Daily Challenges */}
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-8 mb-3">Daily Challenges</h3>
      <div className="space-y-3">
        {[1,2].map((i) => (
          <div key={i} className="flex items-center justify-between bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Solve 2 Easy Problems</h4>
                <p className="text-xs text-gray-400">+50 XP</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center">
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
