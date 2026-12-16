import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  tokenizeText,
  calculateCosineSimilarity,
  computeSemanticScore,
  computeSkillMatch,
  computeAcademicEligibility,
  computeDomainAlignment,
  computeLocationCompatibility,
  generateExplainableReasons,
  evaluateInternshipMatch,
  rankInternships
} from "./rankingEngine.js";
import { INTERNSHIPS_DATA } from "../data/internships.js";
import { EMPTY_USER_PROFILE } from "../data/demoProfiles.js";

describe("tokenizeText", () => {
  it("normalizes case, preserves technical characters, and removes stopwords", () => {
    const tokens = tokenizeText("Built REST APIs with Node.js and C++ for the team!");
    assert.deepEqual(tokens, ["built", "rest", "apis", "node.js", "c++"]);
  });

  it("returns an empty array for empty or nullish input", () => {
    assert.deepEqual(tokenizeText(""), []);
    assert.deepEqual(tokenizeText(null), []);
    assert.deepEqual(tokenizeText(undefined), []);
  });
});

describe("calculateCosineSimilarity", () => {
  it("returns 1 for identical vectors and 0 for orthogonal or zero vectors", () => {
    const identical = calculateCosineSimilarity([1, 2, 3], [1, 2, 3]);
    assert.ok(Math.abs(identical - 1) < 1e-9);

    assert.equal(calculateCosineSimilarity([1, 0], [0, 1]), 0);
    assert.equal(calculateCosineSimilarity([0, 0], [1, 2]), 0);
  });
});

describe("computeSemanticScore", () => {
  it("returns neutral fallback 50 when both corpora have no tokens", () => {
    const score = computeSemanticScore(
      {},
      { title: "", department: "", description: "" }
    );
    assert.equal(score, 50);
  });

  it("scores a relevant ML profile higher than an unrelated profile for an AI role", () => {
    const aiJob = INTERNSHIPS_DATA[0];
    const strongMlStudent = {
      ...EMPTY_USER_PROFILE,
      major: "Computer Science",
      domains: ["Data Science & AI", "Research"],
      skills: ["Python", "PyTorch", "Transformers", "NLP", "Git", "Deep Learning"],
      resumeText: "Implemented mechanistic interpretability probes and distributed PyTorch LLM evaluation pipelines."
    };
    const unrelatedStudent = {
      ...EMPTY_USER_PROFILE,
      major: "Mechanical Engineering",
      domains: ["CAD"],
      skills: ["SolidWorks", "AutoCAD"],
      resumeText: "Designed thermal HVAC duct layouts and mechanical brackets."
    };

    const strongScore = computeSemanticScore(strongMlStudent, aiJob);
    const weakScore = computeSemanticScore(unrelatedStudent, aiJob);

    assert.ok(strongScore > weakScore);
    assert.ok(strongScore >= 25 && strongScore <= 99);
    assert.ok(weakScore >= 25 && weakScore <= 99);
  });
});

describe("computeSkillMatch", () => {
  it("counts exact case-insensitive matches and taxonomy-related matches", () => {
    const result = computeSkillMatch(
      ["python", "Transformers", "git", "CUDA"],
      ["Python", "PyTorch", "Git", "Docker"],
      ["CUDA", "RLHF"]
    );

    assert.equal(result.exactRequiredCount, 2);
    assert.equal(result.relatedRequiredCount, 1);
    assert.equal(result.totalRequiredCount, 4);
    assert.ok(result.matchedRequired.includes("PyTorch (Taxonomy Match)"));
    assert.deepEqual(result.missingRequired, ["Docker"]);
    assert.deepEqual(result.matchedPreferred, ["CUDA"]);
    assert.deepEqual(result.missingPreferred, ["RLHF"]);
    assert.ok(result.score >= 10 && result.score <= 100);
  });
});

describe("computeAcademicEligibility", () => {
  it("marks ELIGIBLE with full score bonus when CGPA, major, and grad year align", () => {
    const job = {
      minCgpa: 3.3,
      targetMajors: ["Computer Science", "Software Engineering"],
      graduationYears: [2026, 2027]
    };
    const student = { cgpa: 3.85, major: "Computer Science", gradYear: 2026 };
    const result = computeAcademicEligibility(student, job);

    assert.equal(result.cgpaStatus, "ELIGIBLE");
    assert.equal(result.surplus, "0.55");
    assert.equal(result.majorMatched, true);
    assert.equal(result.gradYearMatched, true);
    assert.equal(result.score, 100);
  });

  it("marks DEFICIT when CGPA is below threshold and clamps score at minimum 15", () => {
    const job = {
      minCgpa: 3.8,
      targetMajors: ["Electrical Engineering"],
      graduationYears: [2025]
    };
    const student = { cgpa: 2.5, major: "History", gradYear: 2028 };
    const result = computeAcademicEligibility(student, job);

    assert.equal(result.cgpaStatus, "DEFICIT");
    assert.equal(result.majorMatched, false);
    assert.equal(result.gradYearMatched, false);
    assert.ok(result.score >= 15 && result.score < 60);
  });
});

