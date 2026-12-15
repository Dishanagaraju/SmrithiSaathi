import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';

export const OfflineBadge = () => {
  const { isOffline, setIsOffline } = useApp();
  const { t } = useLanguage();

  return (
    <button 
      onClick={() => setIsOffline(!isOffline)}
      className={`badge ${isOffline ? 'badge-offline' : 'badge-success'}`}
      style={{ border: 'none', cursor: 'pointer', outline: 'none' }}
      title="Click to toggle offline/online test mode"
    >
      {isOffline ? <WifiOff size={16} /> : <Wifi size={16} />}
      <span>{isOffline ? t('offlineNotice') : t('onlineNotice')}</span>
    </button>
  );
};
