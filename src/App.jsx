import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProfileIntake from './components/ProfileIntake';
import RankingsDashboard from './components/RankingsDashboard';
import AnalyticsTab from './components/AnalyticsTab';
import JobModal from './components/JobModal';
import LearningPathModal from './components/LearningPathModal';
import WeightsModal from './components/WeightsModal';
import ReportModal from './components/ReportModal';
import CompanyExplorerTab from './components/CompanyExplorerTab';

import { INTERNSHIPS_DATA } from './data/internships';
import { EMPTY_USER_PROFILE } from './data/demoProfiles';
import { rankInternships } from './utils/rankingEngine';
import { CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'user_student_profile_data';

export default function App() {
  // Active navigation tab: 'profile' | 'rankings' | 'analytics'
  const [activeTab, setActiveTab] = useState('profile');

  // Load user profile from localStorage if saved, otherwise start completely blank
  const [studentProfile, setStudentProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name !== "My Student Profile") {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse saved profile:', e);
    }
    return EMPTY_USER_PROFILE;
  });

  // Automatically persist user profile edits
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studentProfile));
    } catch (e) {
      console.warn('Failed to persist profile:', e);
    }
  }, [studentProfile]);

  // Scoring weights configuration (Default: 35% Semantic, 25% Skills, 15% Academic, 15% Domain, 10% Location)
  const [scoringWeights, setScoringWeights] = useState({
    semantic: 0.35,
    skills: 0.25,
    academic: 0.15,
    domain: 0.15,
    location: 0.10
  });

  // Modal states
  const [selectedJobForModal, setSelectedJobForModal] = useState(null);
  const [selectedSkillGapInfo, setSelectedSkillGapInfo] = useState(null);
  const [selectedSkillJobContext, setSelectedSkillJobContext] = useState(null);
  const [showWeightsModal, setShowWeightsModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  };

  // Re-rank whenever studentProfile or scoringWeights change
  const rankedInternships = useMemo(() => {
    return rankInternships(studentProfile, INTERNSHIPS_DATA, scoringWeights);
  }, [studentProfile, scoringWeights]);

  // Handle adding a learned skill to student's profile directly
  const handleAddAcquiredSkill = (skillName) => {
    if (!studentProfile.skills.includes(skillName)) {
      setStudentProfile(prev => ({
        ...prev,
        skills: [...prev.skills, skillName]
      }));
      showToast(`Added "${skillName}" to your skills! Rankings recomputed.`);
    }
  };

  // Handle simulated application
  const handleApplyToJob = (job, score) => {
    showToast(`Application successfully dispatched to ${job.company} for "${job.title}" with a ${score || 88}% compatibility rating!`);
  };

  const handleResetDefaultWeights = () => {
    setScoringWeights({
      semantic: 0.35,
      skills: 0.25,
      academic: 0.15,
      domain: 0.15,
      location: 0.10
    });
    showToast("Restored recommended 35/25/15/15/10 hybrid scoring weights.");
  };

  const handleSubmitProfile = () => {
    setActiveTab('rankings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Profile for "${studentProfile.name || 'Candidate'}" submitted! Evaluating compatibility rankings...`);
  };

  return (
    <div className="app-layout">
      {/* Top Enterprise Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        studentProfile={studentProfile}
        onOpenWeightsModal={() => setShowWeightsModal(true)}
        totalJobsCount={INTERNSHIPS_DATA.length}
      />

      {/* Main Dynamic View */}
      <main className="main-content">
        {activeTab === 'profile' && (
          <ProfileIntake
            studentProfile={studentProfile}
            setStudentProfile={setStudentProfile}
            onProfileUpdated={(msg) => showToast(msg)}
            onSubmitProfile={handleSubmitProfile}
          />
        )}

        {activeTab === 'rankings' && (
          <RankingsDashboard
            rankedInternships={rankedInternships}
            studentProfile={studentProfile}
            onSelectJobForDetails={(job) => setSelectedJobForModal(job)}
            onSelectSkillForPath={(gap, job) => {
              setSelectedSkillGapInfo(gap);
              setSelectedSkillJobContext(job);
            }}
            onApplyJob={(job, score) => handleApplyToJob(job, score)}
            onNavigateToProfile={() => setActiveTab('profile')}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsTab
            rankedInternships={rankedInternships}
            studentProfile={studentProfile}
            onSelectSkillForPath={(gap, job) => {
              setSelectedSkillGapInfo(gap);
              setSelectedSkillJobContext(job);
            }}
            onExportReport={() => setShowReportModal(true)}
          />
        )}

        {activeTab === 'company-explorer' && (
          <CompanyExplorerTab
            studentProfile={studentProfile}
            internships={INTERNSHIPS_DATA}
            scoringWeights={scoringWeights}
          />
        )}
      </main>

      {/* Modals */}
      {selectedJobForModal && (
        <JobModal
          job={selectedJobForModal}
          onClose={() => setSelectedJobForModal(null)}
          onApply={(job) => handleApplyToJob(job)}
        />
      )}

      {selectedSkillGapInfo && (
        <LearningPathModal
          gapInfo={selectedSkillGapInfo}
          job={selectedSkillJobContext}
          onClose={() => {
            setSelectedSkillGapInfo(null);
            setSelectedSkillJobContext(null);
          }}
          onAddSkillToProfile={handleAddAcquiredSkill}
        />
      )}

      {showWeightsModal && (
        <WeightsModal
          weights={scoringWeights}
          setWeights={(newWeights) => {
            setScoringWeights(newWeights);
            showToast("Custom hybrid weights applied and live rankings recomputed.");
          }}
          onClose={() => setShowWeightsModal(false)}
          onResetDefault={handleResetDefaultWeights}
        />
      )}

      {showReportModal && (
        <ReportModal
          studentProfile={studentProfile}
          rankedInternships={rankedInternships}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {/* Enterprise Toast Notification */}
      {toastMessage && (
        <aside className="toast-notice" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="#4ade80" />
          <span>{toastMessage}</span>
        </aside>
      )}
    </div>
  );
}
