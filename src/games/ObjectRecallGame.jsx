import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Eye, Coffee, Shirt, Glasses, Key, Flower2, Container, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { recallObjects } from '../data/initialData';
import { SpeechButton } from '../components/SpeechButton';

export const ObjectRecallGame = ({ onBack }) => {
  const { logGameResult, getAdaptiveDifficulty } = useApp();
  const { t } = useLanguage();
  const difficulty = getAdaptiveDifficulty('Memory Object Recall');

  const [phase, setPhase] = useState('memorize'); // 'memorize', 'test', 'result'
  const [countdown, setCountdown] = useState(6);
  const [targetObjects, setTargetObjects] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    // Pick 3 random objects
    const shuffled = [...recallObjects].sort(() => 0.5 - Math.random());
    setTargetObjects(shuffled.slice(0, 3));
  }, []);

  useEffect(() => {
    if (phase === 'memorize') {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setPhase('test');
      }
    }
  }, [phase, countdown]);

  const renderIcon = (name) => {
    switch (name) {
      case 'Coffee': return <Coffee size={44} color="var(--accent-warm)" />;
      case 'Shirt': return <Shirt size={44} color="var(--accent-primary)" />;
      case 'Glasses': return <Glasses size={44} color="#1976D2" />;
      case 'Key': return <Key size={44} color="#7B1FA2" />;
      case 'Flower2': return <Flower2 size={44} color="#E91E63" />;
      default: return <Container size={44} color="var(--text-muted)" />;
    }
  };

  const handleToggleOption = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const handleSubmit = () => {
    setPhase('result');
    const correctCount = selectedIds.filter(id => targetObjects.some(t => t.id === id)).length;
    const finalScore = Math.round((correctCount / 3) * 100);
    logGameResult('Memory Object Recall', finalScore, difficulty, 40);
  };

  return (
    <div className="game-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button className="btn-large btn-secondary" onClick={onBack} style={{ width: 'auto', minHeight: '48px', padding: '10px 20px' }}>
          <ArrowLeft size={20} />
          <span>{t('backToGames')}</span>
        </button>
        <span className="badge badge-success" style={{ fontSize: '15px' }}>
          Mode: {difficulty}
        </span>
      </div>

      {phase === 'memorize' && (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '36px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
            <Eye size={28} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '24px', fontWeight: 800, margin: 0 }}>
              Look carefully and remember these 3 items!
            </h3>
          </div>
          
          <div style={{ fontSize: '20px', color: 'var(--accent-warm)', fontWeight: 700, margin: '12px 0 24px 0' }}>
            Hiding in: {countdown} seconds
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {targetObjects.map(item => (
              <div key={item.id} style={{
                backgroundColor: 'var(--accent-soft)',
                border: '3px solid var(--accent-primary)',
                borderRadius: '16px',
                padding: '24px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}>
                {renderIcon(item.icon)}
                <span style={{ fontWeight: 700, fontSize: '18px' }}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'test' && (
        <div className="card" style={{ maxWidth: '650px', margin: '0 auto', textAlign: 'center', padding: '36px 24px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 8px 0' }}>
            Which 3 items did you see?
          </h3>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            Select the 3 objects from the options below ({selectedIds.length} / 3 chosen):
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '28px' }}>
            {recallObjects.map(item => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleToggleOption(item.id)}
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-card)',
                    border: isSelected ? '4px solid var(--accent-primary)' : '2px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '20px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease'
                  }}
                >
                  {renderIcon(item.icon)}
                  <span style={{ fontWeight: 700, fontSize: '16px', color: 'var(--text-main)' }}>{item.name}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleSubmit}
            disabled={selectedIds.length !== 3}
            className="btn-large"
            style={{ opacity: selectedIds.length === 3 ? 1 : 0.5 }}
          >
            <span>Confirm My Selection</span>
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '40px 24px' }}>
          <Sparkles size={56} color="var(--accent-primary)" style={{ margin: '0 auto 16px auto' }} />
          <h3 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 12px 0' }}>
            Great Practice! 🌸
          </h3>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            You exercised your recall attention and object memory!
          </p>
          <button onClick={onBack} className="btn-large">
            <span>Return to Games Menu</span>
          </button>
        </div>
      )}
    </div>
  );
};
