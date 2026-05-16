import { Shield, Brain, Zap, ChevronRight, Send, MessageSquare, Mic, Volume2, Ghost } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import Markdown from "react-markdown";
import { callGemini } from "../services/geminiService";

export function TacticalAdvisor() {
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: 'ai' | 'user', text: string }[]>([
    { role: 'ai', text: "Welcome Manager. Pitch report suggests heavy spin. Ready to deploy your predictions?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState<'chat' | 'feed'>('chat');
  const [funnyMode, setFunnyMode] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, mode]);

  const handleSend = async () => {
    if (!chatMessage.trim() || isTyping) return;
    
    const userText = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: userText }]);
    setChatMessage("");
    setIsTyping(true);

    try {
      const systemPrompt = funnyMode 
        ? "You are a hilarious, witty cricket expert who cracks jokes and memes while giving real advice. Be funny and professional at the same time."
        : "You are a professional cricket Tactical Advisor. Provide sharp, data-driven insights. Be punchy and expert-level.";
      
      const response = await callGemini(userText, systemPrompt);
      setChatHistory(prev => [...prev, { role: 'ai', text: response.text }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', text: "Sync interrupted. Check stadium connection." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="w-80 bg-black/20 border-l border-white/5 flex flex-col p-6 overflow-hidden h-full shrink-0">
       <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-cricket-gold flex items-center justify-center">
              <Brain size={18} className="text-black" />
            </div>
            <div>
              <h3 className="font-display font-black text-xs">SHADOW MANAGER</h3>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[8px] text-green-500 font-bold uppercase">Strategic Engine Active</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setFunnyMode(!funnyMode)}
              className={cn("p-1 rounded transition-colors flex items-center gap-1", funnyMode ? "text-pink-500 bg-pink-500/10" : "text-gray-600 hover:text-white")}
              title="Funny Mode"
            >
              <Ghost size={16} />
              {funnyMode && <span className="text-[8px] font-black uppercase">FUNNY</span>}
            </button>
            <button 
              onClick={() => setMode('chat')}
              className={cn("p-1 rounded transition-colors", mode === 'chat' ? "text-cricket-gold bg-white/5" : "text-gray-600 hover:text-white")}
            >
              <MessageSquare size={16} />
            </button>
            <button 
              onClick={() => setMode('feed')}
              className={cn("p-1 rounded transition-colors", mode === 'feed' ? "text-cricket-gold bg-white/5" : "text-gray-600 hover:text-white")}
            >
              <Volume2 size={16} />
            </button>
          </div>
       </div>

       <div className="flex-1 flex flex-col space-y-6 overflow-hidden">
          <div className="flex-grow overflow-y-auto custom-scrollbar space-y-4 pr-2">
             <AnimatePresence mode="wait">
                {mode === 'chat' ? (
                  <motion.div 
                    key="chat"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {chatHistory.map((msg, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          "p-3 rounded-lg text-[11px] leading-relaxed",
                          msg.role === 'ai' 
                            ? "bg-white/5 border border-white/10 text-gray-300 border-l-2 border-l-cricket-gold italic" 
                            : "bg-cricket-blue/10 border border-cricket-blue/20 text-white self-end text-left"
                        )}
                      >
                        <Markdown>{msg.text}</Markdown>
                      </motion.div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-1 items-center px-3 py-1">
                        <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" />
                        <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="feed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {[
                      { ball: "17.3", text: "FOUR! Ruturaj Gaikwad drives it beautifully through extra cover. Pure class.", type: "BOUND" },
                      { ball: "17.2", text: "Low full toss of Bishnoi. Gaikwad pushes it to long off for a single.", type: "RUN" },
                      { ball: "17.1", text: "Beaten! Bishnoi finds some turn here. Gaikwad looks to defend.", type: "DOT" }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[9px] font-black text-gray-500 uppercase">BALL {item.ball}</span>
                          <span className={cn("text-[8px] font-black px-1.5 py-0.5 rounded", item.type === 'BOUND' ? "bg-cricket-gold text-black" : "bg-white/10 text-gray-500")}>{item.type}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-medium italic">"{item.text}"</p>
                      </div>
                    ))}
                    <div className="p-4 bg-cricket-gold/5 border border-cricket-gold/20 rounded-xl relative overflow-hidden">
                       <div className="relative z-10">
                          <span className="text-[8px] font-black text-cricket-gold uppercase tracking-[0.2em]">Live Analysis</span>
                          <p className="text-[11px] font-bold text-white mt-1 leading-relaxed">Spinner likely to continue given the turn on 17.1. Expect Gaikwad to use his feet next ball.</p>
                       </div>
                    </div>
                  </motion.div>
                )}
             </AnimatePresence>
             <div ref={chatEndRef} />
          </div>

          {mode === 'chat' && (
            <div className="relative">
               <input 
                 type="text" 
                 value={chatMessage}
                 onChange={(e) => setChatMessage(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="Consult AI Adviser..."
                 className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-4 pr-10 text-[10px] focus:outline-none focus:border-cricket-blue transition-all placeholder:text-gray-600 font-mono"
               />
               <button 
                  onClick={handleSend}
                  disabled={isTyping}
                  className="absolute right-3 top-2.5 text-cricket-blue hover:text-white transition-all disabled:opacity-30"
               >
                  <Send size={14} />
               </button>
            </div>
          )}

          <div className="pt-4 space-y-4">
             <div className="flex items-center justify-between px-2">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Studio Control</span>
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-cricket-red font-bold">
                   <div className="w-1.5 h-1.5 rounded-full bg-cricket-red animate-pulse" />
                   LIVE FEED
                </div>
             </div>
             
             <button className="w-full flex items-center justify-center gap-3 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cricket-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Mic size={16} className="text-cricket-red relative z-10" />
                <span className="text-xs font-black uppercase tracking-tight relative z-10">Connect Studio Mic</span>
             </button>

             <div className="flex items-end justify-between h-4 px-4">
                {[...Array(12)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                    transition={{ repeat: Infinity, duration: 1 + Math.random(), delay: i * 0.1 }}
                    className="w-1 bg-cricket-gold/30 rounded-full"
                  />
                ))}
             </div>
          </div>

          <div className="pt-6 border-t border-white/5 shrink-0">
             <div className="bg-indigo-950/20 border border-indigo-500/20 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                   <Shield size={14} className="text-indigo-400" />
                   <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Protocol Base</span>
                </div>
                <p className="text-[10px] text-gray-500 font-medium">Node sync: Latency 24ms. Grounding cluster stabilized via Gemini 3.0 Pro.</p>
             </div>
          </div>
       </div>
    </div>
  );
}

// Utility function to merge classes
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
