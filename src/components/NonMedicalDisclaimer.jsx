import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NonMedicalDisclaimer = () => {
  const { t } = useLanguage();

  return (
    <div className="disclaimer-banner" role="note">
      <ShieldAlert size={22} style={{ flexShrink: 0 }} />
      <span>{t('nonMedicalDisclaimer')}</span>
    </div>
  );
};
