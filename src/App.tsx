import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Mic, 
  Send, 
  Zap, 
  TrendingUp, 
  Activity, 
  MessageSquare,
  ChevronRight,
  RefreshCw,
  Search,
  LayoutDashboard,
  Calendar,
  Users
} from "lucide-react";
import { CanvasBackground } from "./components/CanvasBackground";
import { UserSidebar } from "./components/UserSidebar";
import { MatchArena } from "./components/MatchArena";
import { TacticalAdvisor } from "./components/TacticalAdvisor";
import { fetchRealScoreboard, callGemini } from "./services/geminiService";
import { MatchState, UserProfile, Mission } from "./types";
import { cn } from "./lib/utils";

export default function App() {
  const [match, setMatch] = useState<MatchState | null>(null);
  const [winProbData, setWinProbData] = useState<number[]>([50, 52, 48, 55, 58, 62]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<'arena' | 'stats' | 'schedule' | 'leaderboard'>('arena');

  const [user] = useState<UserProfile>({
    name: "Fan_1337",
    rank: 3,
    accuracy: 89,
    equity: 12450,
    streak: 7,
    level: 12
  });

  const [missions] = useState<Mission[]>([
    { id: "1", title: "Predict 3 Wickets", reward: "500", progress: 65 },
    { id: "2", title: "Daily Analysis Sync", reward: "200", progress: 100 },
    { id: "3", title: "Star Sports Special", reward: "1000", progress: 20 }
  ]);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchRealScoreboard();
      setMatch(data);
      setWinProbData(prev => [...prev, Math.min(100, Math.max(0, prev[prev.length - 1] + (Math.random() * 10 - 5)))]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, [loadData]);

  if (!match && isLoading) return (
    <div className="flex items-center justify-center h-screen bg-dark-surface relative font-sans overflow-hidden">
      <CanvasBackground />
      <div className="text-center z-10">
        <div className="w-24 h-24 bg-cricket-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
          <Trophy className="w-12 h-12 text-cricket-gold animate-bounce" />
          <div className="absolute inset-0 bg-cricket-gold/20 rounded-full blur-xl animate-pulse"></div>
        </div>
        <h1 className="font-display font-black text-4xl tracking-tighter text-white mb-3 italic scoreboard-glow">FANIQ PRO</h1>
        <div className="flex items-center justify-center space-x-3">
          <div className="w-1.5 h-1.5 bg-cricket-gold rounded-full animate-ping"></div>
          <p className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.3em]">Calibrating Gemini Grounding</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-dark-surface text-gray-100 font-sans relative">
      <CanvasBackground />
      
      {/* 3-Pane Layout */}
      <div className="flex w-full h-full relative z-10">
        
        {/* Left pane: User Sidebar */}
        <UserSidebar 
          user={user} 
          missions={missions} 
          currentView={view} 
          onViewChange={setView} 
        />

        {/* Center pane: Match Arena / Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <MatchArena match={match} winProb={winProbData} forcedView={view} />
          
          {/* Global Ticker */}
          <footer className="h-12 border-t border-white/5 flex items-center overflow-hidden bg-black/40 shrink-0">
            <div className="bg-cricket-gold text-black px-4 h-full flex items-center text-[10px] font-black uppercase tracking-[0.2em] skew-x-[-15deg] border-r-4 border-black/20 shrink-0">
              <Zap className="w-4 h-4 mr-2 skew-x-[15deg] fill-black" />
              <span className="skew-x-[15deg]">REAL-TIME SYNC</span>
            </div>
            <div className="flex space-x-16 stat-ticker animate-scroll-ticker whitespace-nowrap px-8">
               <div className="flex items-center space-x-4">
                 <span className="text-gray-600 font-black text-[9px]">ORANGE CAP</span>
                 <span className="text-white font-black font-display text-xs">VIRAT KOHLI (741 RUNS)</span>
               </div>
               <div className="w-1 h-1 rounded-full bg-gray-800"></div>
               <div className="flex items-center space-x-4">
                 <span className="text-gray-600 font-black text-[9px]">PURPLE CAP</span>
                 <span className="text-white font-black font-display text-xs">HARSHAL PATEL (32 WICKETS)</span>
               </div>
               <div className="w-1 h-1 rounded-full bg-gray-800"></div>
               <div className="flex items-center space-x-4">
                 <span className="text-gray-600 font-black text-[9px]">FASTEST 50</span>
                 <span className="text-white font-black font-display text-xs">Y. JAISWAL (13 BALLS)</span>
               </div>
               <div className="w-1 h-1 rounded-full bg-gray-800"></div>
               <div className="flex items-center space-x-4">
                 <span className="text-gray-600 font-black text-[9px]">STREAK ACTIVE</span>
                 <span className="text-cricket-gold font-black font-display text-xs">7 MATCHES UNBEATEN</span>
               </div>
            </div>
          </footer>
        </main>

        {/* Right pane: Tactical Advisor */}
        <TacticalAdvisor />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll-ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-scroll-ticker {
          animation: scroll-ticker 40s linear infinite;
        }
      `}} />
    </div>
  );
}


// Internal icon replacement
function BarChart3(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}

