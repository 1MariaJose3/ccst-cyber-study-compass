import { describe, expect, it } from "vitest";
import {
  EXAM_QUESTIONS,
  PRACTICE_FILTERS,
  STUDY_DOMAINS,
  calculateDomainProgress,
  filterIdForDomain,
  filterQuestions,
  withCorrectAnswer,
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

describe("Practice search and domain filters", () => {
  it("offers exactly the requested filter chips in order", () => {
    expect(PRACTICE_FILTERS.map((filter) => filter.label)).toEqual([
      "Todos",
      "Redes",
      "Endpoints",
      "Vulnerabilidades",
      "Incidentes",
    ]);
  });

  it("keeps every question under Todos", () => {
    expect(filterQuestions(EXAM_QUESTIONS, { query: "", filterId: "todos" })).toHaveLength(
      EXAM_QUESTIONS.length,
    );
  });

  it("restricts each domain filter to its own questions", () => {
    const redes = filterQuestions(EXAM_QUESTIONS, { query: "", filterId: "redes" });
    expect(redes.length).toBeGreaterThan(0);
    expect(redes.every((question) => question.domainId === 2)).toBe(true);

    const incidentes = filterQuestions(EXAM_QUESTIONS, { query: "", filterId: "incidentes" });
    expect(incidentes.every((question) => question.domainId === 5)).toBe(true);

    const vulnerabilidades = filterQuestions(EXAM_QUESTIONS, {
      query: "",
      filterId: "vulnerabilidades",
    });
    expect(vulnerabilidades.every((question) => question.domainId === 4)).toBe(true);
  });

  it("returns at least one question for every filter chip", () => {
    for (const filter of PRACTICE_FILTERS) {
      const matches = filterQuestions(EXAM_QUESTIONS, { query: "", filterId: filter.id });
      expect(matches.length, `filtro ${filter.label}`).toBeGreaterThan(0);
    }
  });

  it("matches the search text against prompt, options and explanation", () => {
    const ids = filterQuestions(EXAM_QUESTIONS, { query: "ransomware", filterId: "todos" }).map(
      (question) => question.id,
    );
    expect(ids).toEqual(["q-domain-5", "q-domain-5-c"]);
  });

  it("ignores accents when searching", () => {
    const ids = filterQuestions(EXAM_QUESTIONS, { query: "contrasena", filterId: "todos" }).map(
      (question) => question.id,
    );
    expect(ids).toContain("q-domain-5");
    expect(ids).toContain("q-domain-1-b");
  });

  it("combines the search text with the active domain filter", () => {
    const inRedes = filterQuestions(EXAM_QUESTIONS, { query: "vlan", filterId: "redes" });
    expect(inRedes.map((question) => question.id)).toEqual(["q-domain-2-b"]);

    const inIncidentes = filterQuestions(EXAM_QUESTIONS, { query: "vlan", filterId: "incidentes" });
    expect(inIncidentes).toHaveLength(0);
  });

  it("maps a study domain card to its filter chip", () => {
    expect(filterIdForDomain(2)).toBe("redes");
    expect(filterIdForDomain(3)).toBe("endpoints");
    expect(filterIdForDomain(4)).toBe("vulnerabilidades");
    expect(filterIdForDomain(5)).toBe("incidentes");
    // Principios de Seguridad Esenciales has no dedicated chip: it stays under Todos.
    expect(filterIdForDomain(1)).toBe("todos");
  });
});

describe("Correct answer counter", () => {
  const question = EXAM_QUESTIONS.find((item) => item.id === "q-domain-2");
  if (!question) throw new Error("q-domain-2 is missing from the question bank");

  it("does not count a wrong answer", () => {
    const wrongOption = question.correctIndex === 0 ? 1 : 0;
    const next = withCorrectAnswer(new Set(), question, wrongOption);
    expect(next.size).toBe(0);
  });

  it("counts a correct answer once and keeps the previous ones", () => {
    const first = withCorrectAnswer(new Set(["q-domain-1"]), question, question.correctIndex);
    expect(first.size).toBe(2);
    expect(first.has("q-domain-2")).toBe(true);

    const repeated = withCorrectAnswer(first, question, question.correctIndex);
    expect(repeated.size).toBe(2);
  });
});
