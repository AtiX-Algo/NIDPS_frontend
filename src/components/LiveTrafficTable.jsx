import React from 'react';

const LiveTrafficTable = ({ alerts }) => {
  
  // Helper to format time strictly to HH:MM:SS.ms
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[1].slice(0, 12);
  };

  const generateRandomIP = () => `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;

  return (
    <div className="glass-panel border-gray-800/60 overflow-hidden">
      
      <div className="p-4 border-b border-gray-800/60 bg-black/40 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          <h2 className="text-sm font-bold text-gray-200 uppercase tracking-widest">Live Traffic — Inference Stream</h2>
        </div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Showing last {alerts.length} / 15</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="text-gray-500 text-[10px] uppercase tracking-widest border-b border-gray-800/60 bg-[#0c0505]">
            <tr>
              <th className="p-4 font-normal">Time</th>
              <th className="p-4 font-normal">Engine</th>
              <th className="p-4 font-normal">Attack Vector</th>
              <th className="p-4 font-normal">SRC → DST</th>
              <th className="p-4 font-normal">Proto</th>
              <th className="p-4 font-normal">Conf</th>
              <th className="p-4 font-normal">MSE</th>
              <th className="p-4 font-normal text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {alerts.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-12 text-gray-600">Awaiting network traffic...</td>
              </tr>
            ) : (
              alerts.map((alert, index) => {
                // Determine the exact state
                const isBlocked = alert.action_taken === 'Blocked';
                const isQuarantined = alert.action_taken === 'Quarantined';
                const isDuck = alert.engine === 'DNS_Layer';
                
                const srcIp = alert.source_ip !== "Unknown" ? alert.source_ip : generateRandomIP();
                const dstIp = generateRandomIP();
                const proto = isDuck ? "UDP/53" : "TCP/443";

                // Determine row background color based on threat level
                let rowBgClass = 'bg-transparent';
                if (isBlocked) rowBgClass = 'bg-[rgba(40,5,5,0.4)]';
                if (isQuarantined) rowBgClass = 'bg-[rgba(40,30,5,0.3)]'; // Amber tint for anomalies

                return (
                  <tr 
                    key={index} 
                    className={`border-b border-gray-800/30 transition-colors duration-300 ${rowBgClass}`}
                  >
                    <td className="p-4 text-gray-400">{formatTime(alert.timestamp)}</td>
                    
                    <td className="p-4 font-bold">
                      {isDuck ? (
                        <span className="text-yellow-600">DUCK</span>
                      ) : (
                        <span className="text-red-500">VOLT</span>
                      )}
                    </td>
                    
                    {/* Attack Vector Text Color */}
                    <td className={`p-4 font-semibold ${
                      isBlocked ? 'text-gray-100' : isQuarantined ? 'text-yellow-500' : 'text-gray-400'
                    }`}>
                      {alert.attack_type === 'Normal' || alert.attack_type === 'Benign' 
                        ? 'Benign Query' 
                        : alert.attack_type}
                    </td>
                    
                    <td className="p-4 text-[10px] text-gray-500 leading-tight">
                      {srcIp} →<br/>{dstIp}
                    </td>

                    <td className="p-4 text-gray-500">{proto}</td>
                    
                    <td className={`p-4 font-bold ${
                      isBlocked ? 'text-red-500' : isQuarantined ? 'text-yellow-500' : 'text-gray-500'
                    }`}>
                      {alert.confidence_score ? `${alert.confidence_score.toFixed(1)}%` : '-'}
                    </td>
                    
                    <td className={`p-4 ${isQuarantined ? 'text-yellow-500 font-bold' : 'text-gray-400'}`}>
                      {alert.anomaly_mse ? alert.anomaly_mse.toFixed(4) : '-'}
                    </td>
                    
                    <td className="p-4 text-right">
                      {/* The 3-State Action Pills */}
                      {isBlocked && (
                        <div className="inline-flex items-center space-x-1.5 border border-red-900 bg-red-950/30 px-2 py-1 rounded text-[10px] font-bold text-red-500 uppercase tracking-widest">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span>Blocked</span>
                        </div>
                      )}
                      
                      {isQuarantined && (
                        <div className="inline-flex items-center space-x-1.5 border border-yellow-700 bg-yellow-900/20 px-2 py-1 rounded text-[10px] font-bold text-yellow-500 uppercase tracking-widest">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                          <span>Quarantined</span>
                        </div>
                      )}

                      {!isBlocked && !isQuarantined && (
                        <div className="inline-flex items-center space-x-1.5 border border-emerald-900 bg-emerald-950/30 px-2 py-1 rounded text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          <span>Allowed</span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LiveTrafficTable;