// rankingEngine.js - Client-Side Hybrid Recommendation & Ranking Engine

// Stopwords list for text cleaning
const STOP_WORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "aren't",
  "as", "at", "be", "because", "been", "before", "being", "below", "between", "both", "but", "by",
  "can't", "cannot", "could", "couldn't", "did", "didn't", "do", "does", "doesn't", "doing", "don't",
  "down", "during", "each", "few", "for", "from", "further", "had", "hadn't", "has", "hasn't", "have",
  "haven't", "having", "he", "he'd", "he'll", "he's", "her", "here", "here's", "hers", "herself",
  "him", "himself", "his", "how", "how's", "i", "i'd", "i'll", "i'm", "i've", "if", "in", "into",
  "is", "isn't", "it", "it's", "its", "itself", "let's", "me", "more", "most", "mustn't", "my",
  "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our",
  "ours", "ourselves", "out", "over", "own", "same", "shan't", "she", "she'd", "she'll", "she's",
  "should", "shouldn't", "so", "some", "such", "than", "that", "that's", "the", "their", "theirs",
  "them", "themselves", "then", "there", "there's", "these", "they", "they'd", "they'll", "they're",
  "they've", "this", "those", "through", "to", "too", "under", "until", "up", "very", "was", "wasn't",
  "we", "we'd", "we'll", "we're", "we've", "were", "weren't", "what", "what's", "when", "when's",
  "where", "where's", "which", "while", "who", "who's", "whom", "why", "why's", "with", "won't",
  "would", "wouldn't", "you", "you'd", "you'll", "you're", "you've", "your", "yours", "yourself",
  "yourselves", "will", "join", "team", "looking", "work", "experience", "candidate", "candidates"
]);

// Skill taxonomy / ontology for related skill matching
const RELATED_SKILLS_MAP = {
  "pytorch": ["deep learning", "transformers", "machine learning", "nlp", "neural networks", "tensorrt", "cuda"],
  "transformers": ["nlp", "pytorch", "hugging face", "deep learning", "bert", "attention"],
  "nlp": ["transformers", "pytorch", "deep learning", "text processing", "tokenization"],
  "deep learning": ["pytorch", "neural networks", "computer vision", "nlp", "cuda"],
  "typescript": ["javascript", "react", "node.js", "frontend", "web development"],
  "react": ["javascript", "typescript", "frontend", "html/css", "web development", "ui/ux"],
  "node.js": ["javascript", "typescript", "backend", "rest apis", "express"],
  "docker": ["kubernetes", "linux", "cloud infrastructure", "ci/cd", "devops"],
  "kubernetes": ["docker", "cloud infrastructure", "aws", "linux", "terraform"],
  "sql": ["postgresql", "snowflake", "data modeling", "pandas", "dbt", "relational databases"],
  "postgresql": ["sql", "data modeling", "relational databases", "backend"],
  "pandas": ["python", "numpy", "data modeling", "statistics", "data science"],
  "numpy": ["python", "pandas", "linear algebra", "statistics", "scientific computing"],
  "c++": ["data structures & algorithms", "low latency", "linux", "cuda", "embedded systems"],
  "opencv": ["computer vision", "python", "c++", "deep learning", "cuda"],
  "tableau": ["power bi", "data modeling", "sql", "business intelligence"],
  "aws": ["cloud infrastructure", "docker", "kubernetes", "terraform", "devops"]
};

/**
 * Tokenize and normalize text into clean word stems/tokens
 */
export function tokenizeText(text) {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s]/g, " ")
    .split(/\s+/)
    .filter(token => token.length > 1 && !STOP_WORDS.has(token));
}

/**
 * Build term frequency vector representation
 */
function buildTfVector(tokens, vocabulary) {
  const vector = new Array(vocabulary.length).fill(0);
  const totalTokens = tokens.length || 1;

  tokens.forEach(token => {
    const idx = vocabulary.indexOf(token);
    if (idx !== -1) {
      vector[idx] += 1 / totalTokens;
    }
  });

  return vector;
}

/**
 * Calculate exact Cosine Similarity between two numeric vectors
 */
export function calculateCosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Sentence Transformer & Cosine Similarity Simulator
 * Embeds resume content + extracted skills vs full JD text + responsibilities
 */
export function computeSemanticScore(student, job) {
  const studentCorpus = `
    ${student.name || ""} 
    ${student.major || ""} 
    ${(student.skills || []).join(" ")} 
    ${(student.domains || []).join(" ")} 
    ${student.resumeText || ""}
  `;

  const jobCorpus = `
    ${job.title} 
    ${job.department} 
    ${(job.domains || []).join(" ")} 
    ${job.description} 
    ${(job.keyResponsibilities || []).join(" ")} 
    ${(job.requiredSkills || []).join(" ")} 
    ${(job.preferredSkills || []).join(" ")}
  `;

  const studentTokens = tokenizeText(studentCorpus);
  const jobTokens = tokenizeText(jobCorpus);

  // Unified unique vocabulary
  const vocabSet = new Set([...studentTokens, ...jobTokens]);
  const vocabulary = Array.from(vocabSet);

  if (vocabulary.length === 0) return 50;

  const vecStudent = buildTfVector(studentTokens, vocabulary);
  const vecJob = buildTfVector(jobTokens, vocabulary);

  const rawCosine = calculateCosineSimilarity(vecStudent, vecJob);

  // Bonus for domain & specialized keyword overlap
  let boost = 0;
  const studentSkillTokens = (student.skills || []).map(s => s.toLowerCase());
  const jobRequiredTokens = (job.requiredSkills || []).map(s => s.toLowerCase());

  let sharedKeywords = 0;
  jobRequiredTokens.forEach(req => {
    if (studentSkillTokens.includes(req)) sharedKeywords++;
  });
  if (jobRequiredTokens.length > 0) {
    boost = (sharedKeywords / jobRequiredTokens.length) * 0.18;
  }

  // Scale raw cosine (typical range 0.15 - 0.70) smoothly to a realistic 35 - 98% range
  const scaledScore = Math.min(99, Math.max(25, Math.round((rawCosine * 1.35 + boost) * 115)));
  return scaledScore;
}

/**
 * Exact & Related Skill Match (25% weightage)
 */
export function computeSkillMatch(studentSkills = [], jobRequired = [], jobPreferred = []) {
  const studentSet = new Set(studentSkills.map(s => s.trim().toLowerCase()));
  
  let exactRequired = 0;
  let relatedRequired = 0;
  const missingRequired = [];
  const matchedRequired = [];

  jobRequired.forEach(req => {
    const reqLower = req.toLowerCase();
    if (studentSet.has(reqLower)) {
      exactRequired++;
      matchedRequired.push(req);
    } else {
      // Check if related skill exists
      const relatedList = RELATED_SKILLS_MAP[reqLower] || [];
      const hasRelated = relatedList.some(r => studentSet.has(r));
      if (hasRelated) {
        relatedRequired++;
        matchedRequired.push(`${req} (Taxonomy Match)`);
      } else {
        missingRequired.push(req);
      }
    }
  });

  let exactPreferred = 0;
  const matchedPreferred = [];
  const missingPreferred = [];

  jobPreferred.forEach(pref => {
    const prefLower = pref.toLowerCase();
    if (studentSet.has(prefLower)) {
      exactPreferred++;
      matchedPreferred.push(pref);
    } else {
      missingPreferred.push(pref);
    }
  });

  const totalReqWeight = jobRequired.length * 1.0 || 1;
  const totalPrefWeight = jobPreferred.length * 0.25 || 0.25;

  const earnedPoints = (exactRequired * 1.0) + (relatedRequired * 0.65) + (exactPreferred * 0.25);
  const maxPoints = totalReqWeight + totalPrefWeight;

  const skillScore = Math.min(100, Math.max(10, Math.round((earnedPoints / maxPoints) * 100)));

  return {
    score: skillScore,
    matchedRequired,
    missingRequired,
    matchedPreferred,
    missingPreferred,
    exactRequiredCount: exactRequired,
    relatedRequiredCount: relatedRequired,
    totalRequiredCount: jobRequired.length
  };
}

/**
 * Academic Eligibility Calculator (15% weightage)
 */
