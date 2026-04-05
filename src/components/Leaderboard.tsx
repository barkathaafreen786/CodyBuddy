export function Leaderboard({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const users = [
    { rank: 1, name: "AlgoMaster99", score: 2450 },
    { rank: 2, name: "CoderGirl", score: 2320 },
    { rank: 3, name: "You", score: 1850, isCurrent: true },
    { rank: 4, name: "BugHunter", score: 1420 },
  ];

  return (
    <div className="flex-1 pb-24 px-4 pt-6 overflow-y-auto w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Global Ranking</h2>
      
      <div className="bg-[#121212] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        {users.map((u) => (
          <div key={u.rank} className={`flex items-center justify-between p-4 border-b border-white/5 last:border-0 ${u.isCurrent ? "bg-indigo-500/10" : ""}`}>
            <div className="flex items-center gap-4">
              <span className={`font-bold w-6 text-center ${u.rank === 1 ? 'text-yellow-400' : u.rank === 2 ? 'text-gray-300' : u.rank === 3 ? 'text-amber-600' : 'text-gray-500'}`}>
                {u.rank}
              </span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center border border-white/10">
                {u.name[0]}
              </div>
              <span className={`font-semibold ${u.isCurrent ? "text-indigo-400" : "text-gray-200"}`}>{u.name}</span>
            </div>
            <span className="font-mono text-sm text-emerald-400 font-bold">{u.score} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
