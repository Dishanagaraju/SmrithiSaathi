import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mic, MicOff, Send, Volume2, Sparkles, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { speakText, stopSpeaking, createSpeechRecognizer } from '../utils/speech';
import { SpeechButton } from '../components/SpeechButton';

export const VoiceAssistantView = ({ onBack }) => {
  const { profile, reminders, family } = useApp();
  const { lang, t } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'sathi',
      text: `${t('voiceGreeting')} (${profile.preferredTitle || profile.name})`
    }
  ]);

  useEffect(() => {
    // Speak initial greeting
    speakText(messages[0].text, lang);
  }, []);

  const handleSend = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Generate supportive non-medical AI reply
    setTimeout(() => {
      const replyText = generateSathiReply(query, profile, reminders, family, lang);
      const sathiMsg = { id: Date.now() + 1, sender: 'sathi', text: replyText };
      setMessages(prev => [...prev, sathiMsg]);
      speakText(replyText, lang);
    }, 600);
  };

  const startVoiceInput = () => {
    stopSpeaking();
    setIsListening(true);
    const recognizer = createSpeechRecognizer(
      lang,
      (transcript) => {
        setIsListening(false);
        handleSend(transcript);
      },
      (err) => {
        console.warn("Speech error:", err);
        setIsListening(false);
      },
      () => setIsListening(false)
    );

    if (recognizer) {
      try {
        recognizer.start();
      } catch (e) {
        console.warn(e);
        setIsListening(false);
      }
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="voice-view">
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button className="btn-large btn-secondary" onClick={onBack} style={{ width: 'auto', minHeight: '48px', padding: '10px 20px' }}>
          <ArrowLeft size={20} />
          <span>{t('backToHome')}</span>
        </button>
        <h2 className="section-title" style={{ margin: 0 }}>
          <Mic size={28} color="var(--accent-primary)" />
          <span>{t('voiceAssistant')}</span>
        </h2>
      </div>

      {/* Suggested Voice Prompts */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '20px' }}>
        <button
          onClick={() => handleSend("Read my schedule for today")}
          className="btn-large btn-secondary"
          style={{ width: 'auto', minHeight: '44px', padding: '8px 16px', fontSize: '15px', borderRadius: '20px' }}
        >
          📅 {t('readSchedule')}
        </button>
        <button
          onClick={() => handleSend("Where am I and who am I with?")}
          className="btn-large btn-secondary"
          style={{ width: 'auto', minHeight: '44px', padding: '8px 16px', fontSize: '15px', borderRadius: '20px' }}
        >
          🏡 {t('whoAmI')}
        </button>
        <button
          onClick={() => handleSend("Tell me a comforting story from Assam")}
          className="btn-large btn-secondary"
          style={{ width: 'auto', minHeight: '44px', padding: '8px 16px', fontSize: '15px', borderRadius: '20px' }}
        >
          🌸 {t('tellStory')}
        </button>
      </div>

      {/* Chat Messages Container */}
      <div className="card" style={{
        minHeight: '360px',
        maxHeight: '460px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        padding: '24px',
        backgroundColor: 'var(--bg-secondary)'
      }}>
        {messages.map(m => (
          <div
            key={m.id}
            style={{
              display: 'flex',
              justifyContent: m.sender === 'user' ? 'flex-end' : 'flex-start',
              gap: '12px'
            }}
          >
            {m.sender === 'sathi' && (
              <div style={{
                width: '44px', height: '44px', borderRadius: '50%',
                backgroundColor: 'var(--accent-primary)', color: '#FFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Sparkles size={22} />
              </div>
            )}

            <div style={{
              maxWidth: '80%',
              padding: '16px 20px',
              borderRadius: m.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
              backgroundColor: m.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-card)',
              color: m.sender === 'user' ? '#FFF' : 'var(--text-main)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              fontSize: '18px',
              lineHeight: '1.5'
            }}>
              <div>{m.text}</div>
              {m.sender === 'sathi' && (
                <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'flex-end' }}>
                  <SpeechButton text={m.text} label="Replay Audio" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Main Mic Button & Input Controls */}
      <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={startVoiceInput}
          style={{
            width: '84px',
            height: '84px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: isListening ? '#E53935' : 'var(--accent-warm)',
            color: '#FFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: isListening ? '0 0 0 12px rgba(229, 57, 53, 0.25)' : '0 6px 20px rgba(217, 107, 39, 0.4)',
            transition: 'all 0.3s ease'
          }}
          title="Tap to speak"
        >
          {isListening ? <MicOff size={40} /> : <Mic size={40} />}
        </button>
        <span style={{ fontWeight: 600, fontSize: '16px', color: 'var(--text-muted)' }}>
          {isListening ? "Listening... Speak now..." : "Tap microphone to speak"}
        </span>

        {/* Text Input Row */}
        <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '600px' }}>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('voicePromptPlaceholder')}
            style={{
              flex: 1,
              padding: '16px 20px',
              borderRadius: '16px',
              border: '2px solid var(--border-color)',
              fontSize: '18px',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-main)',
              outline: 'none'
            }}
          />
          <button
            onClick={() => handleSend()}
            className="btn-large"
            style={{ width: 'auto', padding: '0 24px', minHeight: '56px' }}
          >
            <Send size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Response logic helper for Sathi
function generateSathiReply(query, profile, reminders, family, lang) {
  const lower = query.toLowerCase();

  if (lower.includes("schedule") || lower.includes("routine") || lower.includes("reminder")) {
    const pending = reminders.filter(r => !r.completed);
    if (pending.length === 0) {
      return `You have completed all scheduled tasks for today, ${profile.preferredTitle}! Take rest and enjoy your evening.`;
    }
    const first = pending[0];
    return `Your upcoming reminder is ${first.title} at ${first.time}. ${first.notes}`;
  }

  if (lower.includes("where") || lower.includes("who am i") || lower.includes("home")) {
    return `You are safely at your home in ${profile.location}. Your caregiver Sunita is nearby, and your son Ravi visits every evening.`;
  }

  if (lower.includes("ravi") || lower.includes("son")) {
    const son = family.find(f => f.relationship.includes("Son"));
    return son ? son.audioText : `Ravi is your loving son who lives in Guwahati. He calls you every evening.`;
  }

  if (lower.includes("story") || lower.includes("bihu") || lower.includes("assam")) {
    return `Here is a warm story: On a sunny afternoon in Guwahati, green tea leaves rustle gently in the garden breeze. Sunita brings out hot Assam tea and fresh Pitha. You sit comfortably listening to soothing Bihu tunes. You are loved and safe.`;
  }

  return `I am here with you, ${profile.preferredTitle}. You are doing wonderfully today! Would you like me to read your daily schedule or play a family game with you?`;
}
