import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProfile, initialFamily, initialMemories, initialReminders } from '../data/initialData';
import { loadData, saveData } from '../utils/storage';
import confetti from 'canvas-confetti';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Mode: 'elderly' or 'caregiver'
  const [viewMode, setViewMode] = useState(() => loadData('viewMode', 'elderly'));

  // User Profile
  const [profile, setProfile] = useState(() => loadData('profile', initialProfile));

  // Family Members
  const [family, setFamily] = useState(() => loadData('family', initialFamily));

  // Memories
  const [memories, setMemories] = useState(() => loadData('memories', initialMemories));

  // Reminders
  const [reminders, setReminders] = useState(() => loadData('reminders', initialReminders));

  // Game Performance Logs
  const [gameLogs, setGameLogs] = useState(() => loadData('gameLogs', [
    { id: 'g1', gameName: 'Family Face Match', date: 'Yesterday', score: 100, difficulty: 'Gentle', durationSec: 45 },
    { id: 'g2', gameName: 'Memory Object Recall', date: 'Yesterday', score: 80, difficulty: 'Gentle', durationSec: 60 },
    { id: 'g3', gameName: 'Familiar NER Places', date: 'Today', score: 100, difficulty: 'Standard', durationSec: 50 }
  ]));

  // Visual Accessibility Options
  const [fontSize, setFontSize] = useState(() => loadData('fontSize', 'large')); // 'normal', 'large', 'xlarge'
  const [contrastMode, setContrastMode] = useState(() => loadData('contrast', 'standard')); // 'standard', 'contrast-dark', 'contrast-light'

  // Offline status
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Sync to local storage
  useEffect(() => saveData('viewMode', viewMode), [viewMode]);
  useEffect(() => saveData('profile', profile), [profile]);
  useEffect(() => saveData('family', family), [family]);
  useEffect(() => saveData('memories', memories), [memories]);
  useEffect(() => saveData('reminders', reminders), [reminders]);
  useEffect(() => saveData('gameLogs', gameLogs), [gameLogs]);
  useEffect(() => saveData('fontSize', fontSize), [fontSize]);
  useEffect(() => saveData('contrast', contrastMode), [contrastMode]);

  // Actions
  const toggleReminder = (id) => {
    setReminders(prev => prev.map(rem => {
      if (rem.id === id) {
        const nextState = !rem.completed;
        if (nextState) {
          // Trigger celebratory confetti
          try {
            confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
          } catch (e) {
            console.warn(e);
          }
        }
        return { ...rem, completed: nextState };
      }
      return rem;
    }));
  };

  const addReminder = (newReminder) => {
    setReminders(prev => [
      { ...newReminder, id: 'r_' + Date.now(), completed: false },
      ...prev
    ]);
  };

  const addMemory = (newMemory) => {
    setMemories(prev => [
      { ...newMemory, id: 'm_' + Date.now(), date: 'Just now' },
      ...prev
    ]);
  };

  const addFamilyMember = (newMember) => {
    setFamily(prev => [
      { ...newMember, id: 'f_' + Date.now() },
      ...prev
    ]);
  };

  const logGameResult = (gameName, score, difficulty, durationSec) => {
    const newLog = {
      id: 'g_' + Date.now(),
      gameName,
      date: 'Today ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      score,
      difficulty,
      durationSec
    };
    setGameLogs(prev => [newLog, ...prev]);
    // Confetti celebration
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (e) {
      console.warn(e);
    }
  };

  // Adaptive difficulty logic based on recent score averages
  const getAdaptiveDifficulty = (gameName) => {
    const recent = gameLogs.filter(l => l.gameName === gameName).slice(0, 3);
    if (recent.length === 0) return 'Gentle';
    const avgScore = recent.reduce((sum, item) => sum + item.score, 0) / recent.length;
    if (avgScore >= 90) return 'Standard';
    if (avgScore >= 60) return 'Gentle';
    return 'Guided';
  };

  return (
    <AppContext.Provider value={{
      viewMode, setViewMode,
      profile, setProfile,
      family, setFamily, addFamilyMember,
      memories, setMemories, addMemory,
      reminders, setReminders, toggleReminder, addReminder,
      gameLogs, logGameResult, getAdaptiveDifficulty,
      fontSize, setFontSize,
      contrastMode, setContrastMode,
      isOffline, setIsOffline
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
