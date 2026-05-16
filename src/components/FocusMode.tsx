import React, { useEffect, useState } from 'react';
import { Sparkles, Timer, Play, AlertCircle } from 'lucide-react';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { useTimer } from '../hooks/useTimer';
import { Task } from '../types';

interface FocusModeProps {
  activeTask: Task | null;
  onClearActiveTask: () => void;
}

export const FocusMode: React.FC<FocusModeProps> = ({ activeTask, onClearActiveTask }) => {
  const SESSION_SECONDS = 45 * 60; // 45 minutes
  
  const handleComplete = async () => {
    if (activeTask) {
      try {
        await updateDoc(doc(db, 'tasks', activeTask.id), {
          status: 'Review Pending'
        });
        
        // Let's assume there's a weekly metrics document we update, or we just rely on task status query.
        // For now, we can update a global user stats doc if it existed, but we'll stick to updating the task
        // and letting WeeklyProgress calculate dynamically based on tasks array.
        onClearActiveTask();
      } catch (err) {
        console.error("Failed to update task status on completion", err);
      }
    }
  };

  const { secondsLeft, isActive, toggleTimer } = useTimer(SESSION_SECONDS, handleComplete);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const progress = ((SESSION_SECONDS - secondsLeft) / SESSION_SECONDS) * 100;

  return (
    <section className="glass-modal p-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-full bg-[rgba(230,230,250,0.03)] blur-[100px] pointer-events-none rounded-full translate-x-1/3" />
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles size={18} className="text-[#c5c5d8]" />
          <span className="text-[14px] tracking-wider text-[#c5c5d8] uppercase font-semibold">Focus Mode</span>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '56px', fontWeight: 600, lineHeight: 1.1 }}
          className="text-white max-w-2xl mb-10">
          {activeTask ? activeTask.text : 'No active focus task. Promote one!'}
        </h2>
        <div className="flex items-center gap-6 flex-wrap">
          {/* Timer Ring */}
          <div className="flex items-center gap-4 bg-[rgba(230,230,250,0.05)] rounded-full pl-3 pr-6 py-2.5 border border-[rgba(230,230,250,0.15)] shadow-[0_0_20px_rgba(230,230,250,0.05)]">
            <div className="relative w-10 h-10 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full -rotate-90 absolute inset-0" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#e6e6fa" strokeWidth="3" strokeDasharray="100" strokeDashoffset={100 - progress} className="drop-shadow-[0_0_6px_rgba(230,230,250,0.8)] transition-all duration-1000" />
              </svg>
              <Timer size={16} className="text-[#e6e6fa] relative z-10" />
            </div>
            <div className="flex flex-col">
               <span className="text-[18px] font-semibold text-white leading-tight">{formatTime(secondsLeft)}</span>
               <span className="text-[12px] text-[#919096] uppercase tracking-wider leading-tight">Remaining</span>
            </div>
          </div>
          {/* Priority chip */}
          {activeTask && (
            <div className={`chip flex items-center gap-2 py-3 px-5 ${activeTask.priority === 'High' ? 'chip-error' : 'bg-[rgba(255,255,255,0.05)] text-white'}`}>
              <AlertCircle size={18} />
              <span className="text-[15px] font-medium" style={{ letterSpacing: '0.02em' }}>{activeTask.priority || 'Normal'} Priority</span>
            </div>
          )}
          <button onClick={toggleTimer} disabled={!activeTask && !isActive} className="btn-primary ml-auto flex items-center gap-2 text-[16px] py-3.5 px-7 disabled:opacity-50 disabled:cursor-not-allowed">
            <Play size={20} fill="currentColor" />{isActive ? 'Pause Session' : 'Resume Session'}
          </button>
        </div>
      </div>
    </section>
  );
};
