import { useSession, signOut } from "next-auth/react";
import { LogOut, User } from "lucide-react";

export function Profile({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const { data: session } = useSession();

  return (
    <div className="flex-1 pb-24 px-4 pt-8 overflow-y-auto w-full max-w-lg mx-auto flex flex-col">
      <div className="flex flex-col items-center justify-center mb-8">
        {session?.user?.image ? (
          <img src={session.user.image} className="w-24 h-24 rounded-full border-4 border-indigo-500/30 shadow-2xl mb-4" />
        ) : (
          <div className="w-24 h-24 rounded-full bg-white/5 border-4 border-white/10 flex items-center justify-center mb-4">
            <User className="w-10 h-10 text-gray-500" />
          </div>
        )}
        <h2 className="text-2xl font-bold text-white">{session?.user?.name || "Anonymous Player"}</h2>
        <p className="text-gray-400 text-sm">{session?.user?.email || "No email linked"}</p>
      </div>

      <div className="space-y-4 flex-1">
        <div className="bg-[#121212] border border-white/5 p-4 rounded-2xl flex justify-between items-center">
          <span className="font-medium text-gray-300">Level Progression</span>
          <span className="font-bold text-indigo-400">Level 5</span>
        </div>
        <div className="bg-[#121212] border border-white/5 p-4 rounded-2xl flex justify-between items-center">
          <span className="font-medium text-gray-300">Total XP</span>
          <span className="font-bold text-emerald-400">1850 XP</span>
        </div>
        <div className="bg-[#121212] border border-white/5 p-4 rounded-2xl flex justify-between items-center">
          <span className="font-medium text-gray-300">Algorithms Defeated</span>
          <span className="font-bold text-pink-400">14 Bosses</span>
        </div>
      </div>

      <button 
        onClick={() => signOut()}
        className="w-full mt-8 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all"
      >
        <LogOut className="w-5 h-5" />
        Logout securely
      </button>
    </div>
  );
}
