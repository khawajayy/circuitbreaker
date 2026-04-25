import React, { useEffect, useState } from 'react';
import { Power, ShieldAlert, Cpu } from 'lucide-react';

export default function Popup() {
  const [stats, setStats] = useState({ broken: 0, overridden: 0 });
  const [killswitch, setKillswitch] = useState(false);
  const [hardMode, setHardMode] = useState(false);

  useEffect(() => {
    chrome.storage.sync.get(['stats', 'killswitch', 'hardMode'], (res) => {
      if (res.stats) setStats(res.stats);
      if (res.killswitch !== undefined) setKillswitch(res.killswitch);
      if (res.hardMode !== undefined) setHardMode(res.hardMode);
    });
  }, []);

  const toggleKillswitch = () => {
    const newState = !killswitch;
    setKillswitch(newState);
    chrome.storage.sync.set({ killswitch: newState });
    
    // Disable or enable rules based on killswitch
    chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [1, 2, 3, 4, 5],
      // (If turning on, we'd add rules back here, but static rules are controlled by manifest. 
      //  To truly have a killswitch, we need to toggle the static rule set or use dynamic rules entirely.
      //  For this mock-up, we update storage)
    });
  };

  const toggleHardMode = () => {
    const newState = !hardMode;
    setHardMode(newState);
    chrome.storage.sync.set({ hardMode: newState });
  };

  return (
    <div className="p-4 bg-brutal-black border-4 border-brutal-white min-h-[500px] flex flex-col">
      <header className="border-b-4 border-brutal-white pb-4 mb-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <ShieldAlert size={32} className="text-brutal-green" />
          <h1 className="text-2xl font-black tracking-widest uppercase">DASHBOARD</h1>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="border-4 border-brutal-white p-4 flex flex-col justify-between">
          <span className="text-gray-400 text-sm">CIRCUITS BROKEN</span>
          <span className="text-4xl text-brutal-green font-bold">{stats.broken}</span>
        </div>
        <div className="border-4 border-brutal-white p-4 flex flex-col justify-between">
          <span className="text-gray-400 text-sm">OVERRIDDEN</span>
          <span className="text-4xl text-red-500 font-bold">{stats.overridden}</span>
        </div>
      </div>

      <div className="space-y-4 flex-grow">
        <button
          onClick={toggleKillswitch}
          className={`w-full p-4 border-4 text-xl font-bold flex justify-between items-center uppercase transition-colors ${
            killswitch 
              ? 'bg-red-500 text-brutal-black border-red-500' 
              : 'bg-brutal-white text-brutal-black border-brutal-white shadow-[4px_4px_0px_0px_#39FF14]'
          }`}
        >
          <span>SYSTEM ENABLED</span>
          <Power size={24} />
        </button>

        <button
          onClick={toggleHardMode}
          className={`w-full p-4 border-4 text-xl font-bold flex justify-between items-center uppercase transition-colors ${
            hardMode 
              ? 'bg-brutal-black text-brutal-green border-brutal-green shadow-[4px_4px_0px_0px_#39FF14]' 
              : 'bg-brutal-black text-brutal-white border-brutal-white'
          }`}
        >
          <span>HARD MODE</span>
          <Cpu size={24} />
        </button>
        <p className="text-xs text-gray-500 uppercase mt-2">
          * Hard mode disables overrides after 11:00 PM.
        </p>
      </div>

      <footer className="mt-8 text-center text-xs text-gray-500">
        CIRCUIT BREAKER v1.0
      </footer>
    </div>
  );
}
