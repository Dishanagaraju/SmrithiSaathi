import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './views/HomeDashboard';
import { GamesView } from './views/GamesView';
import { MemoriesView } from './views/MemoriesView';
import { RoutineView } from './views/RoutineView';
import { VoiceAssistantView } from './views/VoiceAssistantView';
import { CaregiverDashboard } from './views/CaregiverDashboard';

const MainContent = () => {
  const { viewMode, fontSize, contrastMode } = useApp();
  const [currentView, setCurrentView] = useState('home'); // 'home', 'games', 'memories', 'routine', 'voice'

  // Apply theme classes to document body
  useEffect(() => {
    document.body.className = `${contrastMode} font-${fontSize}`;
  }, [contrastMode, fontSize]);

  return (
    <div className="app-layout">
      <Navbar />

      <main className="app-container">
        {viewMode === 'caregiver' ? (
          <CaregiverDashboard />
        ) : (
          <>
            {currentView === 'home' && (
              <HomeDashboard onNavigate={(view) => setCurrentView(view)} />
            )}
            {currentView === 'games' && (
              <GamesView onBack={() => setCurrentView('home')} />
            )}
            {currentView === 'memories' && (
              <MemoriesView onBack={() => setCurrentView('home')} />
            )}
            {currentView === 'routine' && (
              <RoutineView onBack={() => setCurrentView('home')} />
            )}
            {currentView === 'voice' && (
              <VoiceAssistantView onBack={() => setCurrentView('home')} />
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </LanguageProvider>
  );
}
