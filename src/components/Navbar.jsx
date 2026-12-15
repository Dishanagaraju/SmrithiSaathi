import React from 'react';
import { Heart, UserCheck, Shield, Sun, Moon, Type, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { OfflineBadge } from './OfflineBadge';

export const Navbar = () => {
  const { 
    viewMode, setViewMode, 
    fontSize, setFontSize, 
    contrastMode, setContrastMode 
  } = useApp();
  const { lang, setLang, t } = useLanguage();

  const handleFontToggle = () => {
    if (fontSize === 'normal') setFontSize('large');
    else if (fontSize === 'large') setFontSize('xlarge');
    else setFontSize('normal');
  };

  const handleContrastToggle = () => {
    if (contrastMode === 'standard') setContrastMode('contrast-dark');
    else if (contrastMode === 'contrast-dark') setContrastMode('contrast-light');
    else setContrastMode('standard');
  };

  return (
    <header className="navbar-header" style={{
      backgroundColor: 'var(--bg-card)',
      borderBottom: '2px solid var(--border-color)',
      padding: '16px 20px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            backgroundColor: 'var(--accent-primary)',
            color: '#FFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Heart size={28} fill="#FFF" />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0, color: 'var(--text-main)', lineHeight: 1.1 }}>
              {t('appName')}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, fontWeight: 500 }}>
              {t('tagline')}
            </p>
          </div>
        </div>

        {/* Controls Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {/* Offline Badge */}
          <OfflineBadge />

          {/* Language Selector */}
          <div style={{ display: 'inline-flex', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
            <button
              onClick={() => setLang('en')}
              style={{
                padding: '6px 10px',
                border: 'none',
                backgroundColor: lang === 'en' ? 'var(--accent-primary)' : 'transparent',
                color: lang === 'en' ? '#FFF' : 'var(--text-main)',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              EN
            </button>
            <button
              onClick={() => setLang('hi')}
              style={{
                padding: '6px 10px',
                border: 'none',
                backgroundColor: lang === 'hi' ? 'var(--accent-primary)' : 'transparent',
                color: lang === 'hi' ? '#FFF' : 'var(--text-main)',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              हिंदी
            </button>
            <button
              onClick={() => setLang('as')}
              style={{
                padding: '6px 10px',
                border: 'none',
                backgroundColor: lang === 'as' ? 'var(--accent-primary)' : 'transparent',
                color: lang === 'as' ? '#FFF' : 'var(--text-main)',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              অসমীয়া
            </button>
          </div>

          {/* Font Size Button */}
          <button
            onClick={handleFontToggle}
            className="btn-secondary"
            style={{ padding: '8px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            title="Adjust Text Size"
          >
            <Type size={18} />
            <span style={{ fontSize: '14px', fontWeight: 700 }}>
              {fontSize === 'normal' ? 'A' : fontSize === 'large' ? 'A+' : 'A++'}
            </span>
          </button>

          {/* Contrast Theme Button */}
          <button
            onClick={handleContrastToggle}
            className="btn-secondary"
            style={{ padding: '8px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            title="Toggle Contrast Mode"
          >
            {contrastMode === 'contrast-dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* View Mode Toggle Switch */}
          <button
            onClick={() => setViewMode(viewMode === 'elderly' ? 'caregiver' : 'elderly')}
            style={{
              padding: '10px 16px',
              borderRadius: '24px',
              border: 'none',
              backgroundColor: viewMode === 'caregiver' ? 'var(--accent-warm)' : 'var(--accent-primary)',
              color: '#FFF',
              fontWeight: 700,
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
            }}
          >
            {viewMode === 'caregiver' ? <Shield size={18} /> : <UserCheck size={18} />}
            <span>{viewMode === 'elderly' ? t('elderlyMode') : t('caregiverMode')}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
