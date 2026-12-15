import React, { useState } from 'react';
import { ArrowLeft, Heart, MapPin, Utensils, Users, Sparkles, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SpeechButton } from '../components/SpeechButton';

export const MemoriesView = ({ onBack }) => {
  const { family, memories } = useApp();
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'family', 'places', 'food'
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredMemories = memories.filter(m => {
    if (activeTab === 'all') return true;
    return m.category.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <div className="memories-view">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button className="btn-large btn-secondary" onClick={onBack} style={{ width: 'auto', minHeight: '48px', padding: '10px 20px' }}>
          <ArrowLeft size={20} />
          <span>{t('backToHome')}</span>
        </button>
        <h2 className="section-title" style={{ margin: 0 }}>
          <Heart size={28} color="var(--accent-warm)" />
          <span>{t('quickMemories')}</span>
        </h2>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px' }}>
        <button
          onClick={() => setActiveTab('all')}
          style={{
            padding: '12px 20px',
            borderRadius: '20px',
            border: '2px solid var(--border-color)',
            backgroundColor: activeTab === 'all' ? 'var(--accent-primary)' : 'var(--bg-card)',
            color: activeTab === 'all' ? '#FFF' : 'var(--text-main)',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          🌟 All Memories
        </button>
        <button
          onClick={() => setActiveTab('family')}
          style={{
            padding: '12px 20px',
            borderRadius: '20px',
            border: '2px solid var(--border-color)',
            backgroundColor: activeTab === 'family' ? 'var(--accent-primary)' : 'var(--bg-card)',
            color: activeTab === 'family' ? '#FFF' : 'var(--text-main)',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          👨‍👩‍👧‍👦 {t('familyMembers')}
        </button>
        <button
          onClick={() => setActiveTab('places')}
          style={{
            padding: '12px 20px',
            borderRadius: '20px',
            border: '2px solid var(--border-color)',
            backgroundColor: activeTab === 'places' ? 'var(--accent-primary)' : 'var(--bg-card)',
            color: activeTab === 'places' ? '#FFF' : 'var(--text-main)',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          ⛰️ {t('familiarPlaces')}
        </button>
        <button
          onClick={() => setActiveTab('food')}
          style={{
            padding: '12px 20px',
            borderRadius: '20px',
            border: '2px solid var(--border-color)',
            backgroundColor: activeTab === 'food' ? 'var(--accent-primary)' : 'var(--bg-card)',
            color: activeTab === 'food' ? '#FFF' : 'var(--text-main)',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          🍲 {t('favoriteFoods')}
        </button>
      </div>

      {/* Family Roster Section if on Family Tab or All */}
      {(activeTab === 'all' || activeTab === 'family') && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: 'var(--heading-font-size)', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={24} color="var(--accent-primary)" />
            <span>{t('familyMembers')}</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {family.map(mem => (
              <div key={mem.id} className="card" style={{ padding: 0, overflow: 'hidden', border: '3px solid var(--border-color)' }}>
                <img 
                  src={mem.photoUrl} 
                  alt={mem.name} 
                  style={{ width: '100%', height: '220px', objectFit: 'cover' }} 
                />
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                    <div>
                      <h4 style={{ fontSize: '22px', fontWeight: 800, margin: 0 }}>
                        {mem.name}
                      </h4>
                      <div style={{ color: 'var(--accent-warm)', fontWeight: 700, fontSize: '16px', marginTop: '4px' }}>
                        {lang === 'as' ? mem.relationshipAs : lang === 'hi' ? mem.relationshipHi : mem.relationship}
                      </div>
                    </div>
                    <SpeechButton text={mem.audioText} label="Listen about family member" />
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginTop: '12px' }}>
                    {mem.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* General Memories Gallery */}
      <h3 style={{ fontSize: 'var(--heading-font-size)', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Sparkles size={24} color="var(--accent-warm)" />
        <span>{t('lifeMilestones')} & Moments</span>
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {filteredMemories.map(mem => (
          <div key={mem.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={mem.imageUrl} 
                alt={mem.title} 
                style={{ width: '100%', height: '220px', objectFit: 'cover' }} 
              />
              <span className="badge badge-success" style={{ position: 'absolute', top: '12px', right: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                {mem.date}
              </span>
            </div>
            
            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 8px 0' }}>
                  {lang === 'as' ? (mem.titleAs || mem.title) : mem.title}
                </h4>
                <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                  {mem.description}
                </p>
              </div>

              <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <SpeechButton text={mem.audioNarrative} label="Listen to Narrative" />
                <button
                  onClick={() => setSelectedItem(mem)}
                  className="btn-large btn-secondary"
                  style={{ minHeight: '44px', padding: '8px 16px', fontSize: '15px', width: 'auto' }}
                >
                  <MessageCircle size={18} />
                  <span>{t('tellMeMore')}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for "Tell Me More" Details */}
      {selectedItem && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="card" style={{ maxWidth: '540px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 16px 0' }}>
              {selectedItem.title}
            </h3>
            <img 
              src={selectedItem.imageUrl} 
              alt={selectedItem.title} 
              style={{ width: '100%', borderRadius: '12px', marginBottom: '16px', maxHeight: '250px', objectFit: 'cover' }} 
            />
            <p style={{ fontSize: '18px', lineHeight: 1.6, marginBottom: '20px' }}>
              {selectedItem.audioNarrative}
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <SpeechButton text={selectedItem.audioNarrative} label="Read Story" />
              <button 
                onClick={() => setSelectedItem(null)} 
                className="btn-large" 
                style={{ width: '100%', minHeight: '48px' }}
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
