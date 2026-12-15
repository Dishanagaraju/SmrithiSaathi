import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { speakText, stopSpeaking } from '../utils/speech';
import { useLanguage } from '../context/LanguageContext';

export const SpeechButton = ({ text, label = "Listen", className = "" }) => {
  const { lang } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakText(text, lang, () => setIsSpeaking(false));
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`speech-btn ${isSpeaking ? 'speaking-pulse' : ''} ${className}`}
      title={label}
      aria-label={`${label}: ${text}`}
    >
      {isSpeaking ? <VolumeX size={26} /> : <Volume2 size={26} />}
    </button>
  );
};
