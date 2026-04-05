import { Home, Compass, Trophy, Gift, User } from 'lucide-react';
import { cn } from "@/lib/utils";

export function BottomNav({ activeScreen, onNavigate }: { activeScreen: string, onNavigate: (s: string) => void }) {
  const navs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'quest', icon: Compass, label: 'Quests' },
    { id: 'leaderboard', icon: Trophy, label: 'Rank' },
    { id: 'rewards', icon: Gift, label: 'Rewards' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0A0A0A]/90 backdrop-blur-xl border-t border-white/5 pb-safe z-50">
      <div className="flex items-center justify-around px-2 py-3">
        {navs.map((n) => {
           const Icon = n.icon;
           const isActive = activeScreen === n.id;
           return (
             <button 
               key={n.id} 
               onClick={() => onNavigate(n.id)} 
               className={cn("flex flex-col items-center justify-center transition-all w-16", 
                 isActive ? "text-indigo-400 -translate-y-1" : "text-gray-500 hover:text-gray-300"
               )}
             >
                <Icon className={cn("w-6 h-6", isActive && "drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]")} />
                <span className={cn("text-[10px] font-semibold mt-1", isActive ? "opacity-100" : "opacity-0 text-[0px]")}>
                  {n.label}
                </span>
             </button>
           )
        })}
      </div>
    </nav>
  );
}
