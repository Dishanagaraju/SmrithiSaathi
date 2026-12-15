import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { nerLandmarks } from '../data/initialData';
import { SpeechButton } from '../components/SpeechButton';

export const LandmarkIdGame = ({ onBack }) => {
  const { logGameResult, getAdaptiveDifficulty } = useApp();
  const { lang, t } = useLanguage();
  const difficulty = getAdaptiveDifficulty('Familiar NER Places');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [scoreCount, setScoreCount] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const currentLandmark = nerLandmarks[currentIndex];

  const options = React.useMemo(() => {
    if (!currentLandmark) return [];
    const others = nerLandmarks.filter(l => l.id !== currentLandmark.id);
    const shuffledOthers = [...others].sort(() => 0.5 - Math.random()).slice(0, 2);
    return [currentLandmark, ...shuffledOthers].sort(() => 0.5 - Math.random());
  }, [currentIndex]);

  const handleSelect = (option) => {
    setSelectedAnswer(option.id);
    if (option.id === currentLandmark.id) {
      setIsCorrect(true);
      setScoreCount(prev => prev + 1);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < nerLandmarks.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      setGameFinished(true);
      const finalScore = Math.round(((scoreCount + (isCorrect ? 1 : 0)) / nerLandmarks.length) * 100);
      logGameResult('Familiar NER Places', finalScore, difficulty, 45);
    }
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

      {!gameFinished ? (
        <div className="card" style={{ maxWidth: '620px', margin: '0 auto', textAlign: 'center', padding: '32px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
            <MapPin color="var(--accent-primary)" size={24} />
            <h3 style={{ fontSize: '24px', fontWeight: 800, margin: 0 }}>
              Which North East landmark is this?
            </h3>
          </div>

          <div style={{ position: 'relative', margin: '16px 0 24px 0' }}>
            <img 
              src={currentLandmark.imageUrl} 
              alt="Landmark" 
              style={{
                width: '100%',
                maxHeight: '300px',
                objectFit: 'cover',
                borderRadius: '16px',
                border: '4px solid var(--border-color)'
              }} 
            />
            <div style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
              <SpeechButton text={`What place is this? ${currentLandmark.description}`} label="Hear Description" />
            </div>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {options.map(opt => {
              const isThisSelected = selectedAnswer === opt.id;
              const isThisRight = opt.id === currentLandmark.id;
              let bg = 'var(--bg-card)';
              let border = '2px solid var(--border-color)';

              if (selectedAnswer !== null) {
                if (isThisRight) {
                  bg = '#E8F5E9';
                  border = '3px solid #2E7D32';
                } else if (isThisSelected) {
                  bg = '#FFEBEE';
                  border = '3px solid #C62828';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => selectedAnswer === null && handleSelect(opt)}
                  disabled={selectedAnswer !== null}
                  style={{
                    padding: '18px 24px',
                    borderRadius: '16px',
                    border: border,
                    backgroundColor: bg,
                    fontSize: '20px',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    cursor: selectedAnswer === null ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{lang === 'as' ? opt.nameAs : opt.name} ({opt.region})</span>
                  {selectedAnswer !== null && isThisRight && <CheckCircle2 color="#2E7D32" size={26} />}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '18px', fontWeight: 600, color: isCorrect ? '#2E7D32' : '#C62828', marginBottom: '16px' }}>
                {isCorrect ? "Wonderful! Correct identification! 🌲" : `This is ${currentLandmark.name} in ${currentLandmark.region}.`}
              </p>
              <button onClick={handleNext} className="btn-large">
                <span>Next Landmark ({currentIndex + 1} / {nerLandmarks.length})</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '40px 24px' }}>
          <Sparkles size={56} color="var(--accent-primary)" style={{ margin: '0 auto 16px auto' }} />
          <h3 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 12px 0' }}>
            Landmarks Identified! 🌄
          </h3>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            You connected with the beautiful places of North East India!
          </p>
          <button onClick={onBack} className="btn-large">
            <span>Return to Games Menu</span>
          </button>
        </div>
      )}
    </div>
  );
};
