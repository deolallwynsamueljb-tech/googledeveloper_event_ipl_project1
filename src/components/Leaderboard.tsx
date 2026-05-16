import { Trophy, Medal, Target, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { LeaderboardEntry } from "../types";
import { cn } from "../lib/utils";

const MOCK_LEADERS: LeaderboardEntry[] = [
  { rank: 1, name: "CricketMaster_01", accuracy: 94, points: 12500 },
  { rank: 2, name: "DataDukt_99", accuracy: 91, points: 11200 },
  { rank: 3, name: "Fan_1337", accuracy: 89, points: 10450, isCurrentUser: true },
  { rank: 4, name: "SpinKing", accuracy: 87, points: 9800 },
  { rank: 5, name: "StumpBreaker", accuracy: 85, points: 8200 },
];

export function Leaderboard() {
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-black text-xl italic tracking-tighter">GLOBAL PREDICTOR RANKINGS</h3>
        <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
          <Target size={14} className="text-cricket-gold" />
          Season 2024/25
        </div>
      </div>

      <div className="space-y-3">
        {MOCK_LEADERS.map((leader) => (
          <motion.div 
            key={leader.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: leader.rank * 0.1 }}
            className={cn(
              "p-4 rounded-xl border flex items-center justify-between group transition-all",
              leader.isCurrentUser 
                ? "bg-cricket-gold/10 border-cricket-gold/40 shadow-[0_0_20px_rgba(234,179,8,0.1)]" 
                : "bg-white/5 border-white/5 hover:bg-white/10"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-8 h-8 rounded flex items-center justify-center font-mono font-black text-xs",
                leader.rank === 1 ? "bg-cricket-gold text-black" : 
                leader.rank === 2 ? "bg-gray-300 text-black" :
                leader.rank === 3 ? "bg-orange-400 text-black" : "bg-white/10 text-gray-400"
              )}>
                #{leader.rank}
              </div>
              <div>
                <p className={cn("text-sm font-bold", leader.isCurrentUser ? "text-white" : "text-gray-300")}>
                  {leader.name} {leader.isCurrentUser && "(YOU)"}
                </p>
                <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">{leader.accuracy}% ACCURACY RATIO</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display font-black text-lg italic text-white group-hover:text-cricket-gold transition-colors">
                {leader.points.toLocaleString()}
              </p>
              <p className="text-[8px] text-gray-600 font-black tracking-tighter">PREDICTION EQUITY</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 p-5 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 border border-indigo-500/30">
               <Trophy size={20} />
            </div>
            <div>
               <p className="text-xs font-bold text-white">Unlock Diamond Tier</p>
               <p className="text-[10px] text-gray-500">Reach 95% accuracy to qualify for Star Sports live panel access.</p>
            </div>
         </div>
         <ChevronRight size={20} className="text-gray-700" />
      </div>
    </div>
  );
}
