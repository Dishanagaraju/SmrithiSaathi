import React from 'react';
import { ArrowLeft, Clock, CheckCircle2, Pill, Droplets, Utensils, PhoneCall, Footprints, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SpeechButton } from '../components/SpeechButton';

export const RoutineView = ({ onBack }) => {
  const { reminders, toggleReminder } = useApp();
  const { lang, t } = useLanguage();

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'medication': return <Pill size={28} color="#E53935" />;
      case 'water': return <Droplets size={28} color="#1E88E5" />;
      case 'meal': return <Utensils size={28} color="#FB8C00" />;
      case 'social': return <PhoneCall size={28} color="#43A047" />;
      case 'activity': return <Footprints size={28} color="#8E24AA" />;
      default: return <Clock size={28} color="var(--accent-primary)" />;
    }
  };

  return (
    <div className="routine-view">
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button className="btn-large btn-secondary" onClick={onBack} style={{ width: 'auto', minHeight: '48px', padding: '10px 20px' }}>
          <ArrowLeft size={20} />
          <span>{t('backToHome')}</span>
        </button>
        <h2 className="section-title" style={{ margin: 0 }}>
          <Calendar size={28} color="var(--accent-primary)" />
          <span>{t('routine')}</span>
        </h2>
      </div>

      {/* Reminders List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {reminders.map(rem => {
          const title = lang === 'as' ? (rem.titleAs || rem.title) : lang === 'hi' ? (rem.titleHi || rem.title) : rem.title;
          const speechContent = `${t('nextReminder')}: ${title} scheduled for ${rem.time}. ${rem.notes}`;

          return (
            <div 
              key={rem.id} 
              className="card" 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '24px',
                backgroundColor: rem.completed ? 'var(--bg-secondary)' : 'var(--bg-card)',
                borderLeft: rem.completed ? '8px solid #4CAF50' : '8px solid var(--accent-warm)',
                opacity: rem.completed ? 0.85 : 1
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  backgroundColor: rem.completed ? '#E8F5E9' : 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {getCategoryIcon(rem.category)}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '15px', fontWeight: 600 }}>
                    <Clock size={16} />
                    <span>{rem.time}</span>
                    {rem.completed && <span className="badge badge-success">{t('completed')}</span>}
                  </div>
                  <h3 style={{
                    fontSize: '22px',
                    fontWeight: 800,
                    margin: '4px 0 6px 0',
                    textDecoration: rem.completed ? 'line-through' : 'none'
                  }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                    {rem.notes}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <SpeechButton text={speechContent} label="Listen to Reminder" />
                <button
                  onClick={() => toggleReminder(rem.id)}
                  className={`btn-large ${rem.completed ? 'btn-secondary' : 'btn-warm'}`}
                  style={{ width: 'auto', minHeight: '52px', padding: '12px 20px', fontSize: '16px' }}
                >
                  <CheckCircle2 size={24} />
                  <span>{rem.completed ? t('completed') : t('markDone')}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