describe("computeDomainAlignment", () => {
  it("handles empty, multi-match, single-match, partial affinity, and mismatch cases", () => {
    assert.equal(computeDomainAlignment([], ["Data Science & AI"]), 50);
    assert.equal(
      computeDomainAlignment(["Data Science & AI", "Research"], ["Data Science & AI", "Research"]),
      98
    );
    assert.equal(
      computeDomainAlignment(["Cloud & DevOps"], ["Cloud & DevOps", "FinTech"]),
      85
    );
    assert.equal(
      computeDomainAlignment(["Data Engineering"], ["Generative AI"]),
      72
    );
    assert.equal(
      computeDomainAlignment(["Embedded Hardware"], ["Frontend UI"]),
      38
    );
  });
});

describe("computeLocationCompatibility", () => {
  it("scores 100 for Remote roles and exact city matches, and degrades gracefully otherwise", () => {
    const remoteScore = computeLocationCompatibility(
      { workModes: ["Remote"], preferredCities: ["Remote"] },
      { workMode: "Remote", location: "Seattle, WA" }
    );
    assert.equal(remoteScore, 100);

    const exactCityScore = computeLocationCompatibility(
      { workModes: ["Hybrid"], preferredCities: ["San Francisco"] },
      { workMode: "Hybrid", location: "San Francisco, CA" }
    );
    assert.equal(exactCityScore, 100);

    const mismatchScore = computeLocationCompatibility(
      { workModes: ["Remote"], preferredCities: ["Austin"] },
      { workMode: "In-Person", location: "Palo Alto, CA" }
    );
    assert.ok(mismatchScore >= 20 && mismatchScore < 80);
  });
});

describe("generateExplainableReasons", () => {
  it("returns up to 4 concise diagnostic reasons", () => {
    const reasons = generateExplainableReasons(
      { cgpa: 3.7 },
      { company: "Stripe", department: "Payments Core", minCgpa: 3.3, requiredSkills: ["TypeScript", "Node.js"], location: "Seattle, WA", workMode: "Remote" },
      {
        semanticScore: 88,
        locationScore: 100,
        academic: { cgpaStatus: "ELIGIBLE", surplus: "0.40" },
        skill: { exactRequiredCount: 2, relatedRequiredCount: 0, totalRequiredCount: 2, matchedRequired: ["TypeScript", "Node.js"] }
      }
    );

    assert.equal(reasons.length, 4);
    assert.ok(reasons[0].includes("Strong academic qualification"));
    assert.ok(reasons[2].includes("Complete core stack coverage"));
  });
});

describe("evaluateInternshipMatch & rankInternships", () => {
  it("computes composite scores, default weights, and skill gaps", () => {
    const job = INTERNSHIPS_DATA[1]; // Stripe Backend SWE
    const student = {
      ...EMPTY_USER_PROFILE,
      cgpa: 3.6,
      gradYear: 2026,
      major: "Computer Science",
      workModes: ["Remote"],
      preferredCities: ["Remote"],
      domains: ["Full-Stack Development", "Distributed Systems"],
      skills: ["TypeScript", "Node.js", "REST APIs", "Git"],
      resumeText: "Built scalable REST APIs and asynchronous Node.js microservices."
    };

    const evaluation = evaluateInternshipMatch(student, job);

    assert.equal(evaluation.subScores.semantic.weight, 35);
    assert.equal(evaluation.subScores.skills.weight, 25);
    assert.equal(evaluation.subScores.academic.weight, 15);
    assert.equal(evaluation.subScores.domain.weight, 15);
    assert.equal(evaluation.subScores.location.weight, 10);
    assert.ok(evaluation.finalScore >= 15 && evaluation.finalScore <= 100);
    assert.ok(evaluation.skillGaps.some(g => g.skill === "PostgreSQL" && g.isCritical === true));
  });

  it("supports custom weights and sorts internships in descending finalScore order", () => {
    const mlStudent = {
      ...EMPTY_USER_PROFILE,
      cgpa: 3.8,
      gradYear: 2026,
      major: "Computer Science",
      workModes: ["Hybrid"],
      preferredCities: ["San Francisco"],
      domains: ["Data Science & AI", "Computer Vision & NLP", "Research"],
      skills: ["Python", "PyTorch", "Transformers", "NLP", "Git", "Deep Learning"],
      resumeText: "PyTorch transformer interpretability and LLM safety benchmarks."
    };

    const ranked = rankInternships(mlStudent, INTERNSHIPS_DATA);
    assert.equal(ranked.length, INTERNSHIPS_DATA.length);
    assert.equal(ranked[0].job.id, "int-1");

    for (let i = 1; i < ranked.length; i++) {
      assert.ok(ranked[i - 1].finalScore >= ranked[i].finalScore);
    }

    const customWeights = { semantic: 0.5, skills: 0.2, academic: 0.1, domain: 0.1, location: 0.1 };
    const customEval = evaluateInternshipMatch(mlStudent, INTERNSHIPS_DATA[0], customWeights);
    assert.equal(customEval.subScores.semantic.weight, 50);
  });
});
