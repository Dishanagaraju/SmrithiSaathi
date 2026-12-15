import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Sparkles, Image as ImageIcon, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SpeechButton } from '../components/SpeechButton';

const culturalItems = [
  {
    id: 'item1',
    nameEn: 'Assamese Jaapi (Traditional Conical Hat)',
    nameAs: 'জাপি (ফুলাম জাপি)',
    nameHi: 'जापी (असामी पारंपरिक टोपी)',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=400',
    hint: 'Worn during Bihu festivals and outdoor sunshine.'
  },
  {
    id: 'item2',
    nameEn: 'Traditional Gamosa',
    nameAs: 'গামোচা (আদৰণি বস্ত্ৰ)',
    nameHi: 'गामोछा (पारंपरिक कपड़ा)',
    imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=400',
    hint: 'White cotton cloth woven with beautiful red floral patterns.'
  },
  {
    id: 'item3',
    nameEn: 'Great One-Horned Rhinoceros',
    nameAs: 'এশিঙীয়া গঁৰ (কাজীৰঙা)',
    nameHi: 'एक सींग वाला गेंडा',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=400',
    hint: 'The pride of Kaziranga National Park in Assam.'
  },
  {
    id: 'item4',
    nameEn: 'Bihu Pitha & Laroo',
    nameAs: 'পিঠা আৰু লাৰু',
    nameHi: 'पीठा और लड्डू',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=400',
    hint: 'Delicious traditional sweets made of rice powder and jaggery.'
  }
];

export const WordAssociationGame = ({ onBack }) => {
  const { logGameResult, getAdaptiveDifficulty } = useApp();
  const { lang, t } = useLanguage();
  const difficulty = getAdaptiveDifficulty('Word & Picture Association');

  const [itemIndex, setItemIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [scoreCount, setScoreCount] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const currentItem = culturalItems[itemIndex];

  // Options shuffling
  const options = React.useMemo(() => {
    if (!currentItem) return [];
    return [...culturalItems].sort(() => 0.5 - Math.random());
  }, [itemIndex]);

  const handleSelect = (opt) => {
    setSelectedId(opt.id);
    if (opt.id === currentItem.id) {
      setIsCorrect(true);
      setScoreCount(prev => prev + 1);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    if (itemIndex + 1 < culturalItems.length) {
      setItemIndex(prev => prev + 1);
      setSelectedId(null);
      setIsCorrect(null);
    } else {
      setGameFinished(true);
      const scorePct = Math.round(((scoreCount + (isCorrect ? 1 : 0)) / culturalItems.length) * 100);
      logGameResult('Word & Picture Association', scorePct, difficulty, 30);
    }
  };

  const getItemLabel = (item) => {
    return lang === 'as' ? item.nameAs : lang === 'hi' ? item.nameHi : item.nameEn;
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

      {!gameFinished ? (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '32px 24px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <ImageIcon color="var(--accent-primary)" size={26} />
            <span>Which item is shown in this photo?</span>
          </h3>

          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <img 
              src={currentItem.imageUrl} 
              alt="Cultural Item" 
              style={{
                width: '100%',
                maxHeight: '280px',
                objectFit: 'cover',
                borderRadius: '16px',
                border: '4px solid var(--border-color)'
              }}
            />
            <div style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
              <SpeechButton text={`Hint: ${currentItem.hint}`} label="Hear Hint" />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {options.map(opt => {
              const label = getItemLabel(opt);
              const isSelected = selectedId === opt.id;
              const isRight = opt.id === currentItem.id;
              let bg = 'var(--bg-card)';
              let border = '2px solid var(--border-color)';

              if (selectedId !== null) {
                if (isRight) {
                  bg = '#E8F5E9';
                  border = '3px solid #2E7D32';
                } else if (isSelected) {
                  bg = '#FFEBEE';
                  border = '3px solid #C62828';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => selectedId === null && handleSelect(opt)}
                  disabled={selectedId !== null}
                  style={{
                    padding: '16px 20px',
                    borderRadius: '14px',
                    border: border,
                    backgroundColor: bg,
                    fontSize: '19px',
                    fontWeight: 700,
                    cursor: selectedId === null ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between'
                  }}
                >
                  <span>{label}</span>
                  {selectedId !== null && isRight && <CheckCircle2 color="#2E7D32" size={24} />}
                </button>
              );
            })}
          </div>

          {selectedId !== null && (
            <div style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '18px', fontWeight: 700, color: isCorrect ? '#2E7D32' : '#C62828', marginBottom: '16px' }}>
                {isCorrect ? "Correct! Wonderful memory recognition! 🌸" : `This is ${getItemLabel(currentItem)}.`}
              </p>
              <button onClick={handleNext} className="btn-large">
                <span>Next Item ({itemIndex + 1} / {culturalItems.length})</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '40px 24px' }}>
          <Sparkles size={56} color="var(--accent-primary)" style={{ margin: '0 auto 16px auto' }} />
          <h3 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 12px 0' }}>
            Excellent Recognition! 🌸
          </h3>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            You identified all the familiar cultural heritage items.
          </p>
          <button onClick={onBack} className="btn-large">
            <span>Return to Games Menu</span>
          </button>
        </div>
      )}
    </div>
  );
};
