import React from 'react';
import { 
  Gamepad2, Image as ImageIcon, CalendarCheck, Mic, 
  Sparkles, CheckCircle2, Clock, Volume2, ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SpeechButton } from '../components/SpeechButton';
import { NonMedicalDisclaimer } from '../components/NonMedicalDisclaimer';

export const HomeDashboard = ({ onNavigate }) => {
  const { profile, reminders, toggleReminder, gameLogs } = useApp();
  const { lang, t } = useLanguage();

  // Find next pending reminder
  const pendingReminders = reminders.filter(r => !r.completed);
  const nextReminder = pendingReminders.length > 0 ? pendingReminders[0] : null;

  // Calculate completed count
  const completedRemindersCount = reminders.filter(r => r.completed).length;

  // Formatted date string
  const todayDate = new Date().toLocaleDateString(
    lang === 'hi' ? 'hi-IN' : lang === 'as' ? 'bn-IN' : 'en-IN',
    { weekday: 'long', month: 'long', day: 'numeric' }
  );

  const greetingText = `${t('goodMorning')}, ${profile.preferredTitle || profile.name}!`;
  const speechSummaryText = `${greetingText}. Today is ${todayDate}. ${nextReminder ? `Your next reminder is ${nextReminder.title} at ${nextReminder.time}.` : 'All your reminders are completed for today!'}`;

  return (
    <div className="home-view">
      {/* Disclaimer */}
      <NonMedicalDisclaimer />

      {/* Greeting Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--accent-soft) 100%)',
        borderLeft: '8px solid var(--accent-primary)',
        padding: '28px'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', fontWeight: 700, fontSize: '15px', marginBottom: '8px' }}>
              <Sparkles size={20} />
              <span>{todayDate}</span>
            </div>
            <h2 style={{ fontSize: 'calc(var(--title-font-size) * 1.1)', fontWeight: '800', margin: '4px 0 12px 0' }}>
              {greetingText} 🌸
            </h2>
            <p style={{ fontSize: 'var(--base-font-size)', color: 'var(--text-muted)' }}>
              {lang === 'as' ? 'আজি আপোনাৰ দিনটো আনন্দদায়ক হওক।' : lang === 'hi' ? 'आज का दिन आपके लिए सुखद हो।' : 'Wishing you a peaceful and cheerful day ahead.'}
            </p>
          </div>
          <SpeechButton text={speechSummaryText} label="Listen to Daily Briefing" />
        </div>
      </div>

      {/* Next Reminder Card */}
      {nextReminder ? (
        <div className="card" style={{ borderLeft: '6px solid var(--accent-warm)', backgroundColor: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-warm)', fontWeight: 700, fontSize: '15px', marginBottom: '6px' }}>
                <Clock size={18} />
                <span>{t('nextReminder')} • {nextReminder.time}</span>
              </div>
              <h3 style={{ fontSize: 'var(--heading-font-size)', fontWeight: 700, margin: '0 0 6px 0' }}>
                {lang === 'as' ? (nextReminder.titleAs || nextReminder.title) : lang === 'hi' ? (nextReminder.titleHi || nextReminder.title) : nextReminder.title}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                {nextReminder.notes}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <SpeechButton 
                text={`${t('nextReminder')}: ${nextReminder.title} at ${nextReminder.time}. ${nextReminder.notes}`} 
              />
              <button
                onClick={() => toggleReminder(nextReminder.id)}
                className="btn-large btn-warm"
                style={{ minHeight: '52px', padding: '12px 24px', width: 'auto' }}
              >
                <CheckCircle2 size={24} />
                <span>{t('markDone')}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="card" style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-primary)', textAlign: 'center' }}>
          <CheckCircle2 size={40} color="var(--accent-primary)" style={{ margin: '0 auto 8px auto' }} />
          <h3 style={{ fontSize: 'var(--heading-font-size)', fontWeight: 700, margin: 0 }}>
            {t('completed')}! 🎉
          </h3>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
            All scheduled reminders are completed for now. Great job!
          </p>
        </div>
      )}

      {/* Main Feature Cards Grid */}
      <h3 className="section-title" style={{ marginTop: '32px' }}>
        {lang === 'as' ? 'মুখ্য ভাগসমূহ' : lang === 'hi' ? 'मुख्य अनुभाग' : 'Main Sections'}
      </h3>

      <div className="nav-grid">
        {/* Games Tile */}
        <button className="nav-card-btn" onClick={() => onNavigate('games')}>
          <div className="icon-box">
            <Gamepad2 size={36} />
          </div>
          <div>
            <div>{t('games')}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 400, marginTop: '4px' }}>
              {t('game1Title')} & More
            </div>
          </div>
        </button>

        {/* Memories Tile */}
        <button className="nav-card-btn" onClick={() => onNavigate('memories')}>
          <div className="icon-box" style={{ backgroundColor: '#FFE8E0', color: 'var(--accent-warm)' }}>
            <ImageIcon size={36} />
          </div>
          <div>
            <div>{t('quickMemories')}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 400, marginTop: '4px' }}>
              {t('familyMembers')} & Photos
            </div>
          </div>
        </button>

        {/* Routine Tile */}
        <button className="nav-card-btn" onClick={() => onNavigate('routine')}>
          <div className="icon-box" style={{ backgroundColor: '#E3F2FD', color: '#1976D2' }}>
            <CalendarCheck size={36} />
          </div>
          <div>
            <div>{t('routine')}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 400, marginTop: '4px' }}>
              {completedRemindersCount} / {reminders.length} {t('completed')}
            </div>
          </div>
        </button>

        {/* Voice Assistant Tile */}
        <button className="nav-card-btn" onClick={() => onNavigate('voice')}>
          <div className="icon-box" style={{ backgroundColor: '#F3E5F5', color: '#7B1FA2' }}>
            <Mic size={36} />
          </div>
          <div>
            <div>{t('voiceAssistant')}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 400, marginTop: '4px' }}>
              Talk with Sathi
            </div>
          </div>
        </button>
      </div>

      {/* Progress Footer Bar */}
      <div className="card" style={{ marginTop: '28px', backgroundColor: 'var(--bg-secondary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>
              {t('progressToday')}
            </h4>
            <p style={{ margin: '4px 0 0 0', fontSize: '15px', color: 'var(--text-muted)' }}>
              🌟 {completedRemindersCount + gameLogs.length} positive activities completed
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {Array.from({ length: Math.min(completedRemindersCount + gameLogs.length + 1, 5) }).map((_, i) => (
              <div 
                key={i} 
                style={{ 
                  width: '16px', 
                  height: '16px', 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--accent-primary)' 
                }} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
