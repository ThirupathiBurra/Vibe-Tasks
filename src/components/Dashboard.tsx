import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { FocusMode } from './FocusMode';
import { MyTasks } from './MyTasks';
import { WeeklyProgress } from './WeeklyProgress';
import { Task } from '../types';

interface DashboardProps {
  tasks: Task[];
  loading: boolean;
  searchQuery: string;
  onToggle: (task: Task) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks, loading, searchQuery, onToggle, onDelete }) => {
  const [activeFocusTask, setActiveFocusTask] = useState<Task | null>(null);

  const filteredTasks = tasks.filter(t => {
    if (!searchQuery) return true;
    const lowerQ = searchQuery.toLowerCase();
    return (
      (t.text && t.text.toLowerCase().includes(lowerQ)) ||
      (t.subtitle && t.subtitle.toLowerCase().includes(lowerQ)) ||
      (t.tag && t.tag.toLowerCase().includes(lowerQ))
    );
  });

  return (
    <div className="space-y-10 animate-[fade-in_0.3s_ease]">
      {/* Focus Mode Card */}
      <FocusMode 
        activeTask={activeFocusTask} 
        onClearActiveTask={() => setActiveFocusTask(null)} 
      />

      {/* Grid: Tasks + Widgets */}
      <div className="grid grid-cols-12 gap-8">
        {/* Tasks (8 cols) */}
        <div className="col-span-8 space-y-6">
          <MyTasks 
            tasks={filteredTasks} 
            loading={loading} 
            onToggle={onToggle} 
            onDelete={onDelete} 
            onPromote={(task) => setActiveFocusTask(task)} 
          />
        </div>

        {/* Widgets (4 cols) */}
        <div className="col-span-4 space-y-6">
          <WeeklyProgress tasks={tasks} />

          {/* Zen Quote Card */}
          <div className="glass-card relative overflow-hidden h-56 group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80&auto=format&fit=crop"
              alt="Zen" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-[4s]" />
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
              <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[20px] italic text-[#e5e2e1] leading-relaxed">
                "Simplicity is the ultimate sophistication."
              </p>
            </div>
            <div className="absolute bottom-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Sparkles size={20} className="text-[#131313]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
