import React from 'react';
import { Shield, Activity, Cpu, TriangleAlert } from 'lucide-react';

const StatCards = ({ blockedCount, totalPackets, blockRate }) => {
  // Format numbers to have leading zeros (e.g., 0016)
  const formatNumber = (num) => num.toString().padStart(4, '0');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      
      {/* 1. Threats Blocked Card (Red Glow) */}
      <div className="glass-panel card-glow p-5 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <p className="text-gray-400 text-xs uppercase tracking-widest">Threats Blocked</p>
          <Shield size={16} className="text-red-500" />
        </div>
        <div className="mt-4">
          <h3 className="text-5xl font-bold text-red-500 drop-shadow-[0_0_8px_rgba(220,38,38,0.6)] tracking-wider">
            {formatNumber(blockedCount)}
          </h3>
          <p className="text-[11px] text-gray-400 mt-2 tracking-widest">
            Block rate <span className="font-bold text-gray-200">{blockRate}%</span>
          </p>
        </div>
      </div>

      {/* 2. Packets Analyzed Card */}
      <div className="glass-panel p-5 flex flex-col justify-between border-gray-800/60 shadow-lg">
        <div className="flex justify-between items-start">
          <p className="text-gray-400 text-xs uppercase tracking-widest">Packets Analyzed</p>
          <Activity size={16} className="text-emerald-500" />
        </div>
        <div className="mt-4">
          <h3 className="text-5xl font-bold text-gray-100 tracking-wider">
            {formatNumber(totalPackets)}
          </h3>
          <div className="flex items-center space-x-2 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <p className="text-[11px] text-gray-400 tracking-widest">Stream live</p>
          </div>
        </div>
      </div>

      {/* 3. Volt Typhoon Accuracy Card */}
      <div className="glass-panel p-5 flex flex-col justify-between border-gray-800/60 shadow-lg">
        <div className="flex justify-between items-start">
          <p className="text-gray-400 text-xs uppercase tracking-widest">Volt Typhoon XGB</p>
          <Cpu size={16} className="text-yellow-600" />
        </div>
        <div className="mt-4">
          <h3 className="text-5xl font-bold text-gray-100 tracking-wider">
            99.2<span className="text-3xl">%</span>
          </h3>
          <p className="text-[11px] text-gray-400 mt-2 tracking-widest">
            LOTL flow classifier · F1 0.991
          </p>
        </div>
      </div>

      {/* 4. Sitting Duck Accuracy Card */}
      <div className="glass-panel p-5 flex flex-col justify-between border-gray-800/60 shadow-lg">
        <div className="flex justify-between items-start">
          <p className="text-gray-400 text-xs uppercase tracking-widest">Sitting Duck XGB</p>
          <TriangleAlert size={16} className="text-yellow-500" />
        </div>
        <div className="mt-4">
          <h3 className="text-5xl font-bold text-gray-100 tracking-wider">
            98.4<span className="text-3xl">%</span>
          </h3>
          <p className="text-[11px] text-gray-400 mt-2 tracking-widest">
            DNS hijack detector · F1 0.978
          </p>
        </div>
      </div>

    </div>
  );
};

export default StatCards;