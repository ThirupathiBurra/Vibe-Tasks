import React from 'react';
import { motion } from 'framer-motion';
import { Task } from '../types';

export const WeeklyProgress: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
  // 1. Calculate Live Aggregation
  // Assuming "week" refers to the last 7 days including today.
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const sevenDaysAgo = startOfToday - 6 * 24 * 60 * 60 * 1000;

  // Filter tasks that are relevant to the last 7 days
  const weeklyTasks = tasks.filter(t => {
    // If createdAt is missing, include it just in case, but prefer strict filtering
    if (!t.createdAt) return true;
    const time = t.createdAt.toMillis ? t.createdAt.toMillis() : t.createdAt;
    return time >= sevenDaysAgo;
  });

  const totalTasks = weeklyTasks.length;
  const completedTasks = weeklyTasks.filter(t => t.completed).length;
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // 2. Map progress metrics over the last 7 days
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']; // simplified representation
  // We'll calculate actual completed tasks per day for the last 7 days
  const dailyData = Array(7).fill(0).map((_, i) => {
    const dayStart = sevenDaysAgo + i * 24 * 60 * 60 * 1000;
    const dayEnd = dayStart + 24 * 60 * 60 * 1000;
    
    const completedThatDay = weeklyTasks.filter(t => {
      if (!t.completed) return false;
      const time = t.createdAt?.toMillis ? t.createdAt.toMillis() : (t.createdAt || 0);
      return time >= dayStart && time < dayEnd;
    }).length;

    const totalThatDay = weeklyTasks.filter(t => {
      const time = t.createdAt?.toMillis ? t.createdAt.toMillis() : (t.createdAt || 0);
      return time >= dayStart && time < dayEnd;
    }).length;

    return { 
      completed: completedThatDay, 
      total: totalThatDay,
      pct: totalThatDay > 0 ? Math.round((completedThatDay / totalThatDay) * 100) : 0
    };
  });

  return (
    <div className="glass-card p-8 space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-[14px] tracking-wider text-[#919096] uppercase font-semibold">Weekly Progress</span>
        <span className="text-[28px] font-semibold text-white">{completedTasks}</span>
      </div>
      
      {/* Bar Chart Visualization */}
      <div className="flex items-end gap-2 h-32">
        {dailyData.map((data, i) => {
          // If there are no tasks for a day, give it a tiny height so it's visible or 0.
          const heightPct = data.total > 0 ? data.pct : 5; // 5% minimum just to show a dot

          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-t-sm overflow-hidden bg-[#2a2a2a] relative" style={{ height: '100px', display: 'flex', alignItems: 'flex-end' }}>
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: `${heightPct}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  style={{ width: '100%', borderRadius: '4px 4px 0 0' }}
                  className={data.pct === 100 && data.total > 0 ? 'bg-[#e6e6fa] shadow-[0_0_16px_rgba(230,230,250,0.5)]' : 'bg-[#46464c]'} 
                />
              </div>
              <span className="text-[12px] text-[#46464c]">{days[i]}</span>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
        <span className="text-[15px] text-[#919096]">{completionRate}% of weekly tasks completed</span>
      </div>
    </div>
  );
};
