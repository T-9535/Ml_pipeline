import React from 'react';
import { 
  X, 
  Building2, 
  MapPin, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight,
  GraduationCap
} from 'lucide-react';

export default function JobModal({ job, onClose, onApply }) {
  if (!job) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-window" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px' }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="company-avatar" style={{ width: '36px', height: '36px', fontSize: '0.8rem' }}>
              {job.companyLogoText || job.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                {job.title}
              </h2>
              <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                {job.company} • {job.department}
              </div>
            </div>
          </div>
          <button 
            type="button" 
            className="chip-remove-btn" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Key Quick Specs */}
          <div className="badges-row" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
            <span className="badge">
              <MapPin size={12} />
              {job.location} ({job.workMode})
            </span>
            <span className="badge">
              <DollarSign size={12} />
              {job.stipend}
            </span>
            <span className="badge">
              <Clock size={12} />
              {job.duration}
            </span>
            <span className="badge">
              <GraduationCap size={12} />
              Min CGPA: {Number(job.minCgpa).toFixed(2)}
            </span>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Role Overview & Semantic Context
            </h4>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
              {job.description}
            </p>
          </div>

          {/* Key Responsibilities */}
          {job.keyResponsibilities && (
            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Core Responsibilities
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {job.keyResponsibilities.map((resp, idx) => (
                  <li key={idx} style={{ fontSize: '0.8rem', color: 'var(--text-body)', display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                    <CheckCircle2 size={14} color="var(--accent-blue)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills Required & Preferred */}
          <div>
            <h4 style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Technical Requirements
            </h4>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Required: </span>
              <div className="chips-group" style={{ display: 'inline-flex', marginTop: '0.2rem' }}>
                {job.requiredSkills.map(s => (
                  <span key={s} className="skill-chip" style={{ fontSize: '0.725rem' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            {job.preferredSkills && (
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Preferred / Bonus: </span>
                <div className="chips-group" style={{ display: 'inline-flex', marginTop: '0.2rem' }}>
                  {job.preferredSkills.map(s => (
                    <span key={s} className="skill-chip" style={{ fontSize: '0.725rem', backgroundColor: 'var(--bg-app)' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={() => {
              onApply(job);
              onClose();
            }}
          >
            <span>Apply to {job.company}</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
