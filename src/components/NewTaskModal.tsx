import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Task } from '../types';

interface NewTaskModalProps {
  onAdd: (taskData: Partial<Task>) => void;
  onClose: () => void;
}

export const NewTaskModal: React.FC<NewTaskModalProps> = ({ onAdd, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [pomodoros, setPomodoros] = useState<number>(2);

  const isValid = title.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    
    onAdd({
      text: title,
      subtitle: description,
      priority,
      estimatedPomodoros: pomodoros,
      status: 'Active'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-md" 
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg glass-modal p-8 shadow-2xl overflow-hidden"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-serif text-white font-medium">New Task</h2>
          <button onClick={onClose} className="text-[#919096] hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#c5c5d8]">Task Title</label>
            <input 
              autoFocus
              type="text" 
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Design Homepage Hero" 
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder:text-[#46464c] focus:outline-none focus:border-[#e6e6fa] focus:ring-1 focus:ring-[#e6e6fa] transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#c5c5d8]">Description</label>
            <textarea 
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Optional details or subtasks..." 
              rows={3}
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder:text-[#46464c] focus:outline-none focus:border-[#e6e6fa] focus:ring-1 focus:ring-[#e6e6fa] transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#c5c5d8]">Priority</label>
              <select 
                value={priority}
                onChange={e => setPriority(e.target.value as any)}
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#e6e6fa] focus:ring-1 focus:ring-[#e6e6fa] transition-all appearance-none"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#c5c5d8]">Est. Pomodoros</label>
              <input 
                type="number" 
                min="1" max="20"
                value={pomodoros}
                onChange={e => setPomodoros(parseInt(e.target.value) || 1)}
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#e6e6fa] focus:ring-1 focus:ring-[#e6e6fa] transition-all"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={!isValid}
            className="w-full btn-primary py-4 mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center text-lg"
          >
            Create Task
          </button>
        </form>
      </motion.div>
    </div>
  );
};
