import { motion } from "motion/react";
import { TeamScore } from "../types";
import { Trophy, Clock, MapPin } from "lucide-react";

interface ScoreboardProps {
  team1: TeamScore;
  team2: TeamScore;
  venue: string;
  status: string;
  target?: number;
}

export function Scoreboard({ team1, team2, venue, status, target }: ScoreboardProps) {
  return (
    <div className="glass-panel p-6 overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cricket-gold/5 blur-3xl rounded-full" />
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
        {/* Team 1 */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-col items-center md:items-start text-center md:text-left gap-2"
        >
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cricket-gold to-orange-600 flex items-center justify-center text-2xl font-black shadow-lg">
               {team1.shortName}
             </div>
             <div>
               <h2 className="font-display text-2xl font-bold tracking-tight">{team1.name}</h2>
               <div className="flex items-center gap-1 text-sm text-gray-400">
                 <MapPin size={14} /> {venue.split(',')[0]}
               </div>
             </div>
          </div>
          <div className="mt-4">
            <span className="text-5xl font-display font-black text-white scoreboard-glow">
              {team1.score}
              <span className="text-3xl text-gray-400">/{team1.wickets}</span>
            </span>
            <p className="text-sm font-mono text-gray-400 mt-1 uppercase tracking-widest">
              OVERS: {team1.overs} {team1.isBatting && <span className="text-cricket-gold ml-2 animate-pulse">● BATTING</span>}
            </p>
          </div>
        </motion.div>

        {/* VS Divider */}
        <div className="flex flex-col items-center">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="bg-white/10 px-4 py-1 rounded-full border border-white/10 my-2">
            <span className="font-display text-xs font-bold text-gray-400 tracking-tighter">VS</span>
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        </div>

        {/* Team 2 */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-col items-center md:items-end text-center md:text-right gap-2"
        >
          <div className="flex items-center md:flex-row-reverse gap-4">
             <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cricket-blue to-blue-800 flex items-center justify-center text-2xl font-black shadow-lg">
               {team2.shortName}
             </div>
             <div>
               <h2 className="font-display text-2xl font-bold tracking-tight">{team2.name}</h2>
               <div className="flex items-center justify-center md:justify-end gap-1 text-sm text-gray-400">
                 <Clock size={14} /> LIVE
               </div>
             </div>
          </div>
          <div className="mt-4">
            <span className="text-5xl font-display font-black text-white scoreboard-glow">
              {team2.score}
              <span className="text-3xl text-gray-400">/{team2.wickets}</span>
            </span>
            <p className="text-sm font-mono text-gray-400 mt-1 uppercase tracking-widest">
              OVERS: {team2.overs} {team2.isBatting && <span className="text-cricket-gold ml-2 animate-pulse">● BATTING</span>}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Target & Status bar */}
      <div className="flex flex-col gap-4">
        {target && (
          <div className="bg-white/5 rounded-xl p-3 flex items-center justify-between border border-white/10">
            <div className="flex items-center gap-2">
              <Trophy size={16} className="text-cricket-gold" />
              <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">TARGET: {target}</span>
            </div>
            <div className="h-2 flex-1 mx-4 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(parseInt(team1.score) / target) * 100}%` }}
                className="h-full bg-cricket-gold shadow-[0_0_10px_#FFB800]"
              />
            </div>
            <span className="text-xs font-mono">{Math.round((parseInt(team1.score) / target) * 100)}% REACHED</span>
          </div>
        )}
        
        <div className="bg-cricket-gold/10 text-cricket-gold p-4 rounded-xl border border-cricket-gold/20 flex items-center justify-center text-center">
          <p className="font-display text-sm font-bold tracking-wide uppercase">{status}</p>
        </div>
      </div>
    </div>
  );
}
