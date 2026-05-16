import { History, Medal, Star, ChevronRight, Search, Activity, CornerDownRight, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { fetchHistoricalRecords, searchMatchDetails } from "../services/geminiService";
import { HistoricalRecord } from "../types";
import { cn } from "../lib/utils";

const CATEGORIES = [
  { id: 'IPL', label: 'IPL (2008-2024)' },
  { id: 'T20WC', label: 'T20 World Cup' },
  { id: 'ODIWC', label: 'ODI World Cup' },
  { id: 'Champions', label: 'Champions Trophy' }
];

export function HistoricalLab() {
  const [activeCat, setActiveCat] = useState('IPL');
  const [viewMode, setViewMode] = useState<'hall_of_fame' | 'season_archive'>('hall_of_fame');
  const [records, setRecords] = useState<HistoricalRecord[]>([]);
  const [seasonMatches, setSeasonMatches] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      if (viewMode === 'hall_of_fame') {
        const data = await fetchHistoricalRecords(activeCat);
        setRecords(data.records || []);
      } else {
        const data = await fetchSeasonMatchList(`${activeCat} 2024`);
        setSeasonMatches(data.matches || []);
      }
      setIsLoading(false);
    }
    load();
  }, [activeCat, viewMode]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    const data = await searchMatchDetails(searchQuery);
    setSearchResult(data.result);
    setIsSearching(false);
  };

  return (
    <div className="flex flex-col space-y-8 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h3 className="font-display font-black text-xl italic tracking-tighter uppercase">Intelligence Lab</h3>
          <div className="flex gap-4 mt-1">
             <button 
               onClick={() => setViewMode('hall_of_fame')}
               className={cn("text-[9px] font-black uppercase tracking-widest transition-all", viewMode === 'hall_of_fame' ? "text-cricket-gold" : "text-gray-600 hover:text-white")}
             >
               Hall of Fame
             </button>
             <button 
               onClick={() => setViewMode('season_archive')}
               className={cn("text-[9px] font-black uppercase tracking-widest transition-all", viewMode === 'season_archive' ? "text-cricket-gold" : "text-gray-600 hover:text-white")}
             >
               Season Archive
             </button>
          </div>
        </div>
        
        <form onSubmit={handleSearch} className="relative group w-full md:w-64">
           <input 
             type="text"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Search any match/season..."
             className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 pr-10 text-[10px] font-mono focus:outline-none focus:border-cricket-gold/50 transition-all placeholder:text-gray-600"
           />
           <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 group-hover:text-cricket-gold transition-colors">
              {isSearching ? <RefreshCw size={14} className="animate-spin" /> : <Search size={14} />}
           </button>
        </form>

        <div className="flex bg-white/5 rounded-lg p-1 border border-white/10 overflow-x-auto no-scrollbar">
           {CATEGORIES.map(cat => (
             <button 
               key={cat.id}
               onClick={() => setActiveCat(cat.id)}
               className={cn(
                 "px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                 activeCat === cat.id ? "bg-cricket-gold text-black" : "text-gray-500 hover:text-white"
               )}
             >
               {cat.id}
             </button>
           ))}
        </div>
      </div>

      <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 space-y-8">
        {/* Search Results Area */}
        <AnimatePresence>
          {searchResult && (
            <motion.div
              key="search-result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-indigo-600/10 border border-indigo-500/30 rounded-2xl p-6 relative overflow-hidden"
            >
               <button 
                 onClick={() => setSearchResult(null)}
                 className="absolute top-4 right-4 text-[9px] font-black text-gray-500 uppercase hover:text-white"
               >
                 [CLOSE X]
               </button>
               <div className="flex items-center gap-2 mb-4">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                  <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Grounding Query Result</span>
               </div>
               <h4 className="text-lg font-display font-black text-white italic mb-2">{searchResult.title}</h4>
               <p className="text-xs text-gray-400 leading-relaxed mb-6">{searchResult.summary}</p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-3">Core Analytics</p>
                    <div className="space-y-2">
                       {searchResult.keyStats?.map((stat: string, idx: number) => (
                         <div key={idx} className="flex gap-2 items-start text-[10px] text-gray-300">
                            <CornerDownRight size={10} className="text-indigo-400 mt-0.5 shrink-0" />
                            <span>{stat}</span>
                         </div>
                       ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-3">MVPs & Impact Players</p>
                    <div className="flex flex-wrap gap-2">
                       {searchResult.players?.map((player: string, idx: number) => (
                         <span key={idx} className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[9px] font-bold text-white">
                           {player}
                         </span>
                       ))}
                    </div>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="h-64 flex items-center justify-center flex-col gap-4 text-gray-600"
            >
              <div className="w-8 h-8 border-2 border-cricket-gold border-t-transparent rounded-full animate-spin" />
              <p className="text-[10px] font-mono uppercase tracking-[0.3em]">Querying Grounding Cluster...</p>
            </motion.div>
          ) : viewMode === 'hall_of_fame' ? (
            <motion.div 
              key="hall-of-fame"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8"
            >
              {records.map((rec, i) => (
                <div 
                  key={i} 
                  onClick={() => {
                    setSearchQuery(`${rec.tournament} ${rec.year} final stats`);
                    handleSearch({ preventDefault: () => {} } as any);
                  }}
                  className="bg-white/5 border border-white/5 p-5 rounded-2xl relative overflow-hidden group hover:border-cricket-gold/30 transition-all cursor-crosshair active:scale-95"
                >
                  <div className="absolute -right-4 -bottom-4 text-white/5 group-hover:text-cricket-gold/10 transition-colors pointer-events-none">
                     <Medal size={80} />
                  </div>
                  
                  <div className="flex justify-between items-start mb-4">
                     <span className="text-2xl font-mono font-black text-white italic">{rec.year}</span>
                     <div className="flex items-center gap-1.5 px-2 py-0.5 bg-cricket-gold/10 rounded border border-cricket-gold/20">
                        <Star size={10} className="text-cricket-gold fill-cricket-gold" />
                        <span className="text-[10px] font-black text-cricket-gold">{rec.tournament || activeCat}</span>
                     </div>
                  </div>

                  <div className="space-y-4 relative z-10">
                     <div>
                        <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Champion</p>
                        <p className="text-lg font-display font-black text-white italic">{rec.winner}</p>
                     </div>
                     <div className="flex justify-between items-end border-t border-white/5 pt-4">
                        <div>
                           <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Impact Player</p>
                           <p className="text-xs font-bold text-gray-300">{rec.topPerformer}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Runner Up</p>
                           <p className="text-[11px] font-medium text-gray-400">{rec.runnerUp}</p>
                        </div>
                     </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="season-archive"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pb-8"
            >
              <div className="flex items-center justify-between mb-4">
                 <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Full Season Transcript: {activeCat} 2024</h4>
                 <span className="text-[9px] font-mono text-cricket-gold">74 NODES FOUND</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                 {seasonMatches.map((match: any, idx: number) => (
                   <button 
                     key={idx}
                     onClick={() => {
                        setSearchQuery(`${activeCat} 2024 ${match.matchNo} ${match.teams} details`);
                        handleSearch({ preventDefault: () => {} } as any);
                     }}
                     className="bg-white/[0.02] border border-white/5 p-4 rounded-xl hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all text-left flex flex-col justify-between group h-[100px]"
                   >
                     <div>
                        <div className="flex justify-between items-start mb-1">
                           <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest group-hover:text-indigo-400">{match.matchNo}</span>
                           <span className="text-[8px] font-mono text-gray-600">{match.date}</span>
                        </div>
                        <p className="text-xs font-black text-white group-hover:text-indigo-200 line-clamp-1">{match.teams}</p>
                     </div>
                     <div className="mt-2 flex items-center justify-between">
                        <span className="text-[9px] font-bold text-green-400 italic">Winner: {match.winner}</span>
                        <ChevronRight size={10} className="text-gray-700 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                     </div>
                   </button>
                 ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="shrink-0 p-5 bg-black/40 border border-white/5 rounded-2xl flex items-center justify-between relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-r from-cricket-gold/5 via-transparent to-transparent pointer-events-none" />
         <div className="relative z-10 flex items-center gap-4">
            <Activity className="text-cricket-gold" size={24} />
            <div>
               <p className="text-xs font-bold text-white uppercase tracking-tighter">Deep Analysis Mode</p>
               <p className="text-[9px] text-gray-500 font-medium">Historical volatility patterns accounted for in current prediction engine.</p>
            </div>
         </div>
      </div>
    </div>
  );
}
