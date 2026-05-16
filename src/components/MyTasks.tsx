import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TaskCard } from './TaskCard';
import { Task } from '../types';

interface MyTasksProps {
  tasks: Task[];
  loading: boolean;
  onToggle: (task: Task) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onPromote: (task: Task) => void;
}

type FilterType = 'All' | 'Active' | 'Completed';

export const MyTasks: React.FC<MyTasksProps> = ({ tasks, loading, onToggle, onDelete, onPromote }) => {
  const [filter, setFilter] = useState<FilterType>('All');
  const [optimisticTasks, setOptimisticTasks] = useState<Task[]>([]);

  // Sync with upstream tasks
  useEffect(() => {
    setOptimisticTasks(tasks);
  }, [tasks]);

  const handleToggle = async (task: Task) => {
    // Optimistic Update
    setOptimisticTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t));
    try {
      await onToggle(task);
    } catch (err) {
      console.error("Failed to update task", err);
      // Rollback
      setOptimisticTasks(tasks);
      // Ideally trigger a toast notification here
      alert("Failed to update task status. Changes rolled back.");
    }
  };

  const handleDelete = async (id: string) => {
    setOptimisticTasks(prev => prev.filter(t => t.id !== id));
    try {
      await onDelete(id);
    } catch (err) {
      console.error("Failed to delete task", err);
      setOptimisticTasks(tasks);
      alert("Failed to delete task. Changes rolled back.");
    }
  };

  const filtered = filter === 'All' ? optimisticTasks : filter === 'Active' ? optimisticTasks.filter(t => !t.completed) : optimisticTasks.filter(t => t.completed);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 style={{ fontSize: '40px', fontWeight: 500, letterSpacing: '-0.02em' }} className="text-white font-serif">My Tasks</h3>
        
        {/* Sliding Filter Chips */}
        <div className="relative flex gap-1.5 bg-[#20201f] p-2 rounded-xl border border-[rgba(255,255,255,0.06)]">
          {['All', 'Active', 'Completed'].map(f => (
            <button 
              key={f} 
              onClick={() => setFilter(f as FilterType)}
              className="relative px-6 py-2 rounded-lg text-[15px] font-medium transition-colors z-10"
            >
              <span className={`relative z-10 ${filter === f ? 'text-white' : 'text-[#919096] hover:text-[#e5e2e1]'}`}>
                {f}
              </span>
              {filter === f && (
                <motion.div 
                  layoutId="active-filter" 
                  className="absolute inset-0 bg-[#2a2a2a] rounded-lg shadow-sm"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-20 text-center text-[#46464c] text-[18px]">Syncing tasks…</div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.length === 0
              ? <div className="py-20 text-center text-[#46464c] italic text-[20px]">Quiet mind. Empty space.</div>
              : filtered.map(t => <TaskCard key={t.id} task={t} onToggle={handleToggle} onDelete={handleDelete} onPromote={onPromote} />)
            }
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
