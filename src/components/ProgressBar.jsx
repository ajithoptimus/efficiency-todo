import React from 'react';
import { Flame } from 'lucide-react';

export default function ProgressBar({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  // Mock streak for now
  const streak = 12;

  return (
    <div className="glass glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '22px' }}>Good morning!</h1>
        <p style={{ marginTop: '4px', opacity: 0.8 }}>Let's crush it today.</p>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '12px', color: 'var(--accent-red)', fontWeight: 600, fontSize: '14px' }}>
          <Flame size={18} style={{ marginRight: '4px' }} />
          <span>{streak} Day Streak</span>
        </div>
      </div>
      
      <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="var(--surface-border)"
            strokeWidth="6"
            fill="transparent"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="var(--accent-blue)"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
          />
        </svg>
        <div style={{ position: 'absolute', fontWeight: 'bold', fontSize: '18px' }}>
          {percentage}%
        </div>
      </div>
    </div>
  );
}