export function computeAcademicEligibility(student, job) {
  const studentCgpa = parseFloat(student.cgpa) || 3.0;
  const minCgpa = parseFloat(job.minCgpa) || 3.0;

  // 1. CGPA Component (60 points)
  let cgpaPoints = 0;
  if (studentCgpa >= minCgpa) {
    cgpaPoints = 60;
    // Surplus merit bonus
    const surplus = studentCgpa - minCgpa;
    if (surplus >= 0.3) cgpaPoints += 10;
    else if (surplus >= 0.1) cgpaPoints += 5;
  } else {
    const deficit = minCgpa - studentCgpa;
    cgpaPoints = Math.max(10, Math.round(60 * (1 - deficit / 0.75)));
  }

  // 2. Major Alignment (20 points)
  let majorPoints = 12;
  const studentMajor = (student.major || "").toLowerCase();
  const isDirectMajor = (job.targetMajors || []).some(m => 
    studentMajor.includes(m.toLowerCase()) || m.toLowerCase().includes(studentMajor)
  );
  if (isDirectMajor) {
    majorPoints = 20;
  } else if (
    studentMajor.includes("computer") || 
    studentMajor.includes("data") || 
    studentMajor.includes("engineering") || 
    studentMajor.includes("math") ||
    studentMajor.includes("information")
  ) {
    majorPoints = 15;
  }

  // 3. Graduation Year Alignment (20 points)
  let gradYearPoints = 10;
  const studentGradYear = parseInt(student.gradYear, 10);
  if ((job.graduationYears || []).includes(studentGradYear)) {
    gradYearPoints = 20;
  } else if (Math.abs(studentGradYear - (job.graduationYears[0] || 2026)) <= 1) {
    gradYearPoints = 14;
  }

  const totalAcademic = Math.min(100, Math.max(15, cgpaPoints + majorPoints + gradYearPoints));
  return {
    score: totalAcademic,
    cgpaStatus: studentCgpa >= minCgpa ? "ELIGIBLE" : "DEFICIT",
    surplus: (studentCgpa - minCgpa).toFixed(2),
    majorMatched: isDirectMajor,
    gradYearMatched: (job.graduationYears || []).includes(studentGradYear)
  };
}

/**
 * Domain Interest Alignment (15% weightage)
 */
export function computeDomainAlignment(studentDomains = [], jobDomains = []) {
  if (!studentDomains.length || !jobDomains.length) return 50;

  const studentLower = studentDomains.map(d => d.toLowerCase());
  const jobLower = jobDomains.map(d => d.toLowerCase());

  let matches = 0;
  jobLower.forEach(jd => {
    if (studentLower.some(sd => sd.includes(jd) || jd.includes(sd))) {
      matches++;
    }
  });

  if (matches >= 2) return 98;
  if (matches === 1) return 85;

  // Partial semantic affinity
  const hasTechMatch = studentLower.some(sd => 
    jobLower.some(jd => jd.includes("ai") && sd.includes("data") || jd.includes("frontend") && sd.includes("full-stack"))
  );
  if (hasTechMatch) return 72;

  return 38;
}

/**
 * Location / Work-type Compatibility (10% weightage)
 */
export function computeLocationCompatibility(student, job) {
  const studentWorkModes = Array.isArray(student.workModes) 
    ? student.workModes 
    : [student.workModes || "Hybrid"];
  const studentCities = student.preferredCities || [];

  // Work Mode Score (50 pts)
  let modePoints = 25;
  if (job.workMode === "Remote" && (studentWorkModes.includes("Remote") || studentCities.includes("Remote"))) {
    modePoints = 50;
  } else if (studentWorkModes.includes(job.workMode)) {
    modePoints = 50;
  } else if (job.workMode === "Hybrid" && studentWorkModes.includes("In-Person")) {
    modePoints = 42;
  } else if (job.workMode === "In-Person" && studentWorkModes.includes("Hybrid")) {
    modePoints = 35;
  }

  // Location/City Score (50 pts)
  let cityPoints = 20;
  if (job.workMode === "Remote") {
    cityPoints = 50;
  } else {
    const jobCity = job.location.split(",")[0].trim().toLowerCase();
    const cityMatch = studentCities.some(c => c.toLowerCase().includes(jobCity));
    if (cityMatch) {
      cityPoints = 50;
    } else if (studentCities.includes("Remote") || studentWorkModes.includes("Remote")) {
      cityPoints = 30;
    }
  }

  return Math.min(100, Math.max(20, modePoints + cityPoints));
}

/**
 * Explainable AI Module: Generates concise bullet reasons
 */
