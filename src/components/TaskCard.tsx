import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, MoreHorizontal, Target, Edit3, Archive } from 'lucide-react';
import { Task } from '../types';

export const Chip: React.FC<{ label: string; variant?: 'neutral' | 'error' | 'lavender' }> = ({ label, variant = 'neutral' }) => {
  const styles = {
    lavender: 'bg-[rgba(230,230,250,0.10)] text-[#c5c5d8] border border-[rgba(230,230,250,0.15)]',
    error:    'bg-[rgba(255,180,171,0.10)] text-[#ffb4ab] border border-[rgba(255,180,171,0.20)]',
    neutral:  'bg-[rgba(255,255,255,0.05)] text-[#919096] border border-[rgba(255,255,255,0.08)]',
  };
  return <span className={`chip ${styles[variant]}`}>{label}</span>;
};

const ZenCheckbox: React.FC<{ checked: boolean; onToggle: () => void }> = ({ checked, onToggle }) => (
  <div onClick={onToggle} className={`zen-checkbox cursor-pointer ${checked ? 'checked' : ''}`}>
    {checked && <Check size={16} className="text-[#2e2f3e] stroke-[3px]" />}
  </div>
);

interface TaskCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: string) => void;
  onPromote: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete, onPromote }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
      className="glass-card px-8 py-6 flex items-center gap-6 group relative">
      <ZenCheckbox checked={task.completed} onToggle={() => onToggle(task)} />
      <div className="flex-1 min-w-0">
        <p className={`text-[20px] font-medium leading-snug truncate transition-all ${task.completed ? 'line-through text-[#46464c]' : 'text-[#e5e2e1]'}`}>
          {task.text}
        </p>
        {task.subtitle && <p className="text-[15px] text-[#919096] mt-1 truncate">{task.subtitle}</p>}
      </div>
      <div className="flex items-center gap-4 flex-shrink-0 relative">
        {task.tag && <Chip label={task.tag} variant="lavender" />}
        <button onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-[#46464c] hover:text-[#ffb4ab]">
          <Trash2 size={20} />
        </button>
        <button onClick={() => setShowMenu(!showMenu)} className="text-[#46464c] cursor-pointer hover:text-[#919096]">
          <MoreHorizontal size={24} />
        </button>

        {/* Context Menu */}
        <AnimatePresence>
          {showMenu && (
            <motion.div 
              ref={menuRef}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute right-0 top-10 w-48 bg-[rgba(30,30,30,0.8)] backdrop-blur-xl border border-[rgba(255,255,255,0.1)] rounded-xl shadow-2xl overflow-hidden z-50 flex flex-col p-1"
            >
              <button onClick={() => { onPromote(task); setShowMenu(false); }} className="flex items-center gap-3 px-3 py-2.5 text-[14px] text-white hover:bg-[rgba(255,255,255,0.1)] rounded-lg transition-colors text-left">
                <Target size={16} className="text-[#e6e6fa]" /> Promote to Focus
              </button>
              <button onClick={() => setShowMenu(false)} className="flex items-center gap-3 px-3 py-2.5 text-[14px] text-white hover:bg-[rgba(255,255,255,0.1)] rounded-lg transition-colors text-left">
                <Edit3 size={16} className="text-[#c5c5d8]" /> Edit Metadata
              </button>
              <button onClick={() => setShowMenu(false)} className="flex items-center gap-3 px-3 py-2.5 text-[14px] text-white hover:bg-[rgba(255,255,255,0.1)] rounded-lg transition-colors text-left">
                <Archive size={16} className="text-[#c5c5d8]" /> Archive
              </button>
              <div className="h-px bg-[rgba(255,255,255,0.1)] my-1 mx-2" />
              <button onClick={() => { onDelete(task.id); setShowMenu(false); }} className="flex items-center gap-3 px-3 py-2.5 text-[14px] text-[#ffb4ab] hover:bg-[rgba(255,180,171,0.1)] rounded-lg transition-colors text-left">
                <Trash2 size={16} /> Delete
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
