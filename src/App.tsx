/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Trophy, 
  Heart, 
  Star, 
  Activity, 
  Target, 
  Calendar, 
  ChevronRight, 
  Play, 
  MessageCircle,
  Zap,
  User,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from './lib/utils';

// --- Components ---

const StatCard = ({ label, value, icon: Icon, color }: { label: string, value: number, icon: any, color: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-panel p-6 flex flex-col items-center justify-center space-y-2 group hover:border-neon-green/50 transition-colors"
    >
      <div className={cn("p-3 rounded-full mb-2", color)}>
        <Icon className="w-6 h-6 text-black" />
      </div>
      <span className="text-xs font-mono uppercase tracking-widest text-white/50">{label}</span>
      <div className="flex items-baseline space-x-1">
        <span className="text-4xl font-extrabold text-white">{value}</span>
        <span className="text-neon-green font-mono text-sm">%</span>
      </div>
      <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden mt-4">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-neon-green shadow-[0_0_10px_#39FF14]"
        />
      </div>
    </motion.div>
  );
};

const MatchHighlight = ({ title, date, description, index }: { title: string, date: string, description: string, index: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative flex items-center justify-between w-full mb-12"
    >
      <div className={cn(
        "w-5/12 glass-panel p-6 relative",
        index % 2 === 0 ? "text-right" : "order-last text-left"
      )}>
        <span className="text-neon-green font-mono text-sm mb-2 block">{date}</span>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
        <div className={cn(
          "absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-neon-green rounded-full shadow-[0_0_15px_#39FF14]",
          index % 2 === 0 ? "-right-10" : "-left-10"
        )} />
      </div>
      <div className="w-2/12 flex justify-center">
        <div className="w-1 h-full bg-white/10 absolute top-0 bottom-0" />
      </div>
      <div className="w-5/12" />
    </motion.div>
  );
};

const LoveLetterModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="glass-panel max-w-2xl w-full p-8 md:p-12 relative overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green via-gold to-stadium-blue" />
            <Heart className="w-12 h-12 text-neon-green mb-6 mx-auto animate-pulse" />
            <h2 className="text-3xl font-bold text-center mb-8 font-sans tracking-tight">To My MVP, My Husband</h2>
            <div className="space-y-6 text-lg text-white/80 leading-relaxed font-sans italic">
              <p>
                Happy Birthday to the man who makes every day feel like a championship win. 
                You are the captain of our team, the star player in my life, and the one who always keeps the score of love in our favor.
              </p>
              <p>
                Watching you tackle life's challenges with such grace and strength is my favorite match highlight. 
                Your support is my ultimate defense, and your love is the greatest goal I've ever achieved.
              </p>
              <p>
                Today, the stadium lights are all on you. I love you more than words can say.
              </p>
            </div>
            <button 
              onClick={onClose}
              className="mt-10 w-full py-4 bg-neon-green text-black font-bold rounded-xl hover:scale-[1.02] transition-transform active:scale-95"
            >
              CLOSE TRANSMISSION
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [isMatchWon, setIsMatchWon] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const handleGoal = () => {
    setScore(prev => prev + 1);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#39FF14', '#FFD700', '#001F3F']
    });
    
    if (score + 1 >= 3) {
      setIsMatchWon(true);
      setTimeout(() => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
      }, 500);
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen font-sans selection:bg-neon-green selection:text-black">
      {/* --- Background --- */}
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
      >
        <div className="absolute inset-0 stadium-gradient" />
        <img 
          src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2070&auto=format&fit=crop" 
          alt="Stadium" 
          className="w-full h-full object-cover mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* --- Header / Scoreboard --- */}
      <header className="sticky top-0 z-40 w-full p-4 md:p-6 flex justify-between items-center backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center shadow-[0_0_15px_#39FF14]">
            <Trophy className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-sm font-mono uppercase tracking-tighter text-white/50">Birthday Championship</h1>
            <p className="text-lg font-bold leading-none">LEGEND EDITION</p>
          </div>
        </div>

        <div className="flex items-center space-x-8">
          <div className="hidden md:flex items-center space-x-4 font-mono">
            <div className="text-right">
              <p className="text-[10px] text-white/40 uppercase">Match Time</p>
              <p className="text-neon-green">90:00 + ❤️</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center bg-white/5 px-4 py-1 rounded border border-white/10">
              <span className="text-2xl font-bold tracking-widest">HUSBAND {score} - 0 WORLD</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsLetterOpen(true)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors relative group"
        >
          <MessageCircle className="w-6 h-6 text-neon-green" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-black animate-ping" />
        </button>
      </header>

      {/* --- Hero Section --- */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-block px-4 py-1 bg-neon-green/10 border border-neon-green/30 rounded-full mb-6">
            <span className="text-neon-green font-mono text-xs uppercase tracking-[0.3em]">Player Profile: Active</span>
          </div>
          
          {/* Player Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8 relative group"
          >
            <div className="absolute -inset-4 bg-neon-green/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto rounded-2xl overflow-hidden border-4 border-neon-green shadow-[0_0_30px_rgba(57,255,20,0.3)]">
              <img 
                src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2070&auto=format&fit=crop" 
                alt="The MVP" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4">
                <p className="text-neon-green font-mono text-xs font-bold">RATING: 99</p>
              </div>
            </div>
          </motion.div>

          <h2 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter uppercase italic">
            Happy Birthday <br />
            <span className="text-neon-green glow-text">The MVP</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto font-light">
            "The Love of My Life" — Captain of my heart, MVP of our family, and the greatest teammate I could ever ask for.
          </p>
        </motion.div>

        {/* Animated Football with Trail */}
        <motion.div 
          animate={{ 
            x: [0, 100, -100, 0],
            y: [0, -50, 50, 0],
            rotate: 360
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-1/4 left-1/4 z-0 opacity-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-neon-green blur-2xl opacity-50 animate-pulse" />
            <Activity className="w-24 h-24 text-neon-green" />
          </div>
        </motion.div>

        <motion.div 
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">Scroll to analyze stats</span>
          <div className="w-px h-12 bg-gradient-to-b from-neon-green to-transparent" />
        </motion.div>
      </section>

      {/* --- Stats Section --- */}
      <section className="max-w-7xl mx-auto px-4 py-24 relative z-10">
        <div className="flex items-center space-x-4 mb-12">
          <div className="h-1 w-12 bg-neon-green" />
          <h2 className="text-3xl font-bold uppercase tracking-tight">Player Analytics</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Love Score" value={100} icon={Heart} color="bg-red-500" />
          <StatCard label="Happiness" value={100} icon={Star} color="bg-gold" />
          <StatCard label="Support Level" value={100} icon={ShieldCheck} color="bg-stadium-blue" />
        </div>

        <div className="mt-12 glass-panel p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-white/40 text-xs uppercase mb-1">Position</p>
            <p className="text-xl font-bold">Center of My World</p>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase mb-1">Appearances</p>
            <p className="text-xl font-bold">Every Single Day</p>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase mb-1">Clean Sheets</p>
            <p className="text-xl font-bold">Infinite Grace</p>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase mb-1">Market Value</p>
            <p className="text-xl font-bold text-neon-green">Priceless</p>
          </div>
        </div>
      </section>

      {/* --- Match Highlights Section --- */}
      <section className="max-w-5xl mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black uppercase italic mb-4">Career Highlights</h2>
          <p className="text-white/50">Reviewing the most emotional moments of our journey together.</p>
        </div>

        <div className="relative">
          <MatchHighlight 
            date="Season 1: The Kickoff" 
            title="When We First Met" 
            description="The moment the whistle blew and our journey started. I knew from that first pass that you were the one."
            index={0}
          />
          <MatchHighlight 
            date="Season 2: The Big Transfer" 
            title="Moving In Together" 
            description="Our first home stadium. Building our life brick by brick, goal by goal."
            index={1}
          />
          <MatchHighlight 
            date="Season 3: The Championship" 
            title="Our Wedding Day" 
            description="The ultimate trophy. Saying 'I do' in front of our biggest fans."
            index={2}
          />
          <MatchHighlight 
            date="Current Season: The Legend" 
            title="Every Day With You" 
            description="Every morning is a new match, and every night is a celebration of our win."
            index={3}
          />
        </div>
      </section>

      {/* --- Interactive Goal Section --- */}
      <section className="py-24 bg-neon-green/5 border-y border-neon-green/10 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-black uppercase italic mb-8">Celebrate the Goal!</h2>
          <p className="text-white/60 mb-12 text-lg">Click the ball to score a birthday goal and trigger the stadium celebration!</p>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleGoal}
            className="relative inline-block group"
          >
            <div className="absolute inset-0 bg-neon-green blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="bg-white rounded-full p-8 shadow-[0_0_30px_rgba(255,255,255,0.3)] border-4 border-black">
              <Activity className="w-20 h-20 text-black" />
            </div>
          </motion.button>

          <div className="mt-12 flex justify-center space-x-4">
            {[...Array(3)].map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "w-4 h-4 rounded-full border border-neon-green",
                  score > i ? "bg-neon-green shadow-[0_0_10px_#39FF14]" : "bg-transparent"
                )} 
              />
            ))}
          </div>
          <p className="mt-4 text-xs font-mono text-white/40 uppercase">Score 3 goals for the final whistle</p>
        </div>
      </section>

      {/* --- Final Scene --- */}
      <AnimatePresence>
        {isMatchWon && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-center p-6"
          >
            <motion.div
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", damping: 12 }}
            >
              <Trophy className="w-32 h-32 text-gold mx-auto mb-8 animate-bounce" />
              <h2 className="text-6xl md:text-8xl font-black italic uppercase mb-6 leading-tight">
                MATCH WON! <br />
                <span className="text-neon-green glow-text">CHAMPION</span>
              </h2>
              <div className="space-y-4 max-w-2xl mx-auto">
                <p className="text-2xl md:text-3xl font-bold text-white/80">
                  "You are my biggest goal in life ❤️"
                </p>
                <p className="text-lg text-white/40 font-mono uppercase tracking-widest">
                  Season 2026 • All-Time Legend Status
                </p>
              </div>
              
              <button 
                onClick={() => setIsMatchWon(false)}
                className="mt-12 px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors text-sm uppercase tracking-widest"
              >
                Return to Dashboard
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* --- Footer --- */}
      <footer className="py-12 px-4 border-t border-white/10 text-center relative z-10">
        <div className="flex justify-center space-x-6 mb-6">
          <Heart className="w-5 h-5 text-neon-green" />
          <Trophy className="w-5 h-5 text-gold" />
          <Star className="w-5 h-5 text-stadium-blue" />
        </div>
        <p className="text-white/30 text-xs font-mono uppercase tracking-widest">
          Designed with love for the world's best husband • © 2026
        </p>
      </footer>

      <LoveLetterModal isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
    </div>
  );
}
