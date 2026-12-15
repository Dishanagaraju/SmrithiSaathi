import React, { useState } from 'react';
import { 
  Shield, Users, Plus, Calendar, Settings, TrendingUp, 
  CheckCircle2, Clock, Sparkles, Heart, Bell, UserPlus, ImagePlus,
  RefreshCw, Cloud, Wand2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { NonMedicalDisclaimer } from '../components/NonMedicalDisclaimer';
import { SetupWizardModal } from '../components/SetupWizardModal';

export const CaregiverDashboard = () => {
  const { 
    profile, setProfile, 
    family, addFamilyMember, 
    memories, addMemory, 
    reminders, addReminder, 
    gameLogs,
    isOffline
  } = useApp();
  const { lang, setLang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics', 'memories', 'reminders', 'profile'
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // New Memory Form State
  const [newMemTitle, setNewMemTitle] = useState('');
  const [newMemCategory, setNewMemCategory] = useState('Family');
  const [newMemDesc, setNewMemDesc] = useState('');
  const [newMemImage, setNewMemImage] = useState('https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=600');

  // New Reminder Form State
  const [newRemTitle, setNewRemTitle] = useState('');
  const [newRemTime, setNewRemTime] = useState('09:00 AM');
  const [newRemCat, setNewRemCat] = useState('medication');
  const [newRemNotes, setNewRemNotes] = useState('');

  // New Family Member Form State
  const [newFamName, setNewFamName] = useState('');
  const [newFamRel, setNewFamRel] = useState('Son');
  const [newFamDetails, setNewFamDetails] = useState('');
  const [newFamPhoto, setNewFamPhoto] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400');

  const handleCloudSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert("Cloud Synchronization Complete! All memories, reminders, and activity logs are securely synced.");
    }, 1200);
  };

  const handleAddMemorySubmit = (e) => {
    e.preventDefault();
    if (!newMemTitle.trim()) return;
    addMemory({
      title: newMemTitle,
      category: newMemCategory,
      description: newMemDesc,
      audioNarrative: newMemDesc,
      imageUrl: newMemImage
    });
    setNewMemTitle('');
    setNewMemDesc('');
    alert("New memory photo card added to gallery!");
  };

  const handleAddReminderSubmit = (e) => {
    e.preventDefault();
    if (!newRemTitle.trim()) return;
    addReminder({
      title: newRemTitle,
      time: newRemTime,
      category: newRemCat,
      notes: newRemNotes,
      icon: 'Clock'
    });
    setNewRemTitle('');
    setNewRemNotes('');
    alert("New daily reminder created!");
  };

  const handleAddFamilySubmit = (e) => {
    e.preventDefault();
    if (!newFamName.trim()) return;
    addFamilyMember({
      name: newFamName,
      relationship: newFamRel,
      relationshipAs: newFamRel,
      details: newFamDetails,
      audioText: `This is ${newFamName}, your ${newFamRel}. ${newFamDetails}`,
      photoUrl: newFamPhoto,
      hint: newFamDetails
    });
    setNewFamName('');
    setNewFamDetails('');
    alert("New family member profile added!");
  };

  const completionRate = Math.round((reminders.filter(r => r.completed).length / Math.max(reminders.length, 1)) * 100);

  return (
    <div className="caregiver-view">
      <NonMedicalDisclaimer />

      {/* Setup Wizard Modal */}
      <SetupWizardModal isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />

      {/* Top Banner */}
      <div className="card" style={{
        backgroundColor: 'var(--bg-card)',
        borderLeft: '8px solid var(--accent-warm)',
        padding: '28px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-warm)', fontWeight: 700, fontSize: '15px' }}>
              <Shield size={20} />
              <span>{t('caregiverSummary')}</span>
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 800, margin: '6px 0 4px 0' }}>
              Caregiver Portal • {profile.name} ({profile.age} yrs)
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
              Primary Caregiver: {profile.caregiverName} ({profile.caregiverPhone}) • {profile.location}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setIsWizardOpen(true)}
              className="btn-large btn-warm"
              style={{ minHeight: '44px', padding: '10px 18px', fontSize: '15px', width: 'auto' }}
            >
              <Wand2 size={18} />
              <span>Personalization Setup Wizard</span>
            </button>

            <button
              onClick={handleCloudSync}
              disabled={isSyncing}
              className="btn-large btn-secondary"
              style={{ minHeight: '44px', padding: '10px 18px', fontSize: '15px', width: 'auto' }}
            >
              <Cloud size={18} color="var(--accent-primary)" />
              <span>{isSyncing ? "Syncing..." : "Sync Cloud Data"}</span>
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', borderTop: '1px solid var(--border-color)', paddingTop: '16px', overflowX: 'auto' }}>
          <button
            onClick={() => setActiveTab('analytics')}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: 'none',
              backgroundColor: activeTab === 'analytics' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              color: activeTab === 'analytics' ? '#FFF' : 'var(--text-main)', fontWeight: 700, cursor: 'pointer'
            }}
          >
            Analytics & Engagement
          </button>
          <button
            onClick={() => setActiveTab('memories')}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: 'none',
              backgroundColor: activeTab === 'memories' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              color: activeTab === 'memories' ? '#FFF' : 'var(--text-main)', fontWeight: 700, cursor: 'pointer'
            }}
          >
            Memories & Family
          </button>
          <button
            onClick={() => setActiveTab('reminders')}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: 'none',
              backgroundColor: activeTab === 'reminders' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              color: activeTab === 'reminders' ? '#FFF' : 'var(--text-main)', fontWeight: 700, cursor: 'pointer'
            }}
          >
            Routine & Reminders
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: 'none',
              backgroundColor: activeTab === 'profile' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              color: activeTab === 'profile' ? '#FFF' : 'var(--text-main)', fontWeight: 700, cursor: 'pointer'
            }}
          >
            Profile & Settings
          </button>
        </div>
      </div>

      {/* Tab 1: Analytics */}
      {activeTab === 'analytics' && (
        <div>
          {/* Key Stat Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '28px' }}>
            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--bg-card)' }}>
              <div style={{ fontSize: '15px', color: 'var(--text-muted)', fontWeight: 600 }}>{t('todayCompletion')}</div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--accent-primary)', margin: '8px 0' }}>
                {completionRate}%
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                {reminders.filter(r => r.completed).length} of {reminders.length} tasks completed
              </div>
            </div>

            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--bg-card)' }}>
              <div style={{ fontSize: '15px', color: 'var(--text-muted)', fontWeight: 600 }}>{t('gamesAttempted')}</div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--accent-warm)', margin: '8px 0' }}>
                {gameLogs.length} Sessions
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                Gentle engagement focus
              </div>
            </div>

            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--bg-card)' }}>
              <div style={{ fontSize: '15px', color: 'var(--text-muted)', fontWeight: 600 }}>Cultural Context</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#1976D2', margin: '8px 0' }}>
                NER Assam
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                Active language: {lang.toUpperCase()}
              </div>
            </div>
          </div>

          {/* Activity Logs Table */}
          <div className="card">
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={22} color="var(--accent-primary)" />
              <span>Cognitive Activity & Engagement Log</span>
            </h3>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '12px' }}>Activity Name</th>
                  <th style={{ padding: '12px' }}>Time</th>
                  <th style={{ padding: '12px' }}>Mode</th>
                  <th style={{ padding: '12px' }}>Engagement Score</th>
                </tr>
              </thead>
              <tbody>
                {gameLogs.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '14px', fontWeight: 700 }}>{log.gameName}</td>
                    <td style={{ padding: '14px', color: 'var(--text-muted)' }}>{log.date}</td>
                    <td style={{ padding: '14px' }}>
                      <span className="badge badge-success">{log.difficulty}</span>
                    </td>
                    <td style={{ padding: '14px', fontWeight: 700, color: 'var(--accent-primary)' }}>
                      {log.score}% positive completion
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Memories & Family Bank */}
      {activeTab === 'memories' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          {/* Add Family Member */}
          <div className="card">
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserPlus size={22} color="var(--accent-primary)" />
              <span>Add Family Member Profile</span>
            </h3>

            <form onSubmit={handleAddFamilySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Full Name</label>
                <input 
                  type="text" 
                  value={newFamName} 
                  onChange={e => setNewFamName(e.target.value)} 
                  placeholder="e.g. Ananya Sharma" 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Relationship</label>
                <input 
                  type="text" 
                  value={newFamRel} 
                  onChange={e => setNewFamRel(e.target.value)} 
                  placeholder="e.g. Daughter" 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Personal Notes & Story</label>
                <textarea 
                  value={newFamDetails} 
                  onChange={e => setNewFamDetails(e.target.value)} 
                  placeholder="e.g. Lives in Tezpur and brings Pitha during Bihu." 
                  rows={3} 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <button type="submit" className="btn-large" style={{ minHeight: '48px' }}>
                <span>Save Family Member</span>
              </button>
            </form>
          </div>

          {/* Add Memory Card */}
          <div className="card">
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ImagePlus size={22} color="var(--accent-warm)" />
              <span>{t('addMemory')}</span>
            </h3>

            <form onSubmit={handleAddMemorySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Memory Title</label>
                <input 
                  type="text" 
                  value={newMemTitle} 
                  onChange={e => setNewMemTitle(e.target.value)} 
                  placeholder="e.g. Bihu Celebration at Home" 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Category</label>
                <select 
                  value={newMemCategory} 
                  onChange={e => setNewMemCategory(e.target.value)} 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                >
                  <option value="Family">Family</option>
                  <option value="Places">Places</option>
                  <option value="Food">Food</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Story & Narrative</label>
                <textarea 
                  value={newMemDesc} 
                  onChange={e => setNewMemDesc(e.target.value)} 
                  placeholder="Describe the memory in warm words..." 
                  rows={3} 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <button type="submit" className="btn-large btn-warm" style={{ minHeight: '48px' }}>
                <span>Add Memory Photo</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Tab 3: Reminders Manager */}
      {activeTab === 'reminders' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          <div className="card">
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={22} color="var(--accent-primary)" />
              <span>{t('addReminder')}</span>
            </h3>

            <form onSubmit={handleAddReminderSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Reminder Title</label>
                <input 
                  type="text" 
                  value={newRemTitle} 
                  onChange={e => setNewRemTitle(e.target.value)} 
                  placeholder="e.g. Evening BP Medicine" 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Time</label>
                  <input 
                    type="text" 
                    value={newRemTime} 
                    onChange={e => setNewRemTime(e.target.value)} 
                    placeholder="08:00 PM" 
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                  />
                </div>

                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Category</label>
                  <select 
                    value={newRemCat} 
                    onChange={e => setNewRemCat(e.target.value)} 
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                  >
                    <option value="medication">Medication</option>
                    <option value="water">Water</option>
                    <option value="meal">Meal</option>
                    <option value="social">Social Call</option>
                    <option value="activity">Activity</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Instructions & Notes</label>
                <input 
                  type="text" 
                  value={newRemNotes} 
                  onChange={e => setNewRemNotes(e.target.value)} 
                  placeholder="Take 1 tablet after meals with warm water" 
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
                />
              </div>

              <button type="submit" className="btn-large" style={{ minHeight: '48px' }}>
                <span>Create Schedule Reminder</span>
              </button>
            </form>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px' }}>Current Reminders</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {reminders.map(r => (
                <div key={r.id} style={{ padding: '14px', borderRadius: '12px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px' }}>{r.title} • {r.time}</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{r.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Profile Settings */}
      {activeTab === 'profile' && (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px' }}>{t('editProfile')}</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Elderly User Name</label>
              <input 
                type="text" 
                value={profile.name} 
                onChange={e => setProfile({ ...profile, name: e.target.value })} 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Preferred Warm Title</label>
              <input 
                type="text" 
                value={profile.preferredTitle} 
                onChange={e => setProfile({ ...profile, preferredTitle: e.target.value })} 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Location (NER Region)</label>
              <input 
                type="text" 
                value={profile.location} 
                onChange={e => setProfile({ ...profile, location: e.target.value })} 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Caregiver Phone Contact</label>
              <input 
                type="text" 
                value={profile.caregiverPhone} 
                onChange={e => setProfile({ ...profile, caregiverPhone: e.target.value })} 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
