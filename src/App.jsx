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
