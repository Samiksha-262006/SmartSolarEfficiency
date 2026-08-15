import React from 'react';

const AlertCard = ({ title, message, priority, time, location }) => {
  const isHigh = priority === 'high' || priority === 'High' || priority === 'CRITICAL';
  
  const getIcon = (cardTitle) => {
    const lowerTitle = cardTitle ? cardTitle.toLowerCase() : '';
    
    if (lowerTitle.includes('battery')) {
      return '🔋';
    } else if (lowerTitle.includes('grid') || lowerTitle.includes('graph')) {
      return '📊';
    } else if (lowerTitle.includes('weather') || lowerTitle.includes('solar')) {
      return '☀️';
    } else if (lowerTitle.includes('maintenance') || lowerTitle.includes('cleaning') || lowerTitle.includes('soiling')) {
      return '⚠️'; 
    }
    return '⚠️'; 
  };

  return (
    <div className={`mb-4 p-5 rounded-2xl border ${isHigh ? 'border-rose-500/40 bg-rose-500/5' : 'border-slate-800 bg-slate-900'} flex gap-4 items-start shadow-md`}>
      <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center text-xl shrink-0 border border-slate-800">
        {getIcon(title)}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h3 className="text-white font-bold text-base sm:text-lg">{title}</h3>
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${isHigh ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'}`}>
            ● {priority} Priority
          </span>
        </div>
        
        <p className="text-slate-300 text-xs sm:text-sm mt-1">{message}</p>
        <div className="flex gap-4 mt-3 text-xs text-slate-400 font-semibold tracking-wider font-mono">
          <span className="flex items-center gap-1">📍 {location || 'System'}</span>
          <span className="flex items-center gap-1">🕒 {time || 'Just now'}</span>
        </div>
      </div>
    </div>
  );
};

export default AlertCard;
