import { TrendingUp, RefreshCw, Activity, Zap, ChevronRight, BarChart3, Calendar, History, Trophy, Search, Ghost } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MatchState } from "../types";
import { WinProbChart } from "./WinProbChart";
import { IPLStatsHub } from "./IPLStatsHub";
import { Leaderboard } from "./Leaderboard";
import { HistoricalLab } from "./HistoricalLab";
import { cn } from "../lib/utils";
import { fetchUpcomingMatches, fetchRecentResults } from "../services/geminiService";

interface ArenaProps {
  match: MatchState | null;
  winProb: number[];
  forcedView?: 'arena' | 'stats' | 'schedule' | 'leaderboard';
}

export function MatchArena({ match, winProb, forcedView }: ArenaProps) {
  const [internalTab, setInternalTab] = useState<'live' | 'stats' | 'schedule' | 'leaderboard'>('live');
  const [upcoming, setUpcoming] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  
  const activeTab = forcedView === 'arena' ? internalTab : (forcedView === 'stats' ? 'stats' : (forcedView || internalTab));

  useEffect(() => {
    if (activeTab === 'schedule') {
      const load = async () => {
        setIsDataLoading(true);
        const [upData, resData] = await Promise.all([
          fetchUpcomingMatches(),
          fetchRecentResults()
        ]);
        setUpcoming(upData.matches || []);
        setResults(resData.results || []);
        setIsDataLoading(false);
      };
      load();
    }
  }, [activeTab]);

  const setActiveTab = (tab: any) => {
    setInternalTab(tab);
  };

  if (!match) return null;

  return (
    <div className="flex-1 flex flex-col p-8 space-y-8 overflow-y-auto custom-scrollbar h-full bg-gradient-to-br from-dark-surface to-black/20">
      
      {/* Tab Navigation */}
      <div className="flex items-center gap-6 border-b border-white/5 pb-1 shrink-0">
        <button 
          onClick={() => setActiveTab('live')}
          className={cn(
            "pb-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative",
            activeTab === 'live' ? "text-cricket-gold" : "text-gray-500 hover:text-white"
          )}
        >
          LIVE ARENA
          {activeTab === 'live' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-cricket-gold" />}
        </button>
        <button 
          onClick={() => setActiveTab('stats')}
          className={cn(
            "pb-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative",
            activeTab === 'stats' ? "text-cricket-gold" : "text-gray-500 hover:text-white"
          )}
        >
          PLAYER RESULTS
          {activeTab === 'stats' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-cricket-gold" />}
        </button>
        <button 
          onClick={() => setActiveTab('schedule')}
          className={cn(
            "pb-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative",
            activeTab === 'schedule' ? "text-cricket-gold" : "text-gray-500 hover:text-white"
          )}
        >
          SCHEDULE
          {activeTab === 'schedule' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-cricket-gold" />}
        </button>
        <button 
          onClick={() => setActiveTab('leaderboard')}
          className={cn(
            "pb-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative",
            activeTab === 'leaderboard' ? "text-cricket-gold" : "text-gray-500 hover:text-white"
          )}
        >
          HALL OF FAME
          {activeTab === 'leaderboard' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-cricket-gold" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'live' ? (
          <motion.div 
            key="live"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Header Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded border border-white/10 flex items-center justify-center bg-black/40">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                       <div className="w-5 h-5 bg-indigo-400 rounded-full opacity-40 blur-[2px]" />
                    </div>
                 </div>
                 <div>
                    <div className="flex items-center gap-2">
                       <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">User Dossier</p>
                       <span className="bg-cricket-red px-1.5 py-0.5 rounded text-[7px] font-bold text-white tracking-tighter">STAR SPORTS EXCLUSIVE</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <h2 className="font-display font-black text-lg">Fan_1337</h2>
                       <span className="px-2 py-0.5 bg-cricket-gold/10 text-cricket-gold border border-cricket-gold/30 rounded text-[9px] font-black">PRO</span>
                    </div>
                    <p className="text-[9px] text-gray-500 flex items-center gap-1">
                       <span className="text-cricket-gold animate-pulse">●</span> 7 DAY STREAK
                    </p>
                 </div>
              </div>

              <div className="flex gap-8">
                 <div className="text-center">
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1">Equity</p>
                    <p className="font-display font-black text-xl italic tracking-tighter">12,450</p>
                 </div>
                 <div className="text-center">
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1">Accuracy</p>
                    <p className="font-display font-black text-xl italic tracking-tighter text-indigo-400">89%</p>
                 </div>
                 <div className="text-center">
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1">Rank</p>
                    <p className="font-display font-black text-xl italic tracking-tighter">#3</p>
                 </div>
              </div>
            </div>

            {/* Main Stats Node */}
            <div className="bg-black/40 border border-white/5 rounded-2xl p-8 relative overflow-hidden flex flex-col gap-10">
               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Activity size={240} />
               </div>

               <div className="grid grid-cols-12 gap-8 relative z-10">
                  {/* Live Data Feed */}
                  <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="w-2 h-2 bg-cricket-red rounded-full animate-pulse shadow-[0_0_10px_#EF4444]" />
                           <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Live Data Feed</h3>
                           <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 rounded border border-white/10">
                              <RefreshCw size={10} className="text-gray-500" />
                              <span className="text-[8px] text-gray-500 font-mono font-bold">SYNC</span>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Win Probability</p>
                           <p className="font-display font-black text-2xl text-cricket-gold scoreboard-glow italic tracking-tighter">
                              {Math.round(winProb[winProb.length - 1])}% <TrendingUp size={16} className="inline ml-1" />
                           </p>
                        </div>
                     </div>

                     <div className="flex flex-col gap-2">
                        <div className="flex items-baseline gap-4">
                           <h1 className="text-6xl font-mono font-bold text-white tracking-tighter scoreboard-glow">
                              {match.team1.score}/{match.team1.wickets}
                           </h1>
                           <span className="text-3xl text-gray-600 font-mono italic font-light">({match.team1.overs})</span>
                        </div>
                        <p className="text-lg font-display text-gray-400 font-bold">
                           <span className="text-cricket-gold">{match.team1.shortName}</span> batting against <span className="text-white">{match.team2.shortName}</span>
                        </p>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/[0.03] border border-white/5 p-4 rounded-xl flex flex-col justify-center group hover:bg-white/10 transition-all cursor-crosshair">
                           <div className="flex justify-between items-start mb-2">
                              <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Striker Node</span>
                              <span className="text-[9px] text-green-400 font-mono font-bold">SR: 142.5</span>
                           </div>
                           <p className="text-sm font-black text-white">{match.onStrike || 'R. Gaikwad (67*)'}</p>
                           <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: "75%" }}
                                className="h-full bg-cricket-gold shadow-[0_0_10px_#EAB308]" 
                              />
                           </div>
                        </div>
                        <div className="bg-white/[0.03] border border-white/5 p-4 rounded-xl flex flex-col justify-center group hover:bg-white/10 transition-all cursor-crosshair">
                           <div className="flex justify-between items-start mb-2">
                              <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Bowler Cluster</span>
                              <span className="text-[9px] text-cricket-gold font-mono font-bold">ECON: 7.2</span>
                           </div>
                           <p className="text-sm font-black text-white">{match.bowler || 'R. Bishnoi'}</p>
                           <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: "60%" }}
                                className="h-full bg-indigo-500 shadow-[0_0_10px_#6366F1]" 
                              />
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Neural Engine HUD */}
                  <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
                     <div className="bg-indigo-600/10 border border-indigo-500/30 rounded-2xl p-6 relative overflow-hidden flex-grow flex flex-col">
                        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                           <Zap size={100} className="text-indigo-400" />
                        </div>
                        
                        <div className="relative z-10 flex flex-col h-full">
                           <div className="flex items-center justify-between mb-6">
                              <div className="flex items-center gap-2">
                                 <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                                 <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Grandmaster Neural Engine</h4>
                              </div>
                              <span className="text-[10px] font-mono text-gray-400">v3.0.512</span>
                           </div>

                           <div className="flex-grow flex flex-col justify-center items-center text-center py-4">
                              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Neural Prob Stability</p>
                              <div className="flex items-baseline gap-2">
                                 <span className="text-5xl font-display font-black italic tracking-tighter text-white scoreboard-glow">
                                    {Math.round(winProb[winProb.length - 1])}%
                                 </span>
                                 <TrendingUp size={24} className="text-cricket-gold" />
                              </div>
                              <p className="text-[9px] text-indigo-400 font-bold mt-4 uppercase tracking-[0.2em]">ENGINE EVAL: +1.42 NEUTRAL</p>
                           </div>

                           <div className="mt-auto space-y-3">
                              <div className="flex justify-between text-[10px] font-mono">
                                 <span className="text-gray-500">LATENCY / DEPTH</span>
                                 <span className="text-white font-bold">14ms / 24 PLY</span>
                              </div>
                              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                 <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: "85%" }}
                                    className="h-full bg-indigo-500" 
                                 />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Neural Evolution Widgets */}
            <div className="grid grid-cols-12 gap-8">
               <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden group flex-grow">
                     <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Activity size={120} />
                     </div>
                     <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Neuro-Sync Evaluation</h4>
                     <div className="space-y-6">
                        <div className="flex justify-between items-center">
                           <div>
                              <p className="text-[10px] font-black text-white uppercase italic">Projected ROI</p>
                              <p className="text-[9px] text-gray-500 uppercase">Per 1,000 Equity Points</p>
                           </div>
                           <div className="text-right">
                              <p className="text-xl font-display font-black text-cricket-gold tabular-nums tracking-tighter">1,824 - 2,150</p>
                              <p className="text-[8px] text-gray-600 font-mono">CONFIDENCE: 92.4%</p>
                           </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                           {[1, 2, 3].map(i => (
                             <div key={i} className="h-12 bg-white/[0.02] border border-white/5 rounded flex flex-col items-center justify-center">
                               <span className="text-[8px] text-gray-600">NODE {i}</span>
                               <div className="w-4 h-1 bg-indigo-500/40 rounded-full mt-1" />
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  {match.funnyCommentary && (
                    <div className="bg-pink-500/10 border border-pink-500/20 rounded-2xl p-6 relative overflow-hidden group">
                       <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none rotate-12">
                          <Ghost size={48} className="text-pink-400" />
                       </div>
                       <h4 className="text-[10px] font-black text-pink-400 uppercase tracking-widest mb-3">AI Roast Protocol</h4>
                       <p className="text-xs font-bold text-white italic leading-relaxed relative z-10">
                          "{match.funnyCommentary}"
                       </p>
                    </div>
                  )}
               </div>

               <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                     <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Protocol Delta Predictor</h4>
                     <span className="px-2 py-0.5 bg-indigo-600 text-white text-[9px] font-black rounded italic shadow-[0_0_15px_rgba(79,70,229,0.4)]">HACKATHON CLASS ELITE</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div className="bg-black/40 border border-white/5 p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-cricket-gold/30 transition-all overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-2 text-cricket-gold opacity-10 group-hover:scale-150 transition-transform">
                          <Trophy size={60} />
                        </div>
                        <div className="flex items-center gap-4 relative z-10">
                           <div className="w-12 h-12 bg-cricket-gold/10 rounded-xl flex items-center justify-center text-cricket-gold border border-cricket-gold/20 group-hover:scale-110 transition-transform">
                              <Search size={24} />
                           </div>
                           <div>
                              <p className="text-xs font-bold text-white">Next Over: {">12"} Runs</p>
                              <p className="text-[9px] text-gray-500 font-mono mt-1">Grounding Confidence: 84%</p>
                           </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="text-2xl font-display font-black text-cricket-gold italic relative z-10">3.5x</span>
                          <span className="text-[8px] font-black text-gray-600">MULTIPLIER</span>
                        </div>
                     </div>

                     <div className="bg-black/40 border border-white/5 p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-cricket-blue/30 transition-all overflow-hidden relative">
                        <div className="flex items-center gap-4 relative z-10">
                           <div className="w-12 h-12 bg-cricket-blue/10 rounded-xl flex items-center justify-center text-cricket-blue border border-cricket-blue/20 group-hover:bg-cricket-blue/20 transition-all">
                              <Activity size={24} />
                           </div>
                           <div>
                              <p className="text-xs font-bold text-white">Wicket Interval</p>
                              <p className="text-[9px] text-gray-500 font-mono mt-1">Ecosystem Reward Pool: 1M+</p>
                           </div>
                        </div>
                        <ChevronRight size={20} className="text-gray-700 group-hover:translate-x-1 transition-transform" />
                     </div>
                  </div>
               </div>
            </div>
          </motion.div>
        ) : activeTab === 'stats' ? (
          <motion.div 
            key="stats"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-grow flex flex-col"
          >
             <HistoricalLab />
          </motion.div>
        ) : activeTab === 'leaderboard' ? (
          <motion.div 
            key="leaderboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-grow"
          >
             <Leaderboard />
          </motion.div>
        ) : (
          <motion.div 
            key="schedule"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
             <div className="flex items-center justify-between">
                <h3 className="text-xl font-display font-black italic tracking-tighter">UPCOMING FIXTURES</h3>
                {isDataLoading && <RefreshCw size={14} className="text-cricket-gold animate-spin" />}
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcoming.length > 0 ? upcoming.map((fix, idx) => (
                  <div key={idx} className="bg-white/5 p-6 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-white/20 transition-all">
                     <div>
                        <p className="text-[8px] text-gray-500 font-black uppercase tracking-[0.2em] mb-1">{fix.tournament || 'INTERNATIONAL'}</p>
                        <p className="text-lg font-display font-black text-white group-hover:text-cricket-gold transition-colors">{fix.teams}</p>
                        <p className="text-xs text-gray-600 font-mono mt-1">{fix.venue}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-[10px] text-cricket-gold font-black uppercase whitespace-nowrap">{fix.time}</p>
                        <Zap size={14} className="text-cricket-gold ml-auto mt-2" />
                     </div>
                  </div>
                )) : !isDataLoading && (
                  <div className="col-span-2 p-12 text-center bg-white/5 rounded-2xl border border-white/5 text-gray-500 italic text-sm">
                    No upcoming fixtures found in the grounding cluster.
                  </div>
                )}
             </div>

             <div className="pt-8 flex items-center justify-between">
                <h3 className="text-xl font-display font-black italic tracking-tighter uppercase">Recent Results</h3>
                <History size={20} className="text-gray-700" />
             </div>

             <div className="space-y-3">
                {results.length > 0 ? results.map((res, idx) => (
                  <div key={idx} className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-center justify-between opacity-80 hover:opacity-100 transition-all">
                     <div className="flex items-center gap-6">
                        <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center">
                           <Trophy size={16} className="text-gray-600" />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-gray-300">{res.teams}</p>
                           <p className="text-[10px] text-cricket-gold font-bold italic mt-0.5">{res.resultText || res.score}</p>
                        </div>
                     </div>
                     <span className="text-[10px] font-mono text-gray-600">{res.date}</span>
                  </div>
                )) : !isDataLoading && (
                  <div className="p-8 text-center bg-white/5 rounded-xl border border-white/5 text-gray-600 italic text-xs">
                    Historical results ledger synchronized.
                  </div>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
