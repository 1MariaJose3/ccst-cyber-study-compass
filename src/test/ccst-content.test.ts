import { describe, expect, it } from "vitest";
import {
  EXAM_QUESTIONS,
  STUDY_DOMAINS,
  calculateDomainProgress,
} from "@/data/ccst-content";

describe("CCST study domains and simulator", () => {
  it("includes all 5 official CCST Cybersecurity domains with valid progress bounds", () => {
    expect(STUDY_DOMAINS).toHaveLength(5);
    for (const domain of STUDY_DOMAINS) {
      expect(domain.initialProgress).toBeGreaterThanOrEqual(0);
      expect(domain.initialProgress).toBeLessThanOrEqual(100);
    }
  });

  it("provides 4 options and a valid correct answer index for every exam question", () => {
    expect(EXAM_QUESTIONS.length).toBeGreaterThanOrEqual(5);
    for (const question of EXAM_QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation.length).toBeGreaterThan(20);
    }
  });

  it("increases domain progress when its simulator question is answered correctly and caps at 100", () => {
    const domain1 = STUDY_DOMAINS[0];
    expect(domain1).toBeDefined();
    if (!domain1) return;

    const before = calculateDomainProgress(domain1, new Set());
    const after = calculateDomainProgress(domain1, new Set(["q-domain-1"]));
    expect(after).toBe(Math.min(100, before + 15));
  });
});