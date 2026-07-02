import React, { useState } from 'react';
import { Plus, X, Clock } from 'lucide-react';

export default function TaskInput({ onAdd }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('60');
  const [color, setColor] = useState('#3b82f6');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    // Request notification permission if not already granted/denied (triggered by user gesture)
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    
    onAdd({
      id: crypto.randomUUID(),
      title,
      timeString: time || null,
      durationMinutes: parseInt(duration),
      color,
      status: 'pending',
      dateAdded: new Date().toISOString().split('T')[0]
    });
    
    setTitle('');
    setTime('');
    setDuration('60');
    setIsOpen(false);
  };

  const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#ef4444', '#f59e0b'];

  return (
    <>
      <div className="fab-container">
        <button className="fab" onClick={() => setIsOpen(true)}>
          <Plus size={28} />
        </button>
      </div>

      {isOpen && (
        <div 
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'
          }}
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="animate-slide-up glass"
            style={{ 
              padding: '24px', 
              borderTopLeftRadius: '24px', 
              borderTopRightRadius: '24px',
              borderBottom: 'none'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2>New Task</h2>
              <button onClick={() => setIsOpen(false)}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={e => setTitle(e.target.value)}
                autoFocus
                style={{
                  width: '100%', padding: '16px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)', fontSize: '18px'
                }}
              />
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Start Time</label>
                  <input 
                    type="time" 
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    style={{
                      width: '100%', padding: '12px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)', colorScheme: 'dark'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Duration</label>
                  <select
                    value={duration}
                    onChange={e => setDuration(e.target.value)}
                    style={{
                      width: '100%', padding: '12px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)', color: 'inherit', border: 'none', outline: 'none'
                    }}
                  >
                    <option value="15">15 min</option>
                    <option value="30">30 min</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Color Tag</label>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {colors.map(c => (
                    <div 
                      key={c}
                      onClick={() => setColor(c)}
                      style={{
                        width: '32px', height: '32px', borderRadius: '50%', backgroundColor: c,
                        cursor: 'pointer', border: color === c ? '3px solid white' : '3px solid transparent'
                      }}
                    />
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                style={{
                  width: '100%', padding: '16px', borderRadius: '12px', marginTop: '12px',
                  background: 'var(--text-primary)', color: 'var(--bg-color)', fontWeight: 'bold', fontSize: '16px'
                }}
              >
                Add Task
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
