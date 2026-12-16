import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle,
  GraduationCap,
  MapPin
} from 'lucide-react';

export default function ReportModal({ studentProfile, rankedInternships, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  const topMatches = rankedInternships.slice(0, 3);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-window" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '720px' }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="brand-icon-box" style={{ width: '30px', height: '30px' }}>
              <Sparkles size={16} />
            </div>
            <div>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                Candidate Compatibility & Ranking Diagnostic Dossier
              </h2>
              <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                System-Generated Evaluation • InternFit Career Portal
              </div>
            </div>
          </div>
          <button type="button" className="chip-remove-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ fontSize: '0.825rem' }}>
          {/* Candidate Profile Header Box */}
          <div 
            style={{ 
              padding: '1rem', 
              backgroundColor: 'var(--bg-subtle)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {studentProfile.name}
                </h3>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.15rem' }}>
                  {studentProfile.major} • {studentProfile.institution || 'University Student'}
                </div>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                <span className="badge" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  CGPA: {Number(studentProfile.cgpa).toFixed(2)}
                </span>
                <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Grad Class: {studentProfile.gradYear}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {studentProfile.skills.map(s => (
                <span key={s} className="skill-chip" style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Top-Ranked Matches Summary */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Executive Ranking Summary (Top 3 Recommendations)
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {topMatches.map((item, idx) => (
                <div 
                  key={item.job.id}
                  style={{
                    padding: '0.85rem',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-card)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.85rem' }}>
                        #{idx + 1} {item.job.title} — {item.job.company}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {item.job.location} ({item.job.workMode}) • {item.job.stipend}
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', fontFamily: 'var(--font-mono)', color: 'var(--success-text)' }}>
                      {item.finalScore}%
                    </div>
                  </div>

                  <div style={{ marginTop: '0.45rem', fontSize: '0.75rem', color: 'var(--text-body)' }}>
                    {item.explainableReasons[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Upskilling Directive */}
          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Strategic Competency Gaps Identified
            </h4>
            <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Bridging the following high-frequency skills will optimize candidate competitiveness across frontier and enterprise tier postings:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {topMatches.flatMap(m => m.skillGaps.filter(g => g.isCritical)).slice(0, 5).map((gap, i) => (
                <span key={i} className="gap-pill critical" style={{ fontSize: '0.725rem' }}>
                  {gap.skill} ({gap.course})
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
          <button type="button" className="btn btn-primary" onClick={handlePrint}>
            <Printer size={14} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
