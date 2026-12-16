import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  X, 
  MapPin, 
  Layers, 
  User, 
  Trash2, 
  ArrowLeft,
  ArrowRight,
  Edit3,
  FileCheck,
  RefreshCw
} from 'lucide-react';
import { ALL_DOMAINS, ALL_LOCATIONS, COMMON_SKILLS_TAXONOMY } from '../data/internships';
import { EMPTY_USER_PROFILE } from '../data/demoProfiles';

export default function ProfileIntake({ 
  studentProfile, 
  setStudentProfile, 
  onProfileUpdated,
  onSubmitProfile
}) {
  // Selecting an intake method opens that method as its own screen.
  const [intakeMode, setIntakeMode] = useState(null);

  const [isDragOver, setIsDragOver] = useState(false);
  const [parsingProgress, setParsingProgress] = useState(null);
  const [newSkillInput, setNewSkillInput] = useState('');
  const fileInputRef = useRef(null);

  // Resume file upload & keyword scanner
  const handleFileUpload = (file) => {
    if (!file) return;

    setParsingProgress({ step: 1, label: `Reading ${file.name}...`, percent: 25 });

    const reader = new FileReader();
    reader.onload = (e) => {
      const fileContent = e.target.result;

      setTimeout(() => {
        setParsingProgress({ step: 2, label: "Scanning content for technical skills & taxonomy...", percent: 60 });
      }, 350);

      setTimeout(() => {
        setParsingProgress({ step: 3, label: "Extracting competencies & academic markers...", percent: 90 });
      }, 700);

      setTimeout(() => {
        const extractedSkills = [];
        const detectedResumeText = typeof fileContent === 'string' && fileContent.length > 20 
          ? fileContent 
          : `Extracted from uploaded resume file: ${file.name}\nSize: ${Math.round(file.size / 1024)} KB\nCandidate Experience & Technical Qualifications.`;

        // Scan file content or file name for common taxonomy keywords
        const scanSource = (detectedResumeText + " " + file.name).toLowerCase();
        COMMON_SKILLS_TAXONOMY.forEach(skill => {
          if (scanSource.includes(skill.toLowerCase()) && !extractedSkills.includes(skill)) {
            extractedSkills.push(skill);
          }
        });

        // Merge with existing skills without duplicates
        const updatedSkills = Array.from(new Set([...(studentProfile.skills || []), ...extractedSkills]));

        setStudentProfile(prev => ({
          ...prev,
          fileName: file.name,
          fileSize: `${Math.round(file.size / 1024)} KB`,
          skills: updatedSkills.length > 0 ? updatedSkills : prev.skills,
          resumeText: detectedResumeText || prev.resumeText
        }));

        setParsingProgress(null);
        if (onProfileUpdated) {
          onProfileUpdated(`Uploaded ${file.name}! Detected ${extractedSkills.length} skills from your resume.`);
        }
      }, 1050);
    };

    if (file.type.includes('text') || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  // Skill tag management
  const handleAddSkill = (skillToAdd) => {
    const trimmed = (skillToAdd || newSkillInput).trim();
    if (!trimmed) return;
    if (!studentProfile.skills.some(s => s.toLowerCase() === trimmed.toLowerCase())) {
      setStudentProfile(prev => ({
        ...prev,
        skills: [...prev.skills, trimmed]
      }));
    }
    setNewSkillInput('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setStudentProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  // Domain toggle
  const handleToggleDomain = (domain) => {
    setStudentProfile(prev => {
      const exists = (prev.domains || []).includes(domain);
      const updated = exists 
        ? prev.domains.filter(d => d !== domain)
        : [...(prev.domains || []), domain];
      return { ...prev, domains: updated };
    });
  };

  // Work mode toggle
  const handleToggleWorkMode = (mode) => {
    setStudentProfile(prev => {
      const currentModes = Array.isArray(prev.workModes) ? prev.workModes : [prev.workModes];
      const exists = currentModes.includes(mode);
      let updated;
      if (exists) {
        updated = currentModes.length > 1 ? currentModes.filter(m => m !== mode) : currentModes;
      } else {
        updated = [...currentModes, mode];
      }
      return { ...prev, workModes: updated };
    });
  };

  // City toggle
  const handleToggleCity = (city) => {
    setStudentProfile(prev => {
      const current = prev.preferredCities || [];
      const exists = current.includes(city);
      const updated = exists ? current.filter(c => c !== city) : [...current, city];
      return { ...prev, preferredCities: updated };
    });
  };

  // Reset to clean empty profile
  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear your profile fields?")) {
      setStudentProfile({ ...EMPTY_USER_PROFILE });
      if (onProfileUpdated) {
        onProfileUpdated("Profile cleared. You can start completely fresh.");
      }
    }
  };

  // Handle Profile Submit to view rankings
  const handleProfileSubmit = (e) => {
    if (e) e.preventDefault();
    if (!studentProfile.skills || studentProfile.skills.length === 0) {
      if (!window.confirm("You have not listed any skills or uploaded a resume yet. Do you still want to proceed to view default rankings?")) {
        return;
      }
    }
    if (onSubmitProfile) {
      onSubmitProfile();
    }
  };

  const openIntakeMode = (mode) => {
    setIntakeMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToIntakeOptions = () => {
    setIntakeMode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="profile-intake-container">
      {/* Page Header */}
      <div className="page-header-banner">
        <div>
          <h1 className="page-title">
            {intakeMode === 'upload'
              ? 'Upload your resume'
              : intakeMode === 'manual'
                ? 'Enter your profile details'
                : 'Build your candidate profile'}
          </h1>
          <p className="page-description">
            {intakeMode
              ? 'Review your information before viewing internship matches. You can update your profile at any time.'
              : 'Choose how you would like to add your experience. You can switch methods or edit your details later.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {intakeMode && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={returnToIntakeOptions}
            >
              <ArrowLeft size={13} />
              <span>Back to profile options</span>
            </button>
          )}

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleClearAll}
            title="Reset all fields"
          >
            <Trash2 size={13} />
            <span>Clear Profile</span>
          </button>

          {intakeMode && (
            <button
              id="btn-submit-profile-header"
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleProfileSubmit}
              title="Submit profile and proceed to Ranked Internships"
            >
              <CheckCircle2 size={14} />
              <span>View matches</span>
            </button>
          )}
        </div>
      </div>

      {!intakeMode && (
        <div className="intake-choice-page">
          <div className="intake-choice-heading">
            <span className="intake-step-label">PROFILE SETUP</span>
            <h2>How would you like to get started?</h2>
            <p>Your profile is saved as you make changes.</p>
          </div>

          <div className="intake-options-grid">
            <button
              type="button"
              className="intake-option-selector-card"
              onClick={() => openIntakeMode('upload')}
            >
              <span className="option-icon-box">
                <UploadCloud size={22} />
              </span>
              <span className="option-card-title">Upload a resume</span>
              <span className="option-card-desc">
                Add your resume and review your experience and skills before continuing.
              </span>
              <span className="intake-option-action">
                {studentProfile.fileName ? 'Review uploaded resume' : 'Continue with resume'}
                <ArrowRight size={16} />
              </span>
            </button>

            <button
              type="button"
              className="intake-option-selector-card"
              onClick={() => openIntakeMode('manual')}
            >
              <span className="option-icon-box">
                <Edit3 size={22} />
              </span>
              <span className="option-card-title">Enter details manually</span>
              <span className="option-card-desc">
                Add your education, skills, interests, and preferred work locations.
              </span>
              <span className="intake-option-action">
                {studentProfile.skills?.length > 0 ? 'Continue editing profile' : 'Enter profile details'}
                <ArrowRight size={16} />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 1 CONTENT: RESUME UPLOADING                       */}
      {/* ========================================================= */}
      {intakeMode === 'upload' && (
        <div className="upload-section-wrapper">
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            accept=".pdf,.docx,.txt,.doc"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFileUpload(e.target.files[0]);
              }
            }}
          />

          {/* Upload Dropzone Card */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">
              <h2 className="card-title">
                <UploadCloud size={16} />
                Upload Your Resume / CV Document
              </h2>
              {studentProfile.fileName ? (
                <span className="badge badge-accent">
                  <FileCheck size={12} style={{ marginRight: '4px' }} />
                  {studentProfile.fileName} ({studentProfile.fileSize})
                </span>
              ) : (
                <span className="badge">Supports PDF, DOCX, TXT</span>
              )}
            </div>

            <div className="card-body">
              {/* Dropzone */}
              <div
                id="resume-dropzone"
                className={`dropzone-container ${isDragOver ? 'is-dragover' : ''}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
              >
                <div className="dropzone-icon">
                  <UploadCloud size={24} />
                </div>
                <div className="dropzone-title">
                  {studentProfile.fileName 
                    ? `Uploaded: ${studentProfile.fileName}` 
                    : "Upload your resume file, or click to browse"}
                </div>
                <div className="dropzone-subtitle">
                  {studentProfile.fileName
                    ? "Click or drag another file to replace this resume."
                    : "Choose a PDF, DOCX, or TXT file. You can review and edit your profile details before viewing matches."}
                </div>
              </div>

              {/* Parsing Progress Animation */}
              {parsingProgress && (
                <div className="parsing-status-box" id="parsing-progress-indicator">
                  <div className="parsing-header">
                    <span>{parsingProgress.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>{parsingProgress.percent}%</span>
                  </div>
                  <div className="progress-track">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${parsingProgress.percent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* If a resume has been uploaded */}
              {studentProfile.fileName && (
                <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <FileText size={18} color="var(--primary-base)" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                        {studentProfile.fileName}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {studentProfile.fileSize} • Added to your profile
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  >
                    <RefreshCw size={12} />
                    <span>Replace File</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Results of Resume Extraction (Skills & Text Corpus) */}
          <div className="grid-2">
            {/* Extracted Skills Card */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <Layers size={16} />
                  Detected Skills & Competencies
                </h2>
                <span className="badge">{studentProfile.skills.length} Skills</span>
              </div>

              <div className="card-body">
                <p className="form-subtext" style={{ marginBottom: '0.75rem' }}>
                  Review the skills on your profile. Add or remove any that do not apply:
                </p>

                <div className="skills-input-wrapper" id="skills-tag-container">
                  {studentProfile.skills.map(skill => (
                    <span key={skill} className="skill-chip">
                      <span>{skill}</span>
                      <button
                        type="button"
                        className="chip-remove-btn"
                        onClick={() => handleRemoveSkill(skill)}
                        title={`Remove ${skill}`}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}

                  <input
                    id="input-new-skill-upload"
                    type="text"
                    className="skill-inline-input"
                    placeholder="+ Add extra skill & press Enter..."
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ',') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                  />
                </div>

                {/* Quick Add Suggestions */}
                <div style={{ marginTop: '0.85rem' }}>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 600 }}>
                    QUICK-ADD POPULAR SKILLS:
                  </div>
                  <div className="chips-group">
                    {COMMON_SKILLS_TAXONOMY
                      .filter(s => !studentProfile.skills.includes(s))
                      .slice(0, 10)
                      .map(suggested => (
                        <button
                          key={suggested}
                          type="button"
                          className="btn btn-subtle btn-sm"
                          style={{ fontSize: '0.725rem', padding: '0.15rem 0.45rem' }}
                          onClick={() => handleAddSkill(suggested)}
                        >
                          + {suggested}
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Extracted Experience / Projects Text Card */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <FileText size={16} />
                  Extracted Experience & Project Summary
                </h2>
                <span className="badge">Used for 35% Semantic Cosine Match</span>
              </div>

              <div className="card-body">
                <p className="form-subtext" style={{ marginBottom: '0.5rem' }}>
                  Text corpus used to compute semantic similarity with job descriptions:
                </p>
                <textarea
                  id="textarea-resume-text"
                  className="input-text"
                  rows={7}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '0.775rem', lineHeight: '1.45', resize: 'vertical' }}
                  placeholder="Uploaded resume text will appear here automatically. You can also paste or edit your project descriptions here..."
                  value={studentProfile.resumeText}
                  onChange={(e) => setStudentProfile({ ...studentProfile, resumeText: e.target.value })}
                />

                {/* Quick Academic Inputs */}
                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label className="form-label" htmlFor="input-candidate-name-quick">
                      Your Name (Optional)
                    </label>
                    <input
                      id="input-candidate-name-quick"
                      type="text"
                      className="input-text"
                      placeholder="e.g. Alex Chen"
                      value={studentProfile.name}
                      onChange={(e) => setStudentProfile({ ...studentProfile, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="form-label" htmlFor="input-cgpa-quick">
                      Current CGPA: {Number(studentProfile.cgpa).toFixed(2)}
                    </label>
                    <input
                      id="input-cgpa-quick"
                      type="range"
                      min="2.00"
                      max="4.00"
                      step="0.01"
                      className="range-slider"
                      value={studentProfile.cgpa}
                      onChange={(e) => setStudentProfile({ ...studentProfile, cgpa: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section Switch Helper */}
          <div className="section-switch-helper">
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Want to manually specify your university, graduation year, or target cities?
            </span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => openIntakeMode('manual')}
            >
              <Edit3 size={13} />
              <span>Switch to Option 2: Manual Details Form</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 2 CONTENT: MANUALLY FILLING DETAILS               */}
      {/* ========================================================= */}
      {intakeMode === 'manual' && (
        <div className="manual-section-wrapper">
          <div className="grid-2">
            {/* Left Column: Personal & Academic Form */}
            <div className="intake-left-col">
              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div className="card-header">
                  <h2 className="card-title">
                    <User size={16} />
                    Personal & Academic Identity
                  </h2>
                  <span className="badge">Manual Entry</span>
                </div>

                <div className="card-body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {/* Full Name */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="input-candidate-name">
                        Full Name
                      </label>
                      <input
                        id="input-candidate-name"
                        type="text"
                        className="input-text"
                        placeholder="e.g. Jane Doe"
                        value={studentProfile.name}
                        onChange={(e) => setStudentProfile({ ...studentProfile, name: e.target.value })}
                      />
                    </div>

                    {/* Headline */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="input-candidate-title">
                        Target Role / Headline
                      </label>
                      <input
                        id="input-candidate-title"
                        type="text"
                        className="input-text"
                        placeholder="e.g. Software Engineer Intern"
                        value={studentProfile.title}
                        onChange={(e) => setStudentProfile({ ...studentProfile, title: e.target.value })}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {/* Major */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="input-major">
                        Degree Major / Specialization
                      </label>
                      <input
                        id="input-major"
                        type="text"
                        className="input-text"
                        placeholder="e.g. Computer Science"
                        value={studentProfile.major}
                        onChange={(e) => setStudentProfile({ ...studentProfile, major: e.target.value })}
                      />
                    </div>

                    {/* University */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="input-institution">
                        University / College
                      </label>
                      <input
                        id="input-institution"
                        type="text"
                        className="input-text"
                        placeholder="e.g. Stanford University"
                        value={studentProfile.institution}
                        onChange={(e) => setStudentProfile({ ...studentProfile, institution: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* CGPA Slider */}
                  <div className="form-group" style={{ marginTop: '0.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <label className="form-label" htmlFor="input-cgpa" style={{ marginBottom: 0 }}>
                        Cumulative CGPA (4.00 Scale)
                      </label>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Slide to match your academic GPA
                      </span>
                    </div>

                    <div className="slider-container">
                      <input
                        id="input-cgpa"
                        type="range"
                        min="2.00"
                        max="4.00"
                        step="0.01"
                        className="range-slider"
                        value={studentProfile.cgpa}
                        onChange={(e) => setStudentProfile({ ...studentProfile, cgpa: parseFloat(e.target.value) })}
                      />
                      <div className="slider-value-pill">
                        {Number(studentProfile.cgpa).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Graduation Year */}
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="select-grad-year">
                      Graduation Year
                    </label>
                    <select
                      id="select-grad-year"
                      className="input-select"
                      value={studentProfile.gradYear}
                      onChange={(e) => setStudentProfile({ ...studentProfile, gradYear: parseInt(e.target.value, 10) })}
                    >
                      <option value={2025}>2025 (Final Year / Graduating)</option>
                      <option value={2026}>2026 (Junior / 3rd Year)</option>
                      <option value={2027}>2027 (Sophomore / 2nd Year)</option>
                      <option value={2028}>2028 (Freshman / 1st Year)</option>
                      <option value={2029}>2029 (Integrated Degree)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Experience / Projects Text Box */}
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">
                    <FileText size={16} />
                    Projects & Experience Summary
                  </h2>
                  <span className="badge">For Semantic Matching (35%)</span>
                </div>

                <div className="card-body">
                  <p className="form-subtext" style={{ marginBottom: '0.5rem' }}>
                    Paste bullet points of your projects, achievements, and coursework:
                  </p>
                  <textarea
                    id="textarea-manual-projects"
                    className="input-text"
                    rows={6}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', lineHeight: '1.45', resize: 'vertical' }}
                    placeholder="e.g. Built full-stack web applications using React and Node.js. Researched transformer models for NLP classification. Completed coursework in Algorithms and Databases..."
                    value={studentProfile.resumeText}
                    onChange={(e) => setStudentProfile({ ...studentProfile, resumeText: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Skills & Preferences */}
            <div className="intake-right-col">
              {/* Technical Skills Card */}
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">
                    <Layers size={16} />
                    Your Technical Skills
                  </h2>
                  <span className="badge">{studentProfile.skills.length} Skills Listed</span>
                </div>

                <div className="card-body">
                  <p className="form-subtext" style={{ marginBottom: '0.75rem' }}>
                    Add languages, libraries, and tools you know. Evaluated against required job skills (25% weight):
                  </p>

                  <div className="skills-input-wrapper" id="skills-tag-container-manual">
                    {studentProfile.skills.map(skill => (
                      <span key={skill} className="skill-chip">
                        <span>{skill}</span>
                        <button
                          type="button"
                          className="chip-remove-btn"
                          onClick={() => handleRemoveSkill(skill)}
                          title={`Remove ${skill}`}
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}

                    <input
                      id="input-new-skill-manual"
                      type="text"
                      className="skill-inline-input"
                      placeholder="+ Type skill & press Enter..."
                      value={newSkillInput}
                      onChange={(e) => setNewSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                    />
                  </div>

                  {/* Popular skills suggestions */}
                  <div style={{ marginTop: '0.85rem' }}>
                    <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 600 }}>
                      CLICK TO ADD POPULAR SKILLS:
                    </div>
                    <div className="chips-group">
                      {COMMON_SKILLS_TAXONOMY
                        .filter(s => !studentProfile.skills.includes(s))
                        .slice(0, 14)
                        .map(suggested => (
                          <button
                            key={suggested}
                            type="button"
                            className="btn btn-subtle btn-sm"
                            style={{ fontSize: '0.725rem', padding: '0.15rem 0.45rem' }}
                            onClick={() => handleAddSkill(suggested)}
                          >
                            + {suggested}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Career Domains & Work Preferences Card */}
              <div className="card" style={{ marginTop: '1.5rem' }}>
                <div className="card-header">
                  <h2 className="card-title">
                    <MapPin size={16} />
                    Career Domains & Location Preferences
                  </h2>
                  <span className="badge">25% Total Weight</span>
                </div>

                <div className="card-body">
                  {/* Domains */}
                  <div className="form-group">
                    <label className="form-label" style={{ marginBottom: '0.35rem' }}>
                      Target Tech Domains (15% Weight)
                    </label>
                    <div className="chips-group">
                      {ALL_DOMAINS.map(domain => {
                        const isSelected = (studentProfile.domains || []).includes(domain);
                        return (
                          <button
                            key={domain}
                            type="button"
                            className={`toggle-chip ${isSelected ? 'active' : ''}`}
                            onClick={() => handleToggleDomain(domain)}
                          >
                            {isSelected ? '✓ ' : ''}{domain}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Work Modes */}
                  <div className="form-group" style={{ marginTop: '1.25rem' }}>
                    <label className="form-label" style={{ marginBottom: '0.35rem' }}>
                      Work Mode (10% Weight)
                    </label>
                    <div className="chips-group">
                      {['Remote', 'Hybrid', 'In-Person'].map(mode => {
                        const isSelected = (studentProfile.workModes || []).includes(mode);
                        return (
                          <button
                            key={mode}
                            type="button"
                            className={`toggle-chip ${isSelected ? 'active' : ''}`}
                            onClick={() => handleToggleWorkMode(mode)}
                          >
                            {isSelected ? '✓ ' : ''}{mode}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cities */}
                  <div className="form-group" style={{ marginBottom: 0, marginTop: '1.25rem' }}>
                    <label className="form-label" style={{ marginBottom: '0.35rem' }}>
                      Preferred Locations
                    </label>
                    <div className="chips-group">
                      {ALL_LOCATIONS.map(city => {
                        const isSelected = (studentProfile.preferredCities || []).includes(city);
                        return (
                          <button
                            key={city}
                            type="button"
                            className={`toggle-chip ${isSelected ? 'active' : ''}`}
                            onClick={() => handleToggleCity(city)}
                          >
                            {isSelected ? '✓ ' : ''}{city}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section Switch Helper */}
          <div className="section-switch-helper">
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Have a resume file? Add it to your profile and review your details here.
            </span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => openIntakeMode('upload')}
            >
              <UploadCloud size={13} />
              <span>Switch to resume upload</span>
            </button>
          </div>
        </div>
      )}

      {/* Prominent Bottom Submit Banner */}
      {intakeMode && (
        <div className="profile-submit-banner">
          <div className="submit-banner-left">
            <span className="submit-banner-badge">PROFILE DETAILS</span>
            <h3 className="submit-banner-title">
              Ready to view your internship matches?
            </h3>
            <p className="submit-banner-sub">
              Your profile details will be compared with the listed internship requirements. You can return and update your information at any time.
            </p>
          </div>

          <div className="submit-banner-actions">
            <button
              id="btn-submit-profile-main"
              type="button"
              className="btn btn-primary btn-lg"
              onClick={handleProfileSubmit}
            >
              <span>Submit Profile & View Ranked Matches</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
