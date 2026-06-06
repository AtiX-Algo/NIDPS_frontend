import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import StatCards from './components/StatCards';
import LiveTrafficTable from './components/LiveTrafficTable';

const socket = io('http://localhost:4000');

function App() {
  const [alerts, setAlerts] = useState([]);
  const [blockedCount, setBlockedCount] = useState(0);
  const [totalPackets, setTotalPackets] = useState(0);

  useEffect(() => {
    // 1. Fetch historical data on load
    fetch('http://localhost:4000/api/alerts/history')
      .then((res) => res.json())
      .then((data) => {
        setAlerts(data);
        setTotalPackets(data.length);
        setBlockedCount(data.filter(a => a.action_taken === 'Blocked').length);
      })
      .catch((err) => console.log('No history found yet.'));

    // 2. Listen for REAL-TIME alerts
    socket.on('new_alert', (newAlert) => {
      setAlerts((prevAlerts) => [newAlert, ...prevAlerts].slice(0, 15));
      setTotalPackets((prev) => prev + 1);
      if (newAlert.action_taken === 'Blocked') {
        setBlockedCount((prev) => prev + 1);
      }
    });

    // 3. Listen for SYSTEM RESET
    socket.on('system_reset', () => {
      setAlerts([]);
      setBlockedCount(0);
      setTotalPackets(0);
    });

    return () => {
      socket.off('new_alert');
      socket.off('system_reset');
    };
  }, []);

  const handlePurgeDatabase = async () => {
    if (window.confirm("WARNING: Permanently delete all network logs from MongoDB?")) {
      try {
        const response = await fetch('http://localhost:4000/api/alerts', { method: 'DELETE' });
        if (response.ok) {
          setAlerts([]);
          setBlockedCount(0);
          setTotalPackets(0);
        }
      } catch (error) {
        console.error("Failed to purge database:", error);
      }
    }
  };

  // Calculate Block Rate
  const blockRate = totalPackets > 0 ? ((blockedCount / totalPackets) * 100).toFixed(1) : 0;

  return (
    <div className="min-h-screen p-8 font-mono tracking-wide">
      <div className="max-w-7xl mx-auto">
        
        {/* Header matching the screenshot exactly */}
        <header className="flex justify-between items-center mb-8 glass-panel p-4 px-6 border-b border-gray-800/50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 flex items-center justify-center border border-red-500 rounded text-red-500 font-bold text-xl card-glow shadow-[inset_0_0_10px_rgba(220,38,38,0.2)]">
              N
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-100 tracking-widest">
               <span className="text-red-500">AtiX</span> N.I.D.P.S.
              </h1>
              <p className="text-gray-500 text-[10px] mt-1 uppercase tracking-[0.2em]">
                Network Intrusion Detection & Prevention System - SOC V2.4
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs text-gray-400 border border-gray-800 rounded px-3 py-1.5 bg-black/40">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>ENGINES ONLINE</span>
            </div>
            <button 
              onClick={handlePurgeDatabase}
              className="text-[10px] uppercase tracking-wider border border-red-900/50 text-red-500 px-3 py-1.5 rounded hover:bg-red-900/20 transition-all"
            >
              Purge DB
            </button>
          </div>
        </header>

        {/* Top Stats */}
        <StatCards blockedCount={blockedCount} totalPackets={totalPackets} blockRate={blockRate} />

        {/* Live Traffic Feed */}
        <LiveTrafficTable alerts={alerts} />

      </div>
    </div>
  );
}

export default App;