import React, { useState } from 'react';
import { ArrowLeft, Gamepad2, Heart, Eye, MapPin, Coffee, Type, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FamilyMatchGame } from '../games/FamilyMatchGame';
import { ObjectRecallGame } from '../games/ObjectRecallGame';
import { LandmarkIdGame } from '../games/LandmarkIdGame';
import { DailySequenceGame } from '../games/DailySequenceGame';
import { WordAssociationGame } from '../games/WordAssociationGame';
import { NonMedicalDisclaimer } from '../components/NonMedicalDisclaimer';

export const GamesView = ({ onBack }) => {
  const { t } = useLanguage();
  const [activeGame, setActiveGame] = useState(null);

  if (activeGame === 'family') {
    return <FamilyMatchGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'objects') {
    return <ObjectRecallGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'landmarks') {
    return <LandmarkIdGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'sequence') {
    return <DailySequenceGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'words') {
    return <WordAssociationGame onBack={() => setActiveGame(null)} />;
  }

  return (
    <div className="games-menu-view">
      <NonMedicalDisclaimer />

      {/* Top Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button className="btn-large btn-secondary" onClick={onBack} style={{ width: 'auto', minHeight: '48px', padding: '10px 20px' }}>
          <ArrowLeft size={20} />
          <span>{t('backToHome')}</span>
        </button>
        <h2 className="section-title" style={{ margin: 0 }}>
          <Gamepad2 size={28} color="var(--accent-primary)" />
          <span>{t('games')}</span>
        </h2>
      </div>

      <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '28px' }}>
        Choose a pleasant cognitive activity to engage your mind today:
      </p>

      {/* Games Catalog List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Game 1: Family Face Match */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '18px',
              backgroundColor: '#FFE8E0', color: 'var(--accent-warm)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Heart size={32} />
            </div>
            <div>
              <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: 'var(--accent-warm)', textTransform: 'uppercase', marginBottom: '2px' }}>
                Recognition & Family Memory
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 4px 0' }}>
                {t('game1Title')}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                {t('game1Desc')}
              </p>
            </div>
          </div>
          <button onClick={() => setActiveGame('family')} className="btn-large" style={{ width: 'auto', minHeight: '52px', padding: '12px 24px' }}>
            <span>{t('startGame')}</span>
          </button>
        </div>

        {/* Game 2: Memory Object Recall */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '18px',
              backgroundColor: '#E8F5E9', color: 'var(--accent-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Eye size={32} />
            </div>
            <div>
              <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: 'var(--accent-primary)', textTransform: 'uppercase', marginBottom: '2px' }}>
                Memory & Attention
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 4px 0' }}>
                {t('game2Title')}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                {t('game2Desc')}
              </p>
            </div>
          </div>
          <button onClick={() => setActiveGame('objects')} className="btn-large" style={{ width: 'auto', minHeight: '52px', padding: '12px 24px' }}>
            <span>{t('startGame')}</span>
          </button>
        </div>

        {/* Game 3: Familiar NER Places */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '18px',
              backgroundColor: '#E3F2FD', color: '#1976D2',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <MapPin size={32} />
            </div>
            <div>
              <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: '#1976D2', textTransform: 'uppercase', marginBottom: '2px' }}>
                Cultural & Spatial Identification
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 4px 0' }}>
                {t('game3Title')}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                {t('game3Desc')}
              </p>
            </div>
          </div>
          <button onClick={() => setActiveGame('landmarks')} className="btn-large" style={{ width: 'auto', minHeight: '52px', padding: '12px 24px' }}>
            <span>{t('startGame')}</span>
          </button>
        </div>

        {/* Game 4: Daily Step Sequence */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '18px',
              backgroundColor: '#FFF3E0', color: '#E65100',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Coffee size={32} />
            </div>
            <div>
              <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: '#E65100', textTransform: 'uppercase', marginBottom: '2px' }}>
                Pattern & Problem Solving
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 4px 0' }}>
                {t('game4Title')}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                {t('game4Desc')}
              </p>
            </div>
          </div>
          <button onClick={() => setActiveGame('sequence')} className="btn-large" style={{ width: 'auto', minHeight: '52px', padding: '12px 24px' }}>
            <span>{t('startGame')}</span>
          </button>
        </div>

        {/* Game 5: Word & Picture Association */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '18px',
              backgroundColor: '#F3E5F5', color: '#7B1FA2',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Type size={32} />
            </div>
            <div>
              <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: '#7B1FA2', textTransform: 'uppercase', marginBottom: '2px' }}>
                Language & Cultural Items
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 4px 0' }}>
                {t('game5Title')}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
                {t('game5Desc')}
              </p>
            </div>
          </div>
          <button onClick={() => setActiveGame('words')} className="btn-large" style={{ width: 'auto', minHeight: '52px', padding: '12px 24px' }}>
            <span>{t('startGame')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
