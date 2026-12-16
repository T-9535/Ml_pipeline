import React, { useMemo, useState } from 'react';
import { BriefcaseBusiness, Building2, ExternalLink, Sparkles } from 'lucide-react';
import { ALL_DOMAINS } from '../data/internships';
import { rankInternships } from '../utils/rankingEngine';

const COMPANY_CAREERS_PAGES = {
  Anthropic: 'https://www.anthropic.com/careers',
  Stripe: 'https://stripe.com/jobs',
  Snowflake: 'https://careers.snowflake.com/',
  Tesla: 'https://www.tesla.com/careers',
  Datadog: 'https://careers.datadoghq.com/',
  'Citadel Securities': 'https://www.citadelsecurities.com/careers/',
  Figma: 'https://www.figma.com/careers/',
  'Palantir Technologies': 'https://www.palantir.com/careers/'
};

export default function CompanyExplorerTab({ studentProfile, internships, scoringWeights }) {
  const fields = useMemo(
    () => [...new Set([...ALL_DOMAINS, ...internships.flatMap(job => job.domains || [])])].sort(),
    [internships]
  );
  const [selectedField, setSelectedField] = useState(
    () => studentProfile.domains?.find(domain => fields.includes(domain)) || ''
  );
  const getScoreTierClass = (score) => {
    if (score >= 80) return 'tier-high';
    if (score >= 65) return 'tier-good';
    if (score >= 50) return 'tier-moderate';
    return 'tier-low';
  };

  const companies = useMemo(() => {
    if (!selectedField) return [];

    const rankedRoles = rankInternships(studentProfile, internships, scoringWeights)
      .filter(item => item.job.domains?.includes(selectedField));
    const grouped = new Map();

    rankedRoles.forEach(item => {
      const current = grouped.get(item.job.company) || {
        company: item.job.company,
        roles: [],
        bestScore: item.finalScore
      };
      current.roles.push(item.job);
      current.bestScore = Math.max(current.bestScore, item.finalScore);
      grouped.set(item.job.company, current);
    });

    return [...grouped.values()].sort((a, b) => b.bestScore - a.bestScore);
  }, [internships, scoringWeights, selectedField, studentProfile]);

  return (
    <section className="analytics-tab-container">
      <div className="page-header-banner">
        <div>
          <h1 className="page-title">Explore Companies by Field</h1>
          <p className="page-description">
            Find companies associated with your area of interest and go straight to their official careers pages.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="card-body">
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="select-company-field">Choose a field</label>
            <select
              id="select-company-field"
              className="input-select"
              value={selectedField}
              onChange={(event) => setSelectedField(event.target.value)}
            >
              <option value="">Select a field</option>
              {fields.map(field => <option key={field} value={field}>{field}</option>)}
            </select>
            <p className="form-subtext">
              {studentProfile.domains?.length
                ? `Your profile interests: ${studentProfile.domains.join(', ')}`
                : 'Choose a field to see relevant companies from the internship catalog.'}
            </p>
          </div>
        </div>
      </div>

      <div
        role="note"
        style={{
          marginBottom: '1.25rem',
          padding: '0.85rem 1rem',
          backgroundColor: 'var(--accent-blue-subtle)',
          border: '1px solid var(--accent-blue-border)',
          borderRadius: 'var(--radius-md)',
          color: 'var(--text-body)',
          fontSize: '0.8rem'
        }}
      >
        These are relevant companies from the app’s sample internship catalog—not verified live vacancies.
        Check each official careers page for current openings.
      </div>

      {!selectedField ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <Building2 size={24} color="var(--accent-blue)" style={{ margin: '0 auto 0.6rem' }} />
          <h2 style={{ color: 'var(--text-main)', fontSize: '1rem', marginBottom: '0.35rem' }}>
            Choose a field to explore companies
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>
            We’ll match it with example roles in the catalog and link you to company careers pages.
          </p>
        </div>
      ) : companies.length === 0 ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--text-main)', fontSize: '1rem', marginBottom: '0.35rem' }}>
            No companies found for {selectedField}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>
            Try another field from the catalog.
          </p>
        </div>
      ) : (
        <>
          <div className="page-header-banner" style={{ marginBottom: '1rem' }}>
            <div>
              <h2 className="card-title" style={{ fontSize: '1rem' }}>
                Companies to explore in {selectedField}
              </h2>
              <p className="page-description" style={{ marginTop: '0.25rem' }}>
                Sorted by profile fit to related sample roles.
              </p>
            </div>
            <span className="badge badge-outline">{companies.length} companies</span>
          </div>

          <div className="internships-list">
            {companies.map((item, index) => (
              <article className="internship-card" key={item.company}>
                <div className="internship-card-main">
                  <div className="job-header-row">
                    <div className="job-meta-left">
                      <div className="company-avatar">
                        {item.company.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="job-title-group">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                            #{index + 1}
                          </span>
                          <h3>{item.company}</h3>
                        </div>
                        <div className="company-subhead">
                          <span>{item.roles.map(role => role.title).join(' · ')}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`match-score-pill ${getScoreTierClass(item.bestScore)}`}>
                      <Sparkles size={14} />
                      <span>{item.bestScore}% Profile Fit</span>
                    </div>
                  </div>

                  <div className="badges-row">
                    <span className="badge">
                      <BriefcaseBusiness size={12} />
                      {selectedField}
                    </span>
                    <span className="badge badge-outline">
                      {item.roles.length} related sample {item.roles.length === 1 ? 'role' : 'roles'}
                    </span>
                  </div>
                </div>

                <div className="card-actions-bar">
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.775rem' }}>
                    Check the company site for current openings
                  </span>
                  <a
                    className="btn btn-primary btn-sm"
                    href={COMPANY_CAREERS_PAGES[item.company]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Visit careers page</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
