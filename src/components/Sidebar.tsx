import React from 'react';
import { LayoutDashboard, ListTodo, BarChart3, Settings, Plus, X } from 'lucide-react';
import { motion } from 'framer-motion';

const NavItem = ({ icon: Icon, label, active, onClick }) => (
  <button onClick={onClick}
    className={`w-full flex items-center gap-4 px-8 py-4 text-left relative transition-all duration-200 group
      ${active ? 'text-white' : 'text-[#919096] hover:text-[#e5e2e1]'}`}>
    {active && (
      <motion.div layoutId="nav-indicator"
        className="absolute inset-0 bg-[#20201f] border-r-2 border-[#e6e6fa]" />
    )}
    <Icon size={24} className="relative z-10 flex-shrink-0" />
    <span className="relative z-10 text-[18px] font-medium">{label}</span>
  </button>
);

export const Sidebar = ({ activeTab, setActiveTab, onOpenAdd, isOpen, onClose }) => {
  const nav = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: ListTodo,        label: 'Tasks' },
    { icon: BarChart3,       label: 'Analytics' },
    { icon: Settings,        label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      
      <aside className={`glass-sidebar w-[280px] flex flex-col py-10 shrink-0 fixed inset-y-0 left-0 z-50 md:relative transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        {/* Mobile close button */}
        <button 
          onClick={onClose}
          className="md:hidden absolute top-4 right-4 text-[#919096] hover:text-white"
        >
          <X size={24} />
        </button>

        {/* Brand */}
        <div className="px-8 mb-10">
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '36px', fontWeight: 600, lineHeight: 1.1 }} className="text-white">
            Vibe Tasks
          </h1>
          <p className="text-[14px] text-[#919096] uppercase tracking-wider mt-1">Digital Zen</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 mt-4">
          {nav.map(({ icon, label }) => (
            <NavItem key={label} icon={icon} label={label} active={activeTab === label} onClick={() => setActiveTab(label)} />
          ))}
        </nav>

        {/* New Task CTA (Floating Circular style) */}
        <div className="mt-auto px-6 mb-4 flex justify-center">
          <button onClick={onOpenAdd} className="w-16 h-16 bg-[#e6e6fa] text-[#131313] rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(230,230,250,0.3)] hover:scale-105 hover:shadow-[0_8px_40px_rgba(230,230,250,0.4)] transition-all duration-300 relative group z-50">
            <Plus size={28} className="stroke-[2.5px] relative z-10" />
            <div className="absolute inset-0 rounded-full border border-white opacity-0 group-hover:animate-ping" />
          </button>
        </div>
      </aside>
    </>
  );
};
