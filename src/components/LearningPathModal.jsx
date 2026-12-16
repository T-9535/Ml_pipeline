import React from 'react';
import { 
  X, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  ExternalLink, 
  Award,
  Plus
} from 'lucide-react';

export default function LearningPathModal({ gapInfo, job, onClose, onAddSkillToProfile }) {
  if (!gapInfo) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-window" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px' }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{ 
                width: '34px', 
                height: '34px', 
                borderRadius: 'var(--radius-md)', 
                backgroundColor: 'var(--warning-bg)', 
                border: '1px solid var(--warning-border)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--warning-text)'
              }}
            >
              <BookOpen size={16} />
            </div>
            <div>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                Targeted Learning Pathway: {gapInfo.skill}
              </h2>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {job ? `Required by ${job.company} (${job.title})` : 'High-impact market competency'}
              </div>
            </div>
          </div>
          <button type="button" className="chip-remove-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Pathway Highlights */}
          <div 
            style={{ 
              padding: '1rem', 
              backgroundColor: 'var(--bg-subtle)', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-subtle)',
              marginBottom: '1.25rem'
            }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.04em' }}>
              Curated Curriculum & Provider
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', marginTop: '0.2rem' }}>
              {gapInfo.course}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', fontSize: '0.775rem', color: 'var(--text-body)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={13} color="var(--text-muted)" />
                Est. Duration: <strong>{gapInfo.estHours}</strong>
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Award size={13} color="var(--text-muted)" />
                Level: <strong>{gapInfo.level || 'Intermediate Production'}</strong>
              </span>
            </div>
          </div>

          {/* Key Milestones & Learning Objectives */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.5rem' }}>
              Key Milestones to Complete
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <li style={{ fontSize: '0.8rem', color: 'var(--text-body)', display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                <CheckCircle2 size={14} color="var(--accent-blue)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                <span>Foundational architectural syntax, runtime semantics, and core design patterns for {gapInfo.skill}.</span>
              </li>
              <li style={{ fontSize: '0.8rem', color: 'var(--text-body)', display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                <CheckCircle2 size={14} color="var(--accent-blue)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                <span>Hands-on implementation of production-grade lab exercises replicating enterprise workflows.</span>
              </li>
              <li style={{ fontSize: '0.8rem', color: 'var(--text-body)', display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                <CheckCircle2 size={14} color="var(--accent-blue)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                <span>Publishing a functional repository showcase with unit test suites to attach to technical portfolio.</span>
              </li>
            </ul>
          </div>

          <div style={{ padding: '0.75rem 0.85rem', backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)', borderRadius: 'var(--radius-md)', fontSize: '0.775rem', color: 'var(--success-text)' }}>
            <strong>Compatibility Impact:</strong> Adding <strong>{gapInfo.skill}</strong> will increase direct skill match by up to +16% and lift total compatibility for related roles.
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
              onAddSkillToProfile(gapInfo.skill);
              onClose();
            }}
          >
            <Plus size={14} />
            <span>Mark as Acquired (+ Add to Profile)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
