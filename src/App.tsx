import React, { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { AnimatePresence } from 'framer-motion';

import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AnalyticsPage } from './components/AnalyticsPage';
import { NewTaskModal } from './components/NewTaskModal';
import { Navbar } from './components/Navbar';
import { MyTasks } from './components/MyTasks';
import { SettingsPage } from './components/SettingsPage';
import { Task } from './types';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }
    const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, snap => {
      const fetchedTasks = snap.docs.map(d => ({ id: d.id, ...d.data() } as Task));
      setTasks(fetchedTasks.filter(t => t.uid === user.uid));
      setLoading(false);
    });
  }, [user]);

  const handleLogin = async () => {
    if (isLoggingIn) return;
    setIsLoggingIn(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error(error);
    }
  };

  const addTask = async (taskData: Partial<Task>) => {
    if (!user) return;
    await addDoc(collection(db, 'tasks'), { 
      ...taskData,
      completed: false, 
      createdAt: serverTimestamp(),
      uid: user.uid
    });
  };

  const toggleComplete = async (task: Task) => {
    await updateDoc(doc(db, 'tasks', task.id), { completed: !task.completed });
  };

  const deleteTask = async (id: string) => {
    await deleteDoc(doc(db, 'tasks', id));
  };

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
    <div className="flex h-screen bg-[#131313] text-[#e5e2e1] font-sans overflow-hidden">
      {!user ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 animate-[fade-in_0.5s_ease]">
          <div className="glass-modal p-12 max-w-md w-full text-center space-y-8">
            <div className="w-20 h-20 bg-[rgba(230,230,250,0.05)] rounded-2xl border border-[rgba(230,230,250,0.15)] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(230,230,250,0.1)]">
              <span className="text-4xl">✨</span>
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-serif font-semibold text-white">Vibe Tasks</h1>
              <p className="text-[#919096] text-lg">Your digital zen workspace.</p>
            </div>
            <button onClick={handleLogin} disabled={isLoggingIn} className="btn-primary w-full py-4 text-lg justify-center disabled:opacity-50 disabled:cursor-not-allowed">
              {isLoggingIn ? 'Opening popup...' : 'Sign in with Google'}
            </button>
          </div>
        </div>
      ) : (
        <>
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} 
            onOpenAdd={() => setShowAdd(true)} 
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <main className="flex-1 flex flex-col overflow-hidden w-full relative">
            <Navbar 
              userPhotoURL={user.photoURL} 
              onLogout={handleLogout} 
              onSearch={setSearchQuery} 
              onSettingsClick={() => setActiveTab('Settings')}
              onMenuClick={() => setIsSidebarOpen(true)}
            />

            {/* Page Content */}
            <div className="flex-1 scroll-zen p-6 md:p-12">
              {activeTab === 'Analytics' && <AnalyticsPage tasks={tasks} />}
              {activeTab === 'Dashboard' && (
                <Dashboard 
                  tasks={tasks} 
                  loading={loading} 
                  searchQuery={searchQuery}
                  onToggle={toggleComplete} 
                  onDelete={deleteTask} 
                />
              )}
              {activeTab === 'Tasks' && (
                <div className="max-w-4xl mx-auto space-y-8 animate-[fade-in_0.3s_ease]">
                  <h2 style={{ fontSize: '40px', fontWeight: 600, letterSpacing: '-0.04em' }} className="text-white font-serif mb-8">
                    My Tasks
                  </h2>
                  <MyTasks 
                    tasks={filteredTasks} 
                    loading={loading} 
                    onToggle={toggleComplete} 
                    onDelete={deleteTask} 
                    onPromote={() => setActiveTab('Dashboard')} 
                  />
                </div>
              )}
              {activeTab === 'Settings' && <SettingsPage user={user} />}
            </div>
          </main>

          <AnimatePresence>
            {showAdd && <NewTaskModal onAdd={addTask} onClose={() => setShowAdd(false)} />}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

