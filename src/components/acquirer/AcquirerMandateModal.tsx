import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, Sliders, Check, RotateCcw, ShieldCheck, DollarSign, Target } from 'lucide-react';
import { useDealflow } from '../../context/DealflowContext';
import { ACQUIRER_PRESETS } from '../../data/acquirerProfile';
import { AcquirerProfile, Sector } from '../../types/mna';

const ALL_SECTORS: Sector[] = [
  'Enterprise AI',
  'Cybersecurity',
  'FinTech & Payments',
  'HealthTech & Bio',
  'Supply Chain & Logistics',
  'CleanTech & Energy',
  'DevOps & Cloud Infra',
];

export const AcquirerMandateModal: React.FC = () => {
  const { acquirer, setAcquirer, resetAcquirer, isAcquirerModalOpen, setIsAcquirerModalOpen } = useDealflow();

  const [formData, setFormData] = useState<AcquirerProfile>(acquirer);
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | 'custom'>(() => {
    const idx = ACQUIRER_PRESETS.findIndex((p) => p.name === acquirer.name);
    return idx >= 0 ? idx : 'custom';
  });

  React.useEffect(() => {
    if (isAcquirerModalOpen) {
      setFormData(acquirer);
      const idx = ACQUIRER_PRESETS.findIndex((p) => p.name === acquirer.name);
      setSelectedPresetIndex(idx >= 0 ? idx : 'custom');
    }
  }, [isAcquirerModalOpen, acquirer]);

  if (!isAcquirerModalOpen) return null;

  const handleSelectPreset = (preset: AcquirerProfile, index: number) => {
    setSelectedPresetIndex(index);
    setFormData({ ...preset });
  };

  const handleToggleSector = (sector: Sector) => {
    const sectors = formData.targetSectors.includes(sector)
      ? formData.targetSectors.filter((s) => s !== sector)
      : [...formData.targetSectors, sector];
    setFormData({ ...formData, targetSectors: sectors });
    setSelectedPresetIndex('custom');
  };

  const handleInputChange = (field: keyof AcquirerProfile, value: any) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'name' && (prev.shortCode === 'APEX' || prev.shortCode === prev.name.trim().slice(0, 5).toUpperCase())) {
        next.shortCode = (value as string).trim().slice(0, 5).toUpperCase() || 'CUSTOM';
      }
      return next;
    });
    setSelectedPresetIndex('custom');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setAcquirer(formData);
    setIsAcquirerModalOpen(false);
  };

  const handleReset = () => {
    resetAcquirer();
    const defaultPreset = ACQUIRER_PRESETS[0];
    setFormData(defaultPreset);
    setSelectedPresetIndex(0);
  };

  const totalPowder = (formData.cashAndEquivalentsM || 0) + (formData.creditFacilityAvailableM || 0);

  return (
    <AnimatePresence>
      <div
        className="modal-overlay"
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 7, 15, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: 16,
        }}
        onClick={() => setIsAcquirerModalOpen(false)}
      >
        <motion.div
          className="modal-surface"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'var(--surface-primary, #0c1021)',
            border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
            borderRadius: 16,
            width: '100%',
            maxWidth: 760,
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.65)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '20px 24px',
              borderBottom: '1px solid var(--border-subtle, rgba(255,255,255,0.1))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'rgba(99, 102, 241, 0.15)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent, #6366f1)',
                }}
              >
                <Building2 size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 650, margin: 0, color: '#fff' }}>
                  Acquirer Mandate &amp; Buyer Profile
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted, #94a3b8)', margin: '2px 0 0' }}>
                  The buying entity &amp; balance sheet through which you are evaluating M&amp;A deals
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAcquirerModalOpen(false)}
              className="round-btn"
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} />
            </button>
          </div>

          <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-soft, #e2e8f0)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Select Acquirer Archetype / Mandate:
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)' }}>
                  {ACQUIRER_PRESETS.length} benchmark profiles
                </span>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 10,
                }}
              >
                {ACQUIRER_PRESETS.map((p, idx) => {
                  const isSelected = selectedPresetIndex === idx;
                  const powder = p.cashAndEquivalentsM + p.creditFacilityAvailableM;
                  return (
                    <button
                      key={p.shortCode}
                      type="button"
                      onClick={() => handleSelectPreset(p, idx)}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 10,
                        background: isSelected ? 'rgba(99, 102, 241, 0.16)' : 'rgba(255, 255, 255, 0.03)',
                        border: isSelected ? '1.5px solid var(--accent, #6366f1)' : '1px solid var(--border-subtle, rgba(255,255,255,0.08))',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 6,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: isSelected ? 'var(--accent, #6366f1)' : 'rgba(255,255,255,0.08)', color: '#fff' }}>
                          {p.shortCode}
                        </span>
                        {isSelected && <Check size={14} style={{ color: 'var(--accent, #6366f1)' }} />}
                      </div>
                      <div style={{ fontWeight: 650, fontSize: '0.86rem', color: '#fff', lineHeight: 1.3 }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted, #94a3b8)', display: 'flex', gap: 10, marginTop: 2 }}>
                        <span>Rev: ${p.annualRevenueM}M</span>
                        <span>•</span>
                        <span>Powder: ${powder}M</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle, rgba(255,255,255,0.08))', paddingTop: 16 }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-soft, #e2e8f0)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Acquirer Balance Sheet &amp; Parameters
                </span>
                {selectedPresetIndex === 'custom' && (
                  <span style={{ fontSize: '0.72rem', color: 'var(--amber, #f59e0b)', fontWeight: 600 }}>
                    Custom Config Active
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Acquirer Legal / Fund Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Ticker / Short Code
                  </label>
                  <input
                    type="text"
                    value={formData.shortCode}
                    onChange={(e) => handleInputChange('shortCode', e.target.value.toUpperCase())}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Annual Revenue ($M)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formData.annualRevenueM}
                    onChange={(e) => handleInputChange('annualRevenueM', parseFloat(e.target.value) || 0)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    EBITDA Margin (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.ebitdaMargin}
                    onChange={(e) => handleInputChange('ebitdaMargin', parseFloat(e.target.value) || 0)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Cash &amp; Equivalents ($M)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formData.cashAndEquivalentsM}
                    onChange={(e) => handleInputChange('cashAndEquivalentsM', parseFloat(e.target.value) || 0)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Committed Credit Line ($M)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formData.creditFacilityAvailableM}
                    onChange={(e) => handleInputChange('creditFacilityAvailableM', parseFloat(e.target.value) || 0)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Market Capitalization ($M)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formData.marketCapM}
                    onChange={(e) => handleInputChange('marketCapM', parseFloat(e.target.value) || 0)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                    Max Debt / EBITDA Leverage Limit
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.maxLeverageMultiple}
                    onChange={(e) => handleInputChange('maxLeverageMultiple', parseFloat(e.target.value) || 0)}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: 8,
                  padding: '10px 14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#10b981', fontWeight: 600 }}>
                  <DollarSign size={16} /> Total Deployable M&amp;A Firepower (Cash + Credit)
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', fontFamily: 'monospace' }}>
                  ${totalPowder.toLocaleString()}M
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 4 }}>
                  Strategic Acquisition Mandate &amp; Investment Criteria
                </label>
                <textarea
                  rows={3}
                  value={formData.strategicMandate}
                  onChange={(e) => handleInputChange('strategicMandate', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border-subtle, rgba(255,255,255,0.12))',
                    borderRadius: 8,
                    color: '#fff',
                    fontSize: '0.85rem',
                    lineHeight: 1.5,
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted, #94a3b8)', marginBottom: 6 }}>
                  Target Sectors Mandate
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {ALL_SECTORS.map((sector) => {
                    const active = formData.targetSectors.includes(sector);
                    return (
                      <button
                        type="button"
                        key={sector}
                        onClick={() => handleToggleSector(sector)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          background: active ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                          border: active ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                          color: active ? '#c7d2fe' : 'var(--text-muted, #94a3b8)',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {sector}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: 12,
                  borderTop: '1px solid var(--border-subtle, rgba(255,255,255,0.08))',
                }}
              >
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-ghost"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.8rem',
                    color: 'var(--text-muted, #94a3b8)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <RotateCcw size={13} /> Reset to Default (Apex)
                </button>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => setIsAcquirerModalOpen(false)}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.85rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ fontSize: '0.85rem' }}
                  >
                    Apply &amp; Save Mandate
                  </button>
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
