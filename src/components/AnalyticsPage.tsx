
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Timer, Trophy } from 'lucide-react';
import { Task } from '../types';

interface AnalyticsPageProps {
  tasks: Task[];
}

export const AnalyticsPage = ({ tasks }: AnalyticsPageProps) => {
  const completedTasks = tasks.filter(t => t.completed);
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;
  
  // Weekly Goal calculation (assuming goal is 20 tasks)
  const weeklyGoal = 20;
  const goalProgress = Math.min(Math.round((completedTasks.length / weeklyGoal) * 100), 100);
  const strokeDashoffset = 314 - (314 * goalProgress) / 100;

  // Mock data for Deep Work (could be derived from focus session logs in a real app)
  const deepWorkHours = (completedTasks.length * 1.5).toFixed(1); 
  
  // Tasks by day calculation
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const tasksByDay = [0, 0, 0, 0, 0, 0, 0];
  
  completedTasks.forEach(task => {
    if (task.createdAt) {
      const date = task.createdAt.toDate ? task.createdAt.toDate() : new Date(task.createdAt);
      tasksByDay[date.getDay()]++;
    }
  });

  const maxTasks = Math.max(...tasksByDay, 1);
  const chartData = [tasksByDay[1], tasksByDay[2], tasksByDay[3], tasksByDay[4], tasksByDay[5], tasksByDay[6], tasksByDay[0]]; // Mon-Sun order

  return (
    <div className="space-y-10 animate-[fade-in_0.3s_ease]">
      <div>
        <h2 style={{ fontSize: '56px', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1 }} className="text-white font-serif">
          Productivity Insights
        </h2>
        <p className="text-[#c7c5cc] text-[18px] mt-4 max-w-2xl">
          Reflect on your focus cycles and task flow. Your digital zen is measured by intentionality, not just output.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Score */}
        <div className="glass-card p-10 flex flex-col justify-between h-80">
          <div>
            <p className="text-[14px] tracking-wider text-[#919096] uppercase font-semibold">Productivity Score</p>
            <div className="flex items-baseline gap-3 mt-5">
              <span className="text-[88px] font-semibold leading-none text-white">{completionRate}</span>
              <span className="text-[#919096] text-[24px]">/100</span>
            </div>
          </div>
          <div>
            <p className="text-[15px] text-[#c7c5cc] mb-4">
              {completionRate > 50 ? "Your focus is exceptional this week." : "Focus on intentionality to improve your score."}
            </p>
            <div className="glow-line-track">
              <motion.div 
                className="glow-line-fill" 
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Weekly Goal Ring */}
        <div className="glass-card p-10 flex flex-col items-center justify-center h-80 gap-6">
          <div className="relative w-44 h-44">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
              <motion.circle 
                cx="60" cy="60" r="50" fill="none" stroke="#e6e6fa" strokeWidth="8"
                strokeDasharray="314"
                initial={{ strokeDashoffset: 314 }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ filter: 'drop-shadow(0 0 8px rgba(230,230,250,0.6))' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[36px] font-semibold text-white">{goalProgress}%</span>
              <span className="text-[13px] text-[#919096] uppercase tracking-wider font-semibold mt-1">Weekly Goal</span>
            </div>
          </div>
          <p className="text-[15px] text-[#919096]">{completedTasks.length} of {weeklyGoal} tasks finished</p>
        </div>

        {/* Deep Work + Flow Streak */}
        <div className="space-y-6 h-80 flex flex-col">
          <div className="glass-card p-8 flex items-center justify-between flex-1">
            <div>
              <p className="text-[14px] tracking-wider text-[#919096] uppercase font-semibold">Deep Work</p>
              <h4 className="text-[40px] font-semibold text-white mt-2 leading-none">{deepWorkHours}h</h4>
            </div>
            <Timer size={44} className="text-[#353535]" />
          </div>
          <div className="glass-card p-8 flex items-center justify-between flex-1">
            <div>
              <p className="text-[14px] tracking-wider text-[#919096] uppercase font-semibold">Flow Streak</p>
              <h4 className="text-[40px] font-semibold text-white mt-2 leading-none">
                {Math.min(completedTasks.length, 7)} Days
              </h4>
            </div>
            <Sparkles size={44} className="text-[#353535]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 glass-card p-10 space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-[14px] tracking-wider text-[#919096] uppercase font-semibold">Tasks Completed by Day</p>
          </div>
          <div className="flex items-end gap-3 h-40">
            {chartData.map((count, i) => (
              <div key={i} className="flex-1 bg-[rgba(255,255,255,0.03)] rounded-t-lg relative overflow-hidden h-full">
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: `${(count / maxTasks) * 100}%` }} 
                  transition={{ delay: i * 0.05, duration: 0.8, ease: "backOut" }}
                  className="absolute bottom-0 w-full bg-[#e6e6fa] opacity-80" 
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[13px] text-[#919096] font-medium px-1">
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}
          </div>
          <p className="text-[15px] text-[#919096]">
            {completedTasks.length > 0 ? "You are most productive on " + (['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][tasksByDay.indexOf(Math.max(...tasksByDay))]) + "s." : "Start completing tasks to see your peak productivity days."}
          </p>
        </div>

        <div className="glass-card p-10 flex flex-col justify-between">
          <div className="w-16 h-16 bg-[rgba(230,230,250,0.05)] rounded-2xl flex items-center justify-center border border-[rgba(230,230,250,0.1)]">
            <Trophy size={32} className="text-[#e6e6fa]" />
          </div>
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px', fontWeight: 600 }} className="text-white mb-4">Zen Master</h4>
            <p className="text-[16px] text-[#919096] leading-relaxed">
              {completedTasks.length >= 10 ? "You've reached the Zen Master status by completing over 10 tasks!" : "Complete 10 tasks to reach Zen Master status."}
            </p>
          </div>
          <button className="btn-secondary w-full justify-center text-[16px] py-4 mt-6">View Milestones</button>
        </div>
      </div>
    </div>
  );
};
