import React, { useState } from 'react';
import { ArrowLeft, Coffee, ArrowDown, CheckCircle2, Sparkles, RefreshCw, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SpeechButton } from '../components/SpeechButton';

const sequenceTasks = [
  {
    id: 'seq1',
    title: 'Making Fresh Assam Tea',
    titleAs: 'অসমীয়া চাহ বনোৱা',
    titleHi: 'ताजा असम चाय बनाना',
    icon: Coffee,
    steps: [
      { id: 1, text: 'Boil fresh water in a kettle', textAs: 'কেটলীত পানী গৰম কৰক', textHi: 'पतीले में पानी उबालें' },
      { id: 2, text: 'Add CTC Assam tea leaves & fresh ginger', textAs: 'অসম চাহৰ পাত আৰু আদা দিয়ক', textHi: 'असम चाय पत्ती और अदरक डालें' },
      { id: 3, text: 'Pour milk and let it boil gently', textAs: 'গাখীৰ দি কিছু সময় উতলিব দিয়ক', textHi: 'दूध डालकर धीमी आंच पर उबालें' },
      { id: 4, text: 'Strain tea into your favourite cup & enjoy', textAs: 'কাপত চাহ ছেকি খাওক', textHi: 'चाय छानकर कप में लें और आनंद लें' }
    ]
  },
  {
    id: 'seq2',
    title: 'Peaceful Morning Routine',
    titleAs: 'পুৱাৰ সৰল ৰুটিন',
    titleHi: 'सुबह की दिनचर्या',
    icon: Sun,
    steps: [
      { id: 1, text: 'Wake up gently and stretch your arms', textAs: 'পুৱা উঠি হাত-ভৰি মেলাই লওক', textHi: 'सुबह उठें और थोड़ा खिंचाव करें' },
      { id: 2, text: 'Drink a warm glass of fresh water', textAs: 'এগিলাচ গৰম পানী খাওক', textHi: 'एक गिलास ताज़ा पानी पीएं' },
      { id: 3, text: 'Take morning medicine after light breakfast', textAs: 'পুৱাৰ আহাৰৰ পিছত ঔষধ খাওক', textHi: 'हल्के नाश्ते के बाद सुबह की दवा लें' },
      { id: 4, text: 'Take a short 10-minute walk in the garden', textAs: 'ফুলনিত কিছু সময় খোজ কাঢ়ক', textHi: 'बगीचे में 10 मिनट टहलें' }
    ]
  }
];

export const DailySequenceGame = ({ onBack }) => {
  const { logGameResult, getAdaptiveDifficulty } = useApp();
  const { lang, t } = useLanguage();
  const difficulty = getAdaptiveDifficulty('Daily Step Sequence');

  const [taskIndex, setTaskIndex] = useState(0);
  const currentTask = sequenceTasks[taskIndex];

  // Shuffle steps initially
  const [userSteps, setUserSteps] = useState(() => {
    return [...currentTask.steps].sort(() => 0.5 - Math.random());
  });

  const [isCompleted, setIsCompleted] = useState(false);

  const moveStep = (fromIdx, toIdx) => {
    const updated = [...userSteps];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setUserSteps(updated);
  };

  const checkSequence = () => {
    const isCorrect = userSteps.every((step, index) => step.id === index + 1);
    if (isCorrect) {
      setIsCompleted(true);
      logGameResult('Daily Step Sequence', 100, difficulty, 40);
    } else {
      alert("Almost there! Try moving the steps so they happen in order.");
    }
  };

  const resetTask = (idx) => {
    setTaskIndex(idx);
    setUserSteps([...sequenceTasks[idx].steps].sort(() => 0.5 - Math.random()));
    setIsCompleted(false);
  };

  return (
    <div className="game-container">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button className="btn-large btn-secondary" onClick={onBack} style={{ width: 'auto', minHeight: '48px', padding: '10px 20px' }}>
          <ArrowLeft size={20} />
          <span>{t('backToGames')}</span>
        </button>
        <span className="badge badge-success" style={{ fontSize: '15px' }}>
          Mode: {difficulty}
        </span>
      </div>

      <div className="card" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', padding: '32px 24px' }}>
        <h3 style={{ fontSize: '26px', fontWeight: 800, margin: '0 0 8px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Coffee color="var(--accent-warm)" size={28} />
          <span>{lang === 'as' ? currentTask.titleAs : lang === 'hi' ? currentTask.titleHi : currentTask.title}</span>
        </h3>
        <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '24px' }}>
          Arrange these steps in the correct order from first to last:
        </p>

        {/* Task Selection Selector */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '24px' }}>
          {sequenceTasks.map((t, i) => (
            <button
              key={t.id}
              onClick={() => resetTask(i)}
              style={{
                padding: '8px 16px',
                borderRadius: '16px',
                border: '2px solid var(--border-color)',
                backgroundColor: taskIndex === i ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                color: taskIndex === i ? '#FFF' : 'var(--text-main)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Sequence {i + 1}
            </button>
          ))}
        </div>

        {/* Step Items Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
          {userSteps.map((step, idx) => {
            const stepText = lang === 'as' ? step.textAs : lang === 'hi' ? step.textHi : step.text;
            return (
              <div
                key={step.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'space-between',
                  gap: '12px',
                  padding: '18px 20px',
                  borderRadius: '16px',
                  border: isCompleted ? '3px solid #2E7D32' : '2px solid var(--border-color)',
                  backgroundColor: isCompleted ? '#E8F5E9' : 'var(--bg-card)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', textAlign: 'left', flex: 1 }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)',
                    fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    {idx + 1}
                  </div>
                  <span style={{ fontSize: '18px', fontWeight: 700 }}>{stepText}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <SpeechButton text={stepText} label="Listen Step" />
                  {!isCompleted && (
                    <>
                      {idx > 0 && (
                        <button 
                          onClick={() => moveStep(idx, idx - 1)} 
                          className="btn-secondary" 
                          style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '14px' }}
                        >
                          ↑ Up
                        </button>
                      )}
                      {idx < userSteps.length - 1 && (
                        <button 
                          onClick={() => moveStep(idx, idx + 1)} 
                          className="btn-secondary" 
                          style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '14px' }}
                        >
                          ↓ Down
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        {!isCompleted ? (
          <button onClick={checkSequence} className="btn-large">
            <CheckCircle2 size={24} />
            <span>Check My Sequence Order</span>
          </button>
        ) : (
          <div style={{ padding: '20px', backgroundColor: '#E8F5E9', borderRadius: '16px' }}>
            <Sparkles size={40} color="#2E7D32" style={{ margin: '0 auto 8px auto' }} />
            <h4 style={{ fontSize: '22px', fontWeight: 800, color: '#2E7D32', margin: '0 0 8px 0' }}>
              Perfect Order! 🌟
            </h4>
            <p style={{ fontSize: '16px', color: '#1B5E20', margin: '0 0 16px 0' }}>
              You correctly arranged all the steps of {currentTask.title}!
            </p>
            <button onClick={onBack} className="btn-large">
              <span>Return to Games Menu</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
