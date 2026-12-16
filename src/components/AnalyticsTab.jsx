import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle, 
  Target, 
  ArrowRight, 
  BookOpen, 
  Download, 
  Layers, 
  Award,
  Zap
} from 'lucide-react';

export default function AnalyticsTab({ 
  rankedInternships, 
  studentProfile,
  onSelectSkillForPath,
  onExportReport
}) {
  // Compute aggregate statistics
  const totalJobs = rankedInternships.length || 1;
  const avgMatchScore = Math.round(
    rankedInternships.reduce((acc, curr) => acc + curr.finalScore, 0) / totalJobs
  );

  const topTierCount = rankedInternships.filter(r => r.finalScore >= 80).length;
  const goodTierCount = rankedInternships.filter(r => r.finalScore >= 65 && r.finalScore < 80).length;
  
  const eligibleCount = rankedInternships.filter(r => r.metrics.academic.cgpaStatus === "ELIGIBLE").length;

  // Aggregate missing skills across ALL jobs to find highest ROI learning opportunities
  const missingSkillFrequency = {};
  rankedInternships.forEach(item => {
    item.metrics.skill.missingRequired.forEach(skill => {
      if (!missingSkillFrequency[skill]) {
        const pathInfo = item.job.learningPaths?.[skill] || {
          course: `${skill} Applied Fundamentals`,
          estHours: "16 hrs",
          level: "Essential"
        };
        missingSkillFrequency[skill] = {
          count: 0,
          roles: [],
          ...pathInfo
        };
      }
      missingSkillFrequency[skill].count += 1;
      missingSkillFrequency[skill].roles.push(item.job.company);
    });
  });

  const sortedMissingSkills = Object.entries(missingSkillFrequency)
    .map(([skill, data]) => ({ skill, ...data }))
    .sort((a, b) => b.count - a.count);

  // Compute average sub-scores across the 5 hybrid criteria
  const avgSubScores = {
    // Weighted points out of their specific weight percentage
    semantic: +(rankedInternships.reduce((acc, curr) => acc + curr.subScores.semantic.weighted, 0) / totalJobs).toFixed(1),
    skills: +(rankedInternships.reduce((acc, curr) => acc + curr.subScores.skills.weighted, 0) / totalJobs).toFixed(1),
    academic: +(rankedInternships.reduce((acc, curr) => acc + curr.subScores.academic.weighted, 0) / totalJobs).toFixed(1),
    domain: +(rankedInternships.reduce((acc, curr) => acc + curr.subScores.domain.weighted, 0) / totalJobs).toFixed(1),
    location: +(rankedInternships.reduce((acc, curr) => acc + curr.subScores.location.weighted, 0) / totalJobs).toFixed(1),
    // Raw percentage scores (0-100%) for progress bar fill proportion
    rawSemantic: Math.round(rankedInternships.reduce((acc, curr) => acc + curr.subScores.semantic.score, 0) / totalJobs),
    rawSkills: Math.round(rankedInternships.reduce((acc, curr) => acc + curr.subScores.skills.score, 0) / totalJobs),
    rawAcademic: Math.round(rankedInternships.reduce((acc, curr) => acc + curr.subScores.academic.score, 0) / totalJobs),
    rawDomain: Math.round(rankedInternships.reduce((acc, curr) => acc + curr.subScores.domain.score, 0) / totalJobs),
    rawLocation: Math.round(rankedInternships.reduce((acc, curr) => acc + curr.subScores.location.score, 0) / totalJobs),
    // Particular max percentage weights
    weightSemantic: rankedInternships[0]?.subScores.semantic.weight || 35,
    weightSkills: rankedInternships[0]?.subScores.skills.weight || 25,
    weightAcademic: rankedInternships[0]?.subScores.academic.weight || 15,
    weightDomain: rankedInternships[0]?.subScores.domain.weight || 15,
    weightLocation: rankedInternships[0]?.subScores.location.weight || 10,
  };

  return (
    <section className="analytics-tab-container">
      {/* Page Header */}
      <div className="page-header-banner">
        <div>
          <h1 className="page-title">Market Readiness & Aggregate Skill Gap Analytics</h1>
          <p className="page-description">
            Macro-level diagnostic benchmarking candidate skills against active industry demand curves across all {rankedInternships.length} evaluated roles.
          </p>
        </div>

        <button 
          id="btn-export-fit-report"
          className="btn btn-primary"
          onClick={onExportReport}
        >
          <Download size={14} />
          <span>Export Candidate Fit Report</span>
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="analytics-hero-grid">
        <div className="metric-stat-card">
          <div className="metric-stat-label">Market Compatibility Index</div>
          <div className="metric-stat-value">{avgMatchScore}%</div>
          <div className="metric-stat-sub">Across {totalJobs} evaluated postings</div>
        </div>

        <div className="metric-stat-card">
          <div className="metric-stat-label">High-Fit Opportunities (≥80%)</div>
          <div className="metric-stat-value" style={{ color: 'var(--success-text)' }}>
            {topTierCount} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {totalJobs}</span>
          </div>
          <div className="metric-stat-sub">{goodTierCount} additional good-tier (65–79%)</div>
        </div>

        <div className="metric-stat-card">
          <div className="metric-stat-label">Academic Benchmark Fit</div>
          <div className="metric-stat-value" style={{ color: 'var(--accent-blue)' }}>
            {eligibleCount} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {totalJobs}</span>
          </div>
          <div className="metric-stat-sub">CGPA {studentProfile.cgpa} vs role thresholds</div>
        </div>

        <div className="metric-stat-card">
          <div className="metric-stat-label">High-Yield Skill Gaps</div>
          <div className="metric-stat-value" style={{ color: 'var(--warning-text)' }}>
            {sortedMissingSkills.length}
          </div>
          <div className="metric-stat-sub">Curated upskilling pathways</div>
        </div>
      </div>

      {/* 5-Criteria Hybrid Dimension Performance */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-header">
          <h2 className="card-title">
            <Layers size={16} />
            Candidate Competency Profile by Hybrid Scoring Dimension
          </h2>
          <span className="badge">Mean Sub-scores</span>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
            {/* Semantic Context */}
            <div style={{ padding: '0.9rem', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                1. Semantic Context
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.45rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-base)', fontFamily: 'var(--font-mono)' }}>
                  {avgSubScores.semantic}%
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  out of {avgSubScores.weightSemantic}%
                </span>
              </div>
              <div className="progress-track" style={{ height: '5px' }}>
                <div className="progress-fill" style={{ width: `${avgSubScores.rawSemantic}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>Cosine similarity</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{avgSubScores.rawSemantic}% raw</span>
              </div>
            </div>

            {/* Technical Skills */}
            <div style={{ padding: '0.9rem', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                2. Technical Skills
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.45rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-base)', fontFamily: 'var(--font-mono)' }}>
                  {avgSubScores.skills}%
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  out of {avgSubScores.weightSkills}%
                </span>
              </div>
              <div className="progress-track" style={{ height: '5px' }}>
                <div className="progress-fill" style={{ width: `${avgSubScores.rawSkills}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>Stack match</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{avgSubScores.rawSkills}% raw</span>
              </div>
            </div>

            {/* Academic Eligibility */}
            <div style={{ padding: '0.9rem', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                3. Academic Fit
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.45rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-base)', fontFamily: 'var(--font-mono)' }}>
                  {avgSubScores.academic}%
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  out of {avgSubScores.weightAcademic}%
                </span>
              </div>
              <div className="progress-track" style={{ height: '5px' }}>
                <div className="progress-fill" style={{ width: `${avgSubScores.rawAcademic}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>GPA & major</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{avgSubScores.rawAcademic}% raw</span>
              </div>
            </div>

            {/* Domain Interest */}
            <div style={{ padding: '0.9rem', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                4. Domain Interest
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.45rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-base)', fontFamily: 'var(--font-mono)' }}>
                  {avgSubScores.domain}%
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  out of {avgSubScores.weightDomain}%
                </span>
              </div>
              <div className="progress-track" style={{ height: '5px' }}>
                <div className="progress-fill" style={{ width: `${avgSubScores.rawDomain}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>Field synergy</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{avgSubScores.rawDomain}% raw</span>
              </div>
            </div>

            {/* Location / Work Mode */}
            <div style={{ padding: '0.9rem', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                5. Logistics Fit
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.45rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-base)', fontFamily: 'var(--font-mono)' }}>
                  {avgSubScores.location}%
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  out of {avgSubScores.weightLocation}%
                </span>
              </div>
              <div className="progress-track" style={{ height: '5px' }}>
                <div className="progress-fill" style={{ width: `${avgSubScores.rawLocation}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>Mode & city</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{avgSubScores.rawLocation}% raw</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Most In-Demand Missing Skills Matrix */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Target size={16} />
              Highest-ROI Skill Additions
            </h2>
            <span className="badge">Ranked by Market Unlock</span>
          </div>

          <div className="card-body" style={{ padding: 0 }}>
            {sortedMissingSkills.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <CheckCircle size={32} color="var(--success-text)" style={{ margin: '0 auto 0.5rem' }} />
                <p>Outstanding! Candidate profile covers 100% of required technical skills across listings.</p>
              </div>
            ) : (
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Missing Skill</th>
                    <th>Unlocks</th>
                    <th>Recommended Course Pathway</th>
                    <th>Est. Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMissingSkills.slice(0, 7).map(item => (
                    <tr key={item.skill}>
                      <td>
                        <span className="gap-pill critical" style={{ fontSize: '0.75rem' }}>
                          {item.skill}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                          +{item.count} {item.count === 1 ? 'Role' : 'Roles'}
                        </span>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          {item.roles.slice(0, 2).join(', ')}
                        </div>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="learning-path-btn"
                          style={{ textAlign: 'left', fontWeight: 500 }}
                          onClick={() => onSelectSkillForPath(item, null)}
                        >
                          {item.course}
                        </button>
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                        {item.estHours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="card-footer" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Tip: Completing the top 2 missing skills typically boosts overall compatibility by 12–18 percentage points.
          </div>
        </div>

        {/* Personalized Strategic Upskilling Roadmap */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Zap size={16} />
              Personalized 4-Week Upskilling Roadmap
            </h2>
            <span className="badge">Career Advisory</span>
          </div>

          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Sprint 1 */}
              <div style={{ borderLeft: '3px solid var(--accent-blue)', paddingLeft: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Sprint 1: Core Competency Bridge
                  </span>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>Weeks 1–2</span>
                </div>
                <p style={{ fontSize: '0.775rem', color: 'var(--text-body)', marginTop: '0.25rem' }}>
                  Target top missing requirement from candidate's #1 matching role.
                </p>
                <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Recommended: <strong>{sortedMissingSkills[0]?.course || "Distributed Systems & Cloud Principles"}</strong> ({sortedMissingSkills[0]?.estHours || "16 hrs"})
                </div>
              </div>

              {/* Sprint 2 */}
              <div style={{ borderLeft: '3px solid var(--primary-base)', paddingLeft: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Sprint 2: Applied Hands-On Artifact
                  </span>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>Weeks 3–4</span>
                </div>
                <p style={{ fontSize: '0.775rem', color: 'var(--text-body)', marginTop: '0.25rem' }}>
                  Implement a public GitHub proof-of-concept project demonstrating the new skill with CI/CD and unit tests.
                </p>
                <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Deliverable: End-to-end containerized microservice or benchmarking repository to include on resume.
                </div>
              </div>

              {/* Application Strategy */}
              <div style={{ borderLeft: '3px solid var(--success-text)', paddingLeft: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Sprint 3: High-Match Early Application Phase
                  </span>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>Concurrent</span>
                </div>
                <p style={{ fontSize: '0.775rem', color: 'var(--text-body)', marginTop: '0.25rem' }}>
                  Immediately submit applications to the {topTierCount} listings with ≥80% compatibility while ramping up missing skills.
                </p>
              </div>
            </div>
          </div>

          <div className="card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Candidate: <strong>{studentProfile.name || 'Your Profile'}</strong> {studentProfile.major ? `(${studentProfile.major})` : ''}
            </span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onExportReport}
            >
              Print Roadmap
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
