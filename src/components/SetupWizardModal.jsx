import React, { useState } from 'react';
import { X, Check, Heart, Shield, Sparkles, User, MapPin, Globe, Coffee, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';

export const SetupWizardModal = ({ isOpen, onClose }) => {
  const { profile, setProfile } = useApp();
  const { lang, setLang } = useLanguage();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: profile.name || '',
    preferredTitle: profile.preferredTitle || '',
    age: profile.age || 74,
    location: profile.location || 'Guwahati, Assam',
    nativeLanguage: profile.nativeLanguage || 'as',
    caregiverName: profile.caregiverName || 'Sunita Das',
    caregiverPhone: profile.caregiverPhone || '',
    favouriteDrink: profile.favouriteDrink || 'Assam CTC Milk Tea'
  });

  if (!isOpen) return null;

  const handleSave = () => {
    setProfile(prev => ({
      ...prev,
      ...formData
    }));
    setLang(formData.nativeLanguage);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.65)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '32px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles color="var(--accent-warm)" size={26} />
            <h3 style={{ fontSize: '22px', fontWeight: 800, margin: 0 }}>
              Personalization Setup Wizard
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        {/* Step Indicator */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <div style={{ flex: 1, height: '6px', borderRadius: '4px', backgroundColor: step >= 1 ? 'var(--accent-primary)' : 'var(--border-color)' }} />
          <div style={{ flex: 1, height: '6px', borderRadius: '4px', backgroundColor: step >= 2 ? 'var(--accent-primary)' : 'var(--border-color)' }} />
          <div style={{ flex: 1, height: '6px', borderRadius: '4px', backgroundColor: step >= 3 ? 'var(--accent-primary)' : 'var(--border-color)' }} />
        </div>

        {/* Step 1: Basic Profile */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Step 1: User Identity & Warm Greeting</h4>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Elderly User Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Pari Devi"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Preferred Warm Title (How app greets user)</label>
              <input
                type="text"
                value={formData.preferredTitle}
                onChange={e => setFormData({ ...formData, preferredTitle: e.target.value })}
                placeholder="e.g. Aita Pari / Grandmother"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={e => setFormData({ ...formData, age: Number(e.target.value) })}
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
            <button onClick={() => setStep(2)} className="btn-large" style={{ marginTop: '12px' }}>
              Next: Regional & Language Settings
            </button>
          </div>
        )}

        {/* Step 2: Regional & Language */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Step 2: Region & Native Language</h4>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Home Location (NER Region)</label>
              <input
                type="text"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                placeholder="Guwahati, Assam"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Primary Interface & Voice Language</label>
              <select
                value={formData.nativeLanguage}
                onChange={e => setFormData({ ...formData, nativeLanguage: e.target.value })}
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              >
                <option value="en">English</option>
                <option value="hi">Hindi (हिंदी)</option>
                <option value="as">Assamese (অসমীয়া)</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <button onClick={() => setStep(1)} className="btn-large btn-secondary">
                Back
              </button>
              <button onClick={() => setStep(3)} className="btn-large">
                Next: Caregiver Details
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Caregiver Details */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Step 3: Primary Caregiver Contact</h4>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Caregiver Name</label>
              <input
                type="text"
                value={formData.caregiverName}
                onChange={e => setFormData({ ...formData, caregiverName: e.target.value })}
                placeholder="Sunita Das"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Caregiver Phone Number</label>
              <input
                type="text"
                value={formData.caregiverPhone}
                onChange={e => setFormData({ ...formData, caregiverPhone: e.target.value })}
                placeholder="+91 98640 12345"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '16px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <button onClick={() => setStep(2)} className="btn-large btn-secondary">
                Back
              </button>
              <button onClick={handleSave} className="btn-large btn-warm">
                <Check size={20} />
                <span>Complete Personalization</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
