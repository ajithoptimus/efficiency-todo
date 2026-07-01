import React from 'react';
import { CheckCircle, Circle, Play, Trash2 } from 'lucide-react';

export default function TaskList({ tasks, onComplete, onStart, onDelete }) {
  // Sort tasks by time
  const sortedTasks = [...tasks].sort((a, b) => {
    if (!a.timeString) return 1;
    if (!b.timeString) return -1;
    return a.timeString.localeCompare(b.timeString);
  });

  const activeTask = sortedTasks.find(t => t.status === 'active');
  const pendingTasks = sortedTasks.filter(t => t.status === 'pending');
  const completedTasks = sortedTasks.filter(t => t.status === 'completed');

  const TaskCard = ({ task, isActive }) => (
    <div 
      className={`glass-card ${isActive ? 'animate-fade-in' : ''}`}
      style={{ 
        display: 'flex', alignItems: 'center', marginBottom: '12px',
        borderLeft: `4px solid ${task.color || 'var(--accent-blue)'}`,
        background: isActive ? 'rgba(255,255,255,0.1)' : 'var(--surface-color)',
        boxShadow: isActive ? `0 0 20px ${task.color}40` : 'var(--glass-shadow)'
      }}
    >
      <div style={{ flex: 1 }}>
        <h3 style={{ 
          fontSize: isActive ? '18px' : '16px', 
          margin: 0, 
          textDecoration: task.status === 'completed' ? 'line-through' : 'none',
          color: task.status === 'completed' ? 'var(--text-secondary)' : 'var(--text-primary)'
        }}>
          {task.title}
        </h3>
        {(task.timeString || task.durationMinutes) && (
          <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'var(--text-secondary)' }}>
            {task.timeString && <span>{task.timeString} </span>}
            {task.durationMinutes && <span>({task.durationMinutes}m)</span>}
          </p>
        )}
      </div>
      
      <div style={{ display: 'flex', gap: '8px' }}>
        {task.status === 'pending' && (
          <button onClick={() => onStart(task.id)} style={{ color: 'var(--accent-green)', padding: '8px' }}>
            <Play size={20} fill="currentColor" />
          </button>
        )}
        
        {task.status !== 'completed' && (
          <button onClick={() => onComplete(task.id)} style={{ color: 'var(--text-primary)', padding: '8px' }}>
            <Circle size={24} />
          </button>
        )}
        
        {task.status === 'completed' && (
          <button onClick={() => onDelete(task.id)} style={{ color: 'var(--text-secondary)', padding: '8px' }}>
            <CheckCircle size={24} color="var(--accent-green)" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ paddingBottom: '80px' }}>
      {activeTask && (
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-blue)' }}>Current Focus</h2>
          <TaskCard task={activeTask} isActive={true} />
        </div>
      )}

      {pendingTasks.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <h2>Up Next</h2>
          {pendingTasks.map(t => <TaskCard key={t.id} task={t} />)}
        </div>
      )}

      {completedTasks.length > 0 && (
        <div>
          <h2>Completed</h2>
          <div style={{ opacity: 0.6 }}>
            {completedTasks.map(t => <TaskCard key={t.id} task={t} />)}
          </div>
        </div>
      )}
      
      {tasks.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '64px', color: 'var(--text-secondary)' }}>
          <p>No tasks for today.</p>
          <p>Tap the + button to add one.</p>
        </div>
      )}
    </div>
  );
}
