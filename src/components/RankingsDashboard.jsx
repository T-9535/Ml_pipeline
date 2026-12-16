import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  AlertTriangle, 
  Check, 
  ArrowUpRight, 
  Building2, 
  MapPin, 
  Clock, 
  DollarSign, 
  BookOpen, 
  HelpCircle,
  Bookmark,
  Share2,
  ExternalLink
} from 'lucide-react';
import { ALL_DOMAINS } from '../data/internships';

export default function RankingsDashboard({ 
  rankedInternships, 
  studentProfile,
  onSelectJobForDetails,
  onSelectSkillForPath,
  onApplyJob,
  onNavigateToProfile
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('ALL');
  const [selectedWorkMode, setSelectedWorkMode] = useState('ALL');
  const [minScoreFilter, setMinScoreFilter] = useState(0);
  const [expandedBreakdowns, setExpandedBreakdowns] = useState({}); // { [jobId]: boolean }
  const [savedJobs, setSavedJobs] = useState(new Set());

  // Toggle accordion
  const toggleBreakdown = (jobId) => {
    setExpandedBreakdowns(prev => ({
      ...prev,
      [jobId]: !prev[jobId]
    }));
  };

  // Toggle bookmark
  const toggleSave = (jobId) => {
    setSavedJobs(prev => {
      const next = new Set(prev);
      if (next.has(jobId)) next.delete(jobId);
      else next.add(jobId);
      return next;
    });
  };

  // Filter and search
  const filteredRankings = rankedInternships.filter(item => {
    const job = item.job;
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDomain = selectedDomain === 'ALL' || (job.domains || []).includes(selectedDomain);
    const matchesMode = selectedWorkMode === 'ALL' || job.workMode === selectedWorkMode;
    const matchesScore = item.finalScore >= minScoreFilter;

    return matchesSearch && matchesDomain && matchesMode && matchesScore;
  });

  // Score tier class helper
  const getScoreTierClass = (score) => {
    if (score >= 80) return 'tier-high';
    if (score >= 65) return 'tier-good';
    if (score >= 50) return 'tier-moderate';
    return 'tier-low';
  };

  return (
    <section className="rankings-dashboard-container">
      {/* Page Header */}
      <div className="page-header-banner">
        <div>
          <h1 className="page-title">Ranked Internship Recommendations</h1>
          <p className="page-description">
            Evaluated against {studentProfile.name ? `${studentProfile.name}'s profile` : 'your profile'} using the hybrid multi-criteria scoring engine (Cosine text similarity, skills match, academic eligibility, domain fit, and work logistics).
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge badge-outline" style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem' }}>
            Showing <strong>{filteredRankings.length}</strong> of {rankedInternships.length} Opportunities
          </span>
        </div>
      </div>

      {/* Notice if no profile/resume has been provided yet */}
      {(!studentProfile.skills || studentProfile.skills.length === 0) && !studentProfile.fileName && (
        <div style={{
          marginBottom: '1.25rem',
          padding: '1rem 1.25rem',
          backgroundColor: 'var(--accent-blue-subtle)',
          border: '1px solid var(--accent-blue-border)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <div>
            <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.875rem' }}>
              💡 No Candidate Profile or Resume Uploaded Yet
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.775rem', marginTop: '0.2rem' }}>
              The internships below are currently showing baseline matching scores. Upload your resume or fill out your skills in Profile Setup to compute personalized compatibility rankings.
            </div>
          </div>
          {onNavigateToProfile && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onNavigateToProfile}
            >
              Go to Profile Setup →
            </button>
          )}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="filter-bar">
        <div className="filter-group">
          {/* Search Input */}
          <div className="search-input-box">
            <Search size={15} color="var(--text-muted)" />
            <input
              id="input-search-jobs"
              type="text"
              placeholder="Search role, company, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Domain Dropdown */}
          <select
            id="select-filter-domain"
            className="input-select"
            style={{ width: 'auto', minWidth: '180px' }}
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
          >
            <option value="ALL">All Tech Domains</option>
            {ALL_DOMAINS.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          {/* Work Mode Filter */}
          <select
            id="select-filter-workmode"
            className="input-select"
            style={{ width: 'auto' }}
            value={selectedWorkMode}
            onChange={(e) => setSelectedWorkMode(e.target.value)}
          >
            <option value="ALL">All Work Modes</option>
            <option value="Remote">Remote Only</option>
            <option value="Hybrid">Hybrid</option>
            <option value="In-Person">In-Person</option>
          </select>
        </div>

        {/* Score Threshold Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Min Score:</span>
          <input
            type="range"
            min="0"
            max="85"
            step="5"
            value={minScoreFilter}
            onChange={(e) => setMinScoreFilter(parseInt(e.target.value, 10))}
            style={{ accentColor: 'var(--primary-base)', width: '90px' }}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, minWidth: '32px' }}>
            {minScoreFilter}%
          </span>
          {minScoreFilter > 0 && (
            <button
              className="btn btn-subtle btn-sm"
              onClick={() => setMinScoreFilter(0)}
              style={{ padding: '0.15rem 0.4rem', fontSize: '0.7rem' }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Internships List */}
      {filteredRankings.length === 0 ? (
        <div className="card" style={{ padding: '3.5rem 1.5rem', textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            <AlertTriangle size={36} style={{ margin: '0 auto', opacity: 0.6 }} />
          </div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}>
            No matching internships found
          </h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', maxWidth: '400px', margin: '0.4rem auto 1.25rem' }}>
            Try lowering your minimum match score filter, clearing search keywords, or selecting "All Tech Domains".
          </p>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedDomain('ALL');
              setSelectedWorkMode('ALL');
              setMinScoreFilter(0);
            }}
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="internships-list" id="ranked-internships-list">
          {filteredRankings.map((rankedItem, index) => {
            const { job, finalScore, subScores, explainableReasons, skillGaps } = rankedItem;
            const isExpanded = !!expandedBreakdowns[job.id];
            const isSaved = savedJobs.has(job.id);

            return (
              <article key={job.id} className="internship-card" id={`job-card-${job.id}`}>
                <div className="internship-card-main">
                  {/* Job Header */}
                  <div className="job-header-row">
                    <div className="job-meta-left">
                      <div className="company-avatar">
                        {job.companyLogoText || job.company.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="job-title-group">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                            #{index + 1}
                          </span>
                          <h3>{job.title}</h3>
                        </div>
                        <div className="company-subhead">
                          <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{job.company}</span>
                          <span>•</span>
                          <span>{job.department}</span>
                        </div>
                      </div>
                    </div>

                    {/* Final Match Percentage Score Pill */}
                    <div className={`match-score-pill ${getScoreTierClass(finalScore)}`} id={`score-pill-${job.id}`}>
                      <Sparkles size={14} />
                      <span>{finalScore}% Compatibility</span>
                    </div>
                  </div>

                  {/* Metadata Badges */}
                  <div className="badges-row">
                    <span className="badge">
                      <MapPin size={12} />
                      {job.location}
                    </span>
                    <span className="badge">
                      <Building2 size={12} />
                      {job.workMode}
                    </span>
                    <span className="badge">
                      <DollarSign size={12} />
                      {job.stipend}
                    </span>
                    <span className="badge">
                      <Clock size={12} />
                      {job.duration}
                    </span>
                    <span className="badge badge-outline">
                      Min CGPA: {Number(job.minCgpa).toFixed(2)}
                    </span>
                    {(job.domains || []).slice(0, 2).map(d => (
                      <span key={d} className="badge badge-outline" style={{ color: 'var(--accent-blue)' }}>
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Explainable AI: Why Matched */}
                  <div className="xai-matched-section">
                    <div className="xai-header">
                      <Sparkles size={14} color="var(--primary-base)" />
                      <span>Why this role matches:</span>
                    </div>
                    <ul className="xai-bullets">
                      {explainableReasons.map((reason, rIdx) => (
                        <li key={rIdx} className="xai-bullet-item">
                          <span className="bullet-dot" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skill Gap Analysis Tags */}
                  {skillGaps.length > 0 && (
                    <div className="skill-gaps-section">
                      <div className="skill-gaps-header">
                        <AlertTriangle size={13} color="var(--warning-text)" />
                        <span>Skill Gap Diagnostics ({skillGaps.filter(g => g.isCritical).length} Missing Core Requirements):</span>
                      </div>
                      <div className="gaps-tags-row">
                        {skillGaps.map(gap => (
                          <div 
                            key={gap.skill} 
                            className={`gap-pill ${gap.isCritical ? 'critical' : 'recommended'}`}
                          >
                            <span>
                              {gap.isCritical ? 'Required:' : 'Preferred:'} <strong>{gap.skill}</strong>
                            </span>
                            <span>•</span>
                            <button
                              type="button"
                              className="learning-path-btn"
                              onClick={() => onSelectSkillForPath(gap, job)}
                              title={`View ${gap.course}`}
                            >
                              Upskilling Path ({gap.estHours}) →
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Score Breakdown Accordion Panel */}
                {isExpanded && (
                  <div className="score-breakdown-panel" id={`score-breakdown-${job.id}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Multi-Criteria Hybrid Scoring Breakdown
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Formula: Composite = Σ (Sub-score × Weight)
                      </span>
                    </div>

                    <div className="breakdown-grid">
                      {/* Semantic Context (35%) */}
                      <div className="breakdown-item">
                        <div className="breakdown-title-row">
                          <span>1. Semantic Context</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {subScores.semantic.weighted}% / {subScores.semantic.weight}%
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: '5px' }}>
                          <div className="progress-fill" style={{ width: `${subScores.semantic.score}%` }} />
                        </div>
                        <div className="breakdown-subtext">
                          <span>Cosine Similarity</span>
                          <span style={{ fontWeight: 600 }}>{subScores.semantic.score}% raw</span>
                        </div>
                      </div>

                      {/* Technical Skills (25%) */}
                      <div className="breakdown-item">
                        <div className="breakdown-title-row">
                          <span>2. Tech Skills</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {subScores.skills.weighted}% / {subScores.skills.weight}%
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: '5px' }}>
                          <div className="progress-fill" style={{ width: `${subScores.skills.score}%` }} />
                        </div>
                        <div className="breakdown-subtext">
                          <span>Required/Related overlap</span>
                          <span style={{ fontWeight: 600 }}>{subScores.skills.score}% raw</span>
                        </div>
                      </div>

                      {/* Academic Eligibility (15%) */}
                      <div className="breakdown-item">
                        <div className="breakdown-title-row">
                          <span>3. Academic Fit</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {subScores.academic.weighted}% / {subScores.academic.weight}%
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: '5px' }}>
                          <div className="progress-fill" style={{ width: `${subScores.academic.score}%` }} />
                        </div>
                        <div className="breakdown-subtext">
                          <span>CGPA & Major fit</span>
                          <span style={{ fontWeight: 600 }}>{subScores.academic.score}% raw</span>
                        </div>
                      </div>

                      {/* Domain Alignment (15%) */}
                      <div className="breakdown-item">
                        <div className="breakdown-title-row">
                          <span>4. Domain Interest</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {subScores.domain.weighted}% / {subScores.domain.weight}%
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: '5px' }}>
                          <div className="progress-fill" style={{ width: `${subScores.domain.score}%` }} />
                        </div>
                        <div className="breakdown-subtext">
                          <span>Field synergy</span>
                          <span style={{ fontWeight: 600 }}>{subScores.domain.score}% raw</span>
                        </div>
                      </div>

                      {/* Location / Work-type (10%) */}
                      <div className="breakdown-item">
                        <div className="breakdown-title-row">
                          <span>5. Work Mode & City</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {subScores.location.weighted}% / {subScores.location.weight}%
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: '5px' }}>
                          <div className="progress-fill" style={{ width: `${subScores.location.score}%` }} />
                        </div>
                        <div className="breakdown-subtext">
                          <span>Remote & City match</span>
                          <span style={{ fontWeight: 600 }}>{subScores.location.score}% raw</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Action Footer */}
                <div className="card-actions-bar">
                  <button
                    type="button"
                    className="btn btn-subtle btn-sm"
                    onClick={() => toggleBreakdown(job.id)}
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp size={14} />
                        <span>Hide Score Breakdown</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={14} />
                        <span>View Score Breakdown (5 Sub-Scores)</span>
                      </>
                    )}
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => toggleSave(job.id)}
                      title="Bookmark listing"
                    >
                      <Bookmark size={13} fill={isSaved ? "currentColor" : "none"} />
                      <span>{isSaved ? "Saved" : "Save"}</span>
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onSelectJobForDetails(job)}
                    >
                      <span>Role Specs</span>
                      <ExternalLink size={13} />
                    </button>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onApplyJob(job, finalScore)}
                    >
                      <span>Apply Now</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
