import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Moon, Sun, Menu } from 'lucide-react';

interface NavbarProps {
  userPhotoURL: string | null;
  onLogout: () => void;
  onSearch: (query: string) => void;
  onSettingsClick: () => void;
  onMenuClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ userPhotoURL, onLogout, onSearch, onSettingsClick, onMenuClick }) => {
  const [inputValue, setInputValue] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLightMode, setIsLightMode] = useState(() => {
    return localStorage.getItem('theme') === 'light';
  });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light-mode-active');
    } else {
      document.documentElement.classList.remove('light-mode-active');
    }
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
  }, [isLightMode]);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      onSearch(inputValue);
    }, 300);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [inputValue, onSearch]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  return (
    <header className="h-[88px] border-b border-[rgba(255,255,255,0.07)] flex items-center gap-4 md:gap-8 px-6 md:px-12 shrink-0 bg-[rgba(19,19,19,0.85)] backdrop-blur-[20px] relative z-40">
      {/* Mobile Menu Icon */}
      <Menu size={26} onClick={onMenuClick} className="text-[#919096] cursor-pointer hover:text-[#e5e2e1] transition-colors md:hidden shrink-0" />

      {/* Search */}
      <div className="relative flex-1 max-w-[540px]">
        <Search size={22} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#46464c]" />
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search tasks…"
          className="w-full h-12 bg-[#1c1b1b] rounded-full pl-14 pr-6 text-[16px] text-[#e5e2e1] placeholder:text-[#46464c] border border-[rgba(255,255,255,0.06)] focus:border-[rgba(230,230,250,0.25)] focus:outline-none focus:shadow-[0_0_0_3px_rgba(230,230,250,0.08)] transition-all" 
        />
      </div>

      <div className="flex items-center gap-4 md:gap-6 ml-auto relative" ref={profileMenuRef}>
        <Bell size={24} className="text-[#919096] cursor-pointer hover:text-[#e5e2e1] transition-colors hidden md:block" />
        {isLightMode ? (
          <Sun size={24} onClick={toggleTheme} className="text-[#919096] cursor-pointer hover:text-[#e5e2e1] transition-colors hidden md:block" />
        ) : (
          <Moon size={24} onClick={toggleTheme} className="text-[#919096] cursor-pointer hover:text-[#e5e2e1] transition-colors hidden md:block" />
        )}

        {/* Glowing circular avatar */}
        <div 
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden cursor-pointer flex-shrink-0 transition-transform hover:scale-105"
          style={{ boxShadow: '0 0 0 2px #e6e6fa, 0 0 20px rgba(230,230,250,0.35)' }}
          title="Profile Options"
        >
          <img
            src={userPhotoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face"}
            alt="Profile" className="w-full h-full object-cover" />
        </div>

        {/* Profile Dropdown */}
        {showProfileMenu && (
          <div className="absolute right-0 top-16 w-56 bg-[rgba(30,30,30,0.95)] backdrop-blur-2xl border border-[rgba(255,255,255,0.1)] rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col p-2 animate-[fade-in_0.2s_ease]">
            <div className="px-4 py-3 border-b border-[rgba(255,255,255,0.05)] mb-2">
              <p className="text-sm font-medium text-white">My Account</p>
              <p className="text-xs text-[#919096]">Professional Plan</p>
            </div>
            
            <button onClick={() => { setShowProfileMenu(false); toggleTheme(); }} className="md:hidden flex items-center gap-3 px-4 py-2.5 text-[14px] text-white hover:bg-[rgba(255,255,255,0.05)] rounded-xl transition-colors text-left w-full">
              Toggle Theme
            </button>
            <button onClick={() => { setShowProfileMenu(false); onSettingsClick(); }} className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-white hover:bg-[rgba(255,255,255,0.05)] rounded-xl transition-colors text-left w-full">
              Settings
            </button>
            <button onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-white hover:bg-[rgba(255,255,255,0.05)] rounded-xl transition-colors text-left w-full">
              Add another account
            </button>
            <button onClick={() => { setShowProfileMenu(false); onLogout(); }} className="flex items-center gap-3 px-4 py-2.5 mt-1 text-[14px] text-[#ffb4ab] hover:bg-[rgba(255,180,171,0.1)] rounded-xl transition-colors text-left w-full">
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
