import React, { useState } from 'react';
import { 
  X, 
  Sliders, 
  RotateCcw, 
  Check, 
  Info,
  Scale
} from 'lucide-react';

export default function WeightsModal({ 
  weights, 
  setWeights, 
  onClose, 
  onResetDefault 
}) {
  const [localWeights, setLocalWeights] = useState({
    semantic: Math.round(weights.semantic * 100),
    skills: Math.round(weights.skills * 100),
    academic: Math.round(weights.academic * 100),
    domain: Math.round(weights.domain * 100),
    location: Math.round(weights.location * 100)
  });

  const totalSum = localWeights.semantic + localWeights.skills + localWeights.academic + localWeights.domain + localWeights.location;

  const handleChange = (key, val) => {
    setLocalWeights(prev => ({
      ...prev,
      [key]: parseInt(val, 10)
    }));
  };

  const handleApply = () => {
    // Normalize to decimal fractions summing to 1.0
    const factor = totalSum > 0 ? 1 / totalSum : 1;
    setWeights({
      semantic: +(localWeights.semantic * factor).toFixed(3),
      skills: +(localWeights.skills * factor).toFixed(3),
      academic: +(localWeights.academic * factor).toFixed(3),
      domain: +(localWeights.domain * factor).toFixed(3),
      location: +(localWeights.location * factor).toFixed(3)
    });
    onClose();
  };

  const handleResetToStandard = () => {
    setLocalWeights({
      semantic: 35,
      skills: 25,
      academic: 15,
      domain: 15,
      location: 10
    });
    onResetDefault();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-window" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '540px' }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: 'var(--radius-md)', 
                backgroundColor: 'var(--bg-subtle)', 
                border: '1px solid var(--border-subtle)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--text-main)'
              }}
            >
              <Scale size={16} />
            </div>
            <div>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                Hybrid Scoring Weights Configuration
              </h2>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Customize weight distributions across the 5 evaluation dimensions
              </div>
            </div>
          </div>
          <button type="button" className="chip-remove-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div 
            style={{ 
              padding: '0.75rem 0.85rem', 
              backgroundColor: 'var(--bg-subtle)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '1.25rem',
              fontSize: '0.775rem',
              color: 'var(--text-body)'
            }}
          >
            <strong>Default Enterprise Production Specification:</strong>
            <br />
            Semantic Context (35%) + Tech Skills (25%) + Academic (15%) + Domain Interest (15%) + Location/Mode (10%) = 100%
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Semantic Context */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <span>1. Semantic Context Score (Sentence Transformer & Cosine)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{localWeights.semantic}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={localWeights.semantic}
                onChange={(e) => handleChange('semantic', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--primary-base)' }}
              />
            </div>

            {/* Exact & Related Skills */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <span>2. Exact & Related Skill Match (Ontology Overlap)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{localWeights.skills}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={localWeights.skills}
                onChange={(e) => handleChange('skills', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--primary-base)' }}
              />
            </div>

            {/* Academic Eligibility */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <span>3. Academic Eligibility (CGPA, Major, Grad Year)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{localWeights.academic}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="5"
                value={localWeights.academic}
                onChange={(e) => handleChange('academic', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--primary-base)' }}
              />
            </div>

            {/* Domain Interest Alignment */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <span>4. Domain Interest Alignment (Field Focus)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{localWeights.domain}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="5"
                value={localWeights.domain}
                onChange={(e) => handleChange('domain', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--primary-base)' }}
              />
            </div>

            {/* Location & Work-type */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <span>5. Location / Work-type Compatibility</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{localWeights.location}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={localWeights.location}
                onChange={(e) => handleChange('location', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--primary-base)' }}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
            <span>Total Weight Sum:</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: totalSum === 100 ? 'var(--success-text)' : 'var(--warning-text)' }}>
              {totalSum}% {totalSum !== 100 && '(Will auto-normalize on Apply)'}
            </span>
          </div>
        </div>

        <div className="modal-footer">
          <button 
            type="button" 
            className="btn btn-outline"
            onClick={handleResetToStandard}
          >
            <RotateCcw size={13} />
            <span>Reset to 35/25/15/15/10 Standard</span>
          </button>
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={handleApply}
          >
            <Check size={14} />
            <span>Apply Weights & Re-Rank</span>
          </button>
        </div>
      </div>
    </div>
  );
}
