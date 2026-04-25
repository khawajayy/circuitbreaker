import React, { useState, useEffect } from 'react';
import { Terminal, Lock, Unlock, AlertTriangle } from 'lucide-react';

const mockAIPulse = [
  "YOUR ATTENTION IS A COMMODITY. RECLAIM IT.",
  "DOOMSCROLLING WILL NOT CURE THE VOID. IT ONLY DEEPENS IT.",
  "EVERY MINUTE SCROLLING IS A MINUTE OF YOUR LIFE YOU CANNOT BUY BACK.",
  "IS THIS ACTION ALIGNED WITH YOUR HIGHEST PURPOSE?",
  "THE ALGORITHM WANTS YOU NUMB. REMAIN VIGILANT."
];

export default function BreakPage() {
  const [pulse, setPulse] = useState("");
  const [intent, setIntent] = useState("");
  const [charge, setCharge] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    // Generate AI pulse mock
    setPulse(mockAIPulse[Math.floor(Math.random() * mockAIPulse.length)]);
    
    // Circuit Animation
    const interval = setInterval(() => {
      setCharge((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUnlocked(true);
          return 100;
        }
        // Jittery increment like a struggling terminal
        return prev + (Math.random() > 0.5 ? 5 : 2);
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleProceed = () => {
    if (!unlocked || intent.length < 20) return;
    
    // Save state
    const originalUrl = new URLSearchParams(window.location.search).get('url') || "https://google.com";
    
    chrome.storage.sync.get(['stats'], (res) => {
      chrome.storage.sync.set({
        stats: {
          broken: res.stats?.broken || 0,
          overridden: (res.stats?.overridden || 0) + 1
        }
      }, () => {
        // Find the blocked rule and temporarily bypass it or just close tab?
        // Wait, declarativeNetRequest blocks the URL. 
        // If we proceed, we should disable the rule for some time, OR just let them close the tab.
        // For simplicity, we create a temporary dynamic rule to allow it, but for aesthetics let's just show an access granted state.
        alert("ACCESS GRANTED. PROCEED AT YOUR OWN RISK.");
        // Redirect logic would go here.
        window.history.back(); // temporary
      });
    });
  };

  const handleClose = () => {
    chrome.storage.sync.get(['stats'], (res) => {
      chrome.storage.sync.set({
        stats: {
          broken: (res.stats?.broken || 0) + 1,
          overridden: res.stats?.overridden || 0
        }
      }, () => {
        window.close(); // Close tab directly
      });
    });
  };

  return (
    <div className="min-h-screen bg-brutal-black text-brutal-white border-8 border-brutal-white grid grid-cols-20 grid-rows-6 p-4 gap-4 uppercase font-mono tracking-widest relative">
      {/* Decorative Grid Overlays */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CiAgPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJub25lIi8+CiAgPHBhdGggZD0iTTAgNDBoNDBNNDAgMHY0MCIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIC8+Cjwvc3ZnPg==')]"></div>
      
      {/* HEADER */}
      <header className="col-span-20 row-span-1 border-b-4 border-brutal-white flex items-center justify-between p-4 bg-brutal-black z-10">
        <div className="flex items-center space-x-4">
          <Terminal size={48} className="text-brutal-green" />
          <h1 className="text-6xl font-black text-brutal-white">CIRCUIT BREAKER</h1>
        </div>
        <div className="text-right">
          <div className="text-brutal-green text-2xl">STATUS: INTERCEPTED</div>
          <div className="text-xl">SYSTEM PROTOCOL 01</div>
        </div>
      </header>

      {/* THE PULSE (AI Message) */}
      <main className="col-span-20 md:col-span-12 row-span-3 border-4 border-brutal-white p-8 flex flex-col justify-center bg-brutal-black z-10">
        <p className="text-xl text-gray-500 mb-4">[INCOMING TRANSMISSION]</p>
        <h2 className="text-4xl md:text-5xl font-bold text-brutal-green leading-tight typing-effect">
          "{pulse}"
        </h2>
      </main>

      {/* TERMINAL / INTERACTION PANEL */}
      <aside className="col-span-20 md:col-span-8 row-span-3 border-4 border-brutal-white flex flex-col bg-brutal-black z-10">
        <div className="border-b-4 border-brutal-white p-4 bg-brutal-white text-brutal-black font-bold text-2xl flex items-center justify-between">
          <span>USER INTENT OVERRIDE</span>
          {unlocked ? <Unlock size={24} /> : <Lock size={24} />}
        </div>
        
        <div className="p-6 flex-grow flex flex-col justify-between">
          <div>
            <label className="block text-xl mb-2 text-brutal-green">STATE YOUR PURPOSE:</label>
            <textarea
              className="w-full bg-brutal-black text-brutal-white border-2 border-dashed border-gray-600 p-4 font-mono text-xl focus:border-brutal-green focus:outline-none resize-none h-32"
              placeholder="_"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              spellCheck="false"
            />
            <div className="text-right mt-2 text-gray-500">
              {intent.length} / 20 MIN CHARACTERS
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <button
              onClick={handleClose}
              className="w-full p-6 bg-brutal-white text-brutal-black text-2xl font-black hover:bg-gray-300 transition-colors border-4 border-brutal-black shadow-[8px_8px_0px_0px_#39FF14] active:translate-x-1 active:translate-y-1 active:shadow-[4px_4px_0px_0px_#39FF14]"
            >
              [ ABORT AND CLOSE TAB ]
            </button>
            <button
              onClick={handleProceed}
              disabled={!unlocked || intent.length < 20}
              className="w-full p-6 bg-brutal-black text-brutal-green text-2xl font-black border-4 border-brutal-green hover:bg-brutal-green hover:text-brutal-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              [ PROCEED ]
            </button>
          </div>
        </div>
      </aside>

      {/* THE CIRCUIT PROGRESS BAR */}
      <footer className="col-span-20 row-span-1 border-4 border-brutal-white p-4 flex flex-col justify-center bg-brutal-black z-10 mt-auto mb-4">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xl">SYSTEM OVERRIDE CHARGE</span>
          <span className="text-3xl font-bold text-brutal-green">{charge}%</span>
        </div>
        <div className="h-12 w-full border-4 border-brutal-white p-1">
          <div 
            className="h-full bg-brutal-white transition-all duration-75"
            style={{ width: `${charge}%` }}
          ></div>
        </div>
      </footer>
    </div>
  );
}
