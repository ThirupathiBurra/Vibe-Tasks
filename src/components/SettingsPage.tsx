import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { db } from '../firebase';

interface SettingsPageProps {
  user: User | null;
}

export const SettingsPage = ({ user }: SettingsPageProps) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.displayName) {
      const parts = user.displayName.split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const displayName = `${firstName} ${lastName}`.trim();
      await updateProfile(user, { displayName });
      // Update or create user document in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        firstName,
        lastName,
        displayName,
        email: user.email,
        updatedAt: new Date()
      }, { merge: true });
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <div className="space-y-10 animate-[fade-in_0.3s_ease]">
      <div>
        <h2 style={{ fontSize: '56px', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1 }} className="text-white font-serif">
          Settings
        </h2>
        <p className="text-[#c7c5cc] text-[18px] mt-4 max-w-2xl">
          Manage your digital zen workspace preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 space-y-2">
          {['Profile', 'Notifications', 'Privacy & Security', 'Appearance'].map((tab, idx) => (
            <button key={tab} className={`w-full text-left px-6 py-3 rounded-xl transition-all ${idx === 0 ? 'bg-[rgba(255,255,255,0.08)] text-white' : 'text-[#919096] hover:bg-[rgba(255,255,255,0.04)] hover:text-[#e5e2e1]'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="col-span-1 md:col-span-3 space-y-8">
          <div className="glass-card p-10 space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden" style={{ boxShadow: '0 0 0 4px #e6e6fa, 0 0 30px rgba(230,230,250,0.3)' }}>
                <img src={user?.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop&crop=face"} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-2xl font-medium text-white">Your Profile</h3>
                <p className="text-[#919096]">Update your photo and personal details.</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-[#919096] mb-2">First Name</label>
                  <input type="text" className="input-zen" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" />
                </div>
                <div>
                  <label className="block text-sm text-[#919096] mb-2">Last Name</label>
                  <input type="text" className="input-zen" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-[#919096] mb-2">Email Address</label>
                <input type="email" className="input-zen" value={user?.email || ''} readOnly />
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <button className="btn-primary" onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