export function generateExplainableReasons(student, job, metrics) {
  const reasons = [];

  // 1. Academic insight
  if (metrics.academic.cgpaStatus === "ELIGIBLE") {
    if (parseFloat(metrics.academic.surplus) > 0.25) {
      reasons.push(`Strong academic qualification: Candidate's ${student.cgpa} CGPA well exceeds the ${job.minCgpa} role minimum (+${metrics.academic.surplus} surplus).`);
    } else {
      reasons.push(`Meets academic benchmark: Candidate's ${student.cgpa} CGPA satisfies the role's ${job.minCgpa} minimum cutoff.`);
    }
  } else {
    reasons.push(`Academic shortfall: Current CGPA (${student.cgpa}) is ${Math.abs(metrics.academic.surplus)} points below the preferred ${job.minCgpa} threshold.`);
  }

  // 2. Semantic alignment insight
  if (metrics.semanticScore >= 85) {
    reasons.push(`High semantic text similarity (${metrics.semanticScore}%): Resume coursework, projects, and research context strongly parallel ${job.company}'s ${job.department} scope.`);
  } else if (metrics.semanticScore >= 70) {
    reasons.push(`Solid contextual resonance (${metrics.semanticScore}%): Found notable terminology alignment with core engineering responsibilities.`);
  } else {
    reasons.push(`Moderate domain context overlap (${metrics.semanticScore}%): Candidate projects have moderate topical alignment with this role.`);
  }

  // 3. Technical skill overlap insight
  const matchedCount = metrics.skill.exactRequiredCount + metrics.skill.relatedRequiredCount;
  const totalCount = metrics.skill.totalRequiredCount;
  if (matchedCount >= totalCount) {
    reasons.push(`Complete core stack coverage: Matched ${matchedCount}/${totalCount} essential technical competencies (${job.requiredSkills.slice(0, 3).join(", ")}).`);
  } else if (matchedCount > 0) {
    reasons.push(`Direct stack match on ${matchedCount} of ${totalCount} required skills: Demonstrated capability in ${metrics.skill.matchedRequired.slice(0, 3).join(", ")}.`);
  } else {
    reasons.push(`Skill divergence: Requires foundational ramp-up in ${job.requiredSkills.slice(0, 3).join(", ")}.`);
  }

  // 4. Logistics/Work mode insight
  if (metrics.locationScore >= 80) {
    reasons.push(`Seamless logistical fit: Preferred work style and city alignment matches ${job.location} (${job.workMode}).`);
  }

  return reasons.slice(0, 4);
}

/**
 * Hybrid Multi-Criteria Composite Scoring Engine
 * Weights:
 * - Semantic Context: 35%
 * - Exact & Related Skills: 25%
 * - Academic Eligibility: 15%
 * - Domain Interest: 15%
 * - Location Compatibility: 10%
 */
export function evaluateInternshipMatch(student, job, customWeights = null) {
  const weights = customWeights || {
    semantic: 0.35,
    skills: 0.25,
    academic: 0.15,
    domain: 0.15,
    location: 0.10
  };

  const semanticScore = computeSemanticScore(student, job);
  const skill = computeSkillMatch(student.skills, job.requiredSkills, job.preferredSkills);
  const academic = computeAcademicEligibility(student, job);
  const domainScore = computeDomainAlignment(student.domains, job.domains);
  const locationScore = computeLocationCompatibility(student, job);

  // Weighted sum calculation
  const compositeScore = Math.round(
    (semanticScore * weights.semantic) +
    (skill.score * weights.skills) +
    (academic.score * weights.academic) +
    (domainScore * weights.domain) +
    (locationScore * weights.location)
  );

  const finalScore = Math.min(100, Math.max(15, compositeScore));

  const metrics = {
    semanticScore,
    skill,
    academic,
    domainScore,
    locationScore
  };

  const explainableReasons = generateExplainableReasons(student, job, metrics);

  // Map missing skills to targeted learning paths
  const skillGaps = skill.missingRequired.map(s => {
    const info = job.learningPaths?.[s] || {
      course: `${s} Fundamentals & Applied Project Lab`,
      estHours: "16 hrs",
      level: "Required Competency"
    };
    return {
      skill: s,
      isCritical: true,
      ...info
    };
  });

  // Also include top missing preferred skills
  skill.missingPreferred.slice(0, 2).forEach(s => {
    const info = job.learningPaths?.[s] || {
      course: `Advanced ${s} Architecture & Practices`,
      estHours: "12 hrs",
      level: "Preferred Bonus"
    };
    skillGaps.push({
      skill: s,
      isCritical: false,
      ...info
    });
  });

  return {
    job,
    finalScore,
    subScores: {
      semantic: { score: semanticScore, weighted: +(semanticScore * weights.semantic).toFixed(1), weight: Math.round(weights.semantic * 100) },
      skills: { score: skill.score, weighted: +(skill.score * weights.skills).toFixed(1), weight: Math.round(weights.skills * 100) },
      academic: { score: academic.score, weighted: +(academic.score * weights.academic).toFixed(1), weight: Math.round(weights.academic * 100) },
      domain: { score: domainScore, weighted: +(domainScore * weights.domain).toFixed(1), weight: Math.round(weights.domain * 100) },
      location: { score: locationScore, weighted: +(locationScore * weights.location).toFixed(1), weight: Math.round(weights.location * 100) }
    },
    metrics,
    explainableReasons,
    skillGaps
  };
}

/**
 * Rank an array of internships for a student profile
 */
export function rankInternships(student, internships, customWeights = null) {
  const ranked = internships.map(job => evaluateInternshipMatch(student, job, customWeights));
  return ranked.sort((a, b) => b.finalScore - a.finalScore);
}
