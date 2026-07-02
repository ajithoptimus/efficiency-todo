import React, { useState, useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import TaskList from './components/TaskList';
import TaskInput from './components/TaskInput';

export default function App() {
  // Load tasks from local storage on mount
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('efficiency-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse tasks", e);
        return [];
      }
    }
    return [];
  });

  // Save tasks to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('efficiency-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Check for upcoming tasks every minute
  useEffect(() => {
    // Check if notifications are supported and we have permission
    if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }

    const interval = setInterval(() => {
      if ('Notification' in window && Notification.permission === 'granted') {
        const now = new Date();
        const todayStr = now.toISOString().split('T')[0];
        
        // Add 15 minutes to current time
        const targetTime = new Date(now.getTime() + 15 * 60000);
        const targetHours = targetTime.getHours().toString().padStart(2, '0');
        const targetMinutes = targetTime.getMinutes().toString().padStart(2, '0');
        const targetTimeString = `${targetHours}:${targetMinutes}`;
        
        setTasks(prevTasks => {
          let updated = false;
          const newTasks = prevTasks.map(t => {
            if (
              t.dateAdded === todayStr &&
              t.status === 'pending' &&
              t.timeString === targetTimeString &&
              !t.notified
            ) {
              new Notification('Upcoming Task', {
                body: `Your task "${t.title}" is scheduled to start in 15 minutes!`,
                icon: '/pwa-192x192.png'
              });
              updated = true;
              return { ...t, notified: true };
            }
            return t;
          });
          return updated ? newTasks : prevTasks;
        });
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleAddTask = (newTask) => {
    setTasks(prev => [...prev, newTask]);
  };

  const handleStartTask = (id) => {
    setTasks(prev => prev.map(t => {
      // Mark any other active task as pending
      if (t.status === 'active') return { ...t, status: 'pending' };
      // Set the new task as active
      if (t.id === id) return { ...t, status: 'active' };
      return t;
    }));
  };

  const handleCompleteTask = (id) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'completed' } : t
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ProgressBar tasks={tasks} />
      
      <div style={{ flex: 1 }}>
        <TaskList 
          tasks={tasks} 
          onStart={handleStartTask}
          onComplete={handleCompleteTask}
          onDelete={handleDeleteTask}
        />
      </div>

      <TaskInput onAdd={handleAddTask} />
    </div>
  );
}
