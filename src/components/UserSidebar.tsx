import { User, Shield, Target, Trophy, ChevronRight, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { UserProfile, Mission } from "../types";
import { cn } from "../lib/utils";

interface SidebarProps {
  user: UserProfile;
  missions: Mission[];
  currentView: string;
  onViewChange: (view: any) => void;
}

export function UserSidebar({ user, missions, currentView, onViewChange }: SidebarProps) {
  return (
    <div className="w-80 bg-black/40 border-r border-white/5 flex flex-col overflow-y-auto custom-scrollbar h-full shrink-0">
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
           <h1 className="font-display font-black text-xl tracking-tighter italic">CRIC <span className="text-cricket-gold underline decoration-2 underline-offset-4">AGENT</span></h1>
           <div className="bg-cricket-red px-2 py-0.5 rounded text-[8px] font-bold text-white tracking-tighter">STAR SPORTS LIVE</div>
        </div>
        
        {/* Menu Items */}
        <nav className="space-y-2 mb-10">
          <button 
            onClick={() => onViewChange('arena')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-display font-black text-sm tracking-tight transition-all",
              currentView === 'arena' ? "bg-cricket-gold text-black shadow-[0_0_15px_rgba(234,179,8,0.2)]" : "hover:bg-white/5 text-gray-400"
            )}
          >
            <Target size={18} /> MATCH ARENA
          </button>
          <button 
            onClick={() => onViewChange('stats')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-display font-black text-sm tracking-tight transition-all",
              currentView === 'stats' ? "bg-cricket-gold text-black shadow-[0_0_15px_rgba(234,179,8,0.2)]" : "hover:bg-white/5 text-gray-400"
            )}
          >
            <Shield size={18} /> PLAYER RESULTS
          </button>
          <button 
            onClick={() => onViewChange('schedule')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-display font-black text-sm tracking-tight transition-all",
              currentView === 'schedule' ? "bg-cricket-gold text-black shadow-[0_0_15px_rgba(234,179,8,0.2)]" : "hover:bg-white/5 text-gray-400"
            )}
          >
            <Calendar size={18} /> FIXTURES HUB
          </button>
          <button 
            onClick={() => onViewChange('leaderboard')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-display font-black text-sm tracking-tight transition-all",
              currentView === 'leaderboard' ? "bg-cricket-gold text-black shadow-[0_0_15px_rgba(234,179,8,0.2)]" : "hover:bg-white/5 text-gray-400"
            )}
          >
            <Trophy size={18} /> WORLD LEADERBOARD
          </button>
        </nav>

        {/* User Status */}
        <div className="mb-10">
          <h2 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4">Tactical Status</h2>
          <div className="bg-white/5 border border-white/5 p-4 rounded-xl relative group overflow-hidden">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-950 flex items-center justify-center border border-indigo-500/30">
                   <User className="text-indigo-400" size={20} />
                </div>
                <div>
                   <p className="font-display font-black text-sm">LVL {user.level}</p>
                   <p className="text-[10px] text-indigo-400 font-bold uppercase">ELITE SCOUT</p>
                </div>
             </div>
             <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-gray-500">
                   <span>STREAK PROGRESS</span>
                   <span>{user.streak}/10</span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${(user.streak / 10) * 100}%` }}
                     className="h-full bg-cricket-gold"
                   />
                </div>
             </div>
          </div>
        </div>

        {/* Active Missions */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Active Missions</h2>
            <ChevronRight size={14} className="text-gray-600" />
          </div>
          <div className="space-y-4">
             {missions.map(mission => (
               <div key={mission.id} className="space-y-2">
                 <div className="flex justify-between items-center">
                   <p className="text-xs font-bold text-gray-300">{mission.title}</p>
                   <span className="text-[10px] text-cricket-gold">+{mission.reward}</span>
                 </div>
                 <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${mission.progress}%` }}
                      className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    />
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
