import React from 'react';
import {
  Briefcase,
  UserCheck,
  Sliders,
  BarChart3,
  Compass,
  Building2,
  User
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  studentProfile,
  onOpenWeightsModal,
  totalJobsCount = 8
}) {
  return (
    <header className="top-navbar">
      <div className="top-navbar-container">
        {/* Brand */}
        <div className="brand-section">
          <div className="brand-icon-box">
            <Compass size={18} strokeWidth={2.2} />
          </div>
          <div>
            <div className="brand-title">
              InternFit
              <span className="brand-badge">Student Placement Portal</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="nav-tabs" aria-label="Main Navigation">
          <button
            id="nav-tab-profile"
            className={`nav-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <UserCheck size={15} />
            <span>Profile Setup</span>
          </button>

          <button
            id="nav-tab-rankings"
            className={`nav-tab-btn ${activeTab === 'rankings' ? 'active' : ''}`}
            onClick={() => setActiveTab('rankings')}
          >
            <Briefcase size={15} />
            <span>Ranked Internships</span>
            <span className="tab-badge">{totalJobsCount}</span>
          </button>

          <button
            id="nav-tab-analytics"
            className={`nav-tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={15} />
            <span>Analytics & Skill Gaps</span>
          </button>

          <button
            id="nav-tab-company-explorer"
            className={`nav-tab-btn ${activeTab === 'company-explorer' ? 'active' : ''}`}
            onClick={() => setActiveTab('company-explorer')}
          >
            <Building2 size={15} />
            <span>Company Explorer</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="nav-actions">
          <button
            id="btn-weights-config"
            className="btn btn-outline btn-sm"
            onClick={onOpenWeightsModal}
            title="Configure hybrid scoring weightage"
          >
            <Sliders size={14} />
            <span>Weights (35/25/15/15/10)</span>
          </button>

          {/* User Profile Badge (Clickable to jump to Profile Setup) */}
          <button
            id="btn-active-user-profile"
            className="btn btn-subtle btn-sm"
            onClick={() => setActiveTab('profile')}
            title="Edit your candidate profile"
          >
            <User size={13} />
            <span>{studentProfile.name || 'My Profile'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
