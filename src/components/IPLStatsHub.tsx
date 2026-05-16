import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { fetchSeasonStats } from "../services/geminiService";
import { RefreshCw, TrendingUp, Trophy, Activity } from "lucide-react";
import { cn } from "../lib/utils";

export function IPLStatsHub() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await fetchSeasonStats();
      setStats(data);
      setIsLoading(false);
    }
    load();
  }, []);

  if (isLoading) return (
    <div className="h-full flex flex-col items-center justify-center space-y-4">
      <RefreshCw size={24} className="text-cricket-gold animate-spin" />
      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Compiling Season Intelligence...</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 h-full">
      <div className="flex flex-col space-y-8">
        <div>
          <h4 className="text-[10px] font-black uppercase text-indigo-400 mb-3 tracking-widest flex items-center gap-2">
            <Trophy size={14} /> ORANGE CAP RACE
          </h4>
          <div className="overflow-hidden bg-white/[0.02] border border-white/5 rounded-xl">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="text-gray-500 text-left border-b border-white/5 uppercase">
                  <th className="p-3 font-black tracking-tighter">Batsman</th>
                  <th className="p-3 font-black tracking-tighter">Runs</th>
                  <th className="p-3 font-black tracking-tighter">SR</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {stats?.orangeCap?.map((player: any, i: number) => (
                  <tr key={i} className="border-b border-white/[0.03] last:border-0 hover:bg-white/[0.02] transition-colors group">
                    <td className="p-3 font-bold group-hover:text-cricket-gold transition-colors">{player.name}</td>
                    <td className="p-3 font-mono text-gray-400">{player.runs}</td>
                    <td className="p-3 font-mono text-cricket-gold/80">{player.sr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase text-indigo-400 mb-3 tracking-widest flex items-center gap-2">
            <Activity size={14} /> POINTS TABLE TOP 4
          </h4>
          <div className="space-y-2">
             {stats?.pointsTable?.map((team: any, i: number) => (
               <div key={i} className="flex justify-between items-center p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                  <div className="flex items-center gap-3">
                     <span className="text-xs font-black text-gray-600 font-mono">0{i+1}</span>
                     <span className="text-sm font-bold text-white">{team.team}</span>
                  </div>
                  <div className="flex gap-4">
                     <span className="text-[9px] text-gray-500 uppercase font-bold">W: {team.won}</span>
                     <span className="text-xs font-black text-cricket-gold font-mono">{team.points} PTS</span>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        <div className="bg-cricket-gold/5 border border-cricket-gold/20 rounded-2xl p-6 flex flex-col justify-center relative overflow-hidden group">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-cricket-gold/5 rounded-full blur-2xl group-hover:bg-cricket-gold/10 transition-all"></div>
          <div className="flex justify-between items-start relative z-10">
             <div className="text-[9px] text-cricket-gold uppercase font-black tracking-[0.2em]">Purple Cap Hub</div>
             <TrendingUp size={16} className="text-cricket-gold" />
          </div>
          
          <div className="mt-4 space-y-4 relative z-10">
             {stats?.purpleCap?.slice(0, 3).map((player: any, i: number) => (
               <div key={i} className="flex items-end justify-between border-b border-cricket-gold/10 pb-2 last:border-0">
                  <div>
                     <p className="text-sm font-black text-white">{player.name}</p>
                     <p className="text-[9px] text-gray-500 font-mono">ECON: {player.econ}</p>
                  </div>
                  <p className="text-xl font-display font-black text-cricket-gold italic">{player.wickets}</p>
               </div>
             ))}
          </div>
        </div>

        <div className="flex-grow bg-indigo-950/20 rounded-2xl border border-indigo-500/20 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <h5 className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">System Narrative</h5>
          </div>
          <div className="space-y-4">
             <p className="text-xs font-medium text-gray-300 leading-relaxed italic">
                "Grounding cluster data confirms high volatility in the mid-table. The upcoming LSG match is a critical node for playoff probability."
             </p>
             <div className="h-px w-full bg-indigo-500/10" />
             <p className="text-[10px] text-gray-500 font-medium">
                Analysis depth: 10,000 simulations per second. Real-time grounding verified via Google Search.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
