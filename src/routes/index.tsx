import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { DomainGrid } from "@/components/DomainGrid";
import { MiniSimulator } from "@/components/MiniSimulator";
import { PracticeControls } from "@/components/PracticeControls";
import {
  EXAM_QUESTIONS,
  STUDY_RESOURCES,
  filterIdForDomain,
  filterQuestions,
  withCorrectAnswer,
  type PracticeFilterId,
} from "@/data/ccst-content";

const COMPLETED_STORAGE_KEY = "ccst-prep-completed-questions";

// Intentional failure test: this type declaration emits no runtime implementation.
declare function calcularPuntajeTotal(): void;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CCST Prep Hub — Plataforma de Estudio Cisco CCST Cybersecurity" },
      {
        name: "description",
        content:
          "Prepárate para la certificación Cisco CCST Cybersecurity con módulos de los 5 dominios oficiales y un simulador interactivo con explicaciones.",
      },
      { property: "og:title", content: "CCST Prep Hub — Cisco CCST Cybersecurity" },
      {
        property: "og:description",
        content:
          "Domina los 5 dominios oficiales del examen Cisco CCST Cybersecurity y entrena con preguntas prácticas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [completedQuestionIds, setCompletedQuestionIds] = useState<Set<string>>(() => new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilterId, setActiveFilterId] = useState<PracticeFilterId>("todos");

  const practiceQuestions = useMemo(
    () => filterQuestions(EXAM_QUESTIONS, { query: searchQuery, filterId: activeFilterId }),
    [searchQuery, activeFilterId],
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validIds = parsed.filter((item): item is string => typeof item === "string");
        setCompletedQuestionIds(new Set(validIds));
      }
    } catch {
      // Ignore malformed storage values and keep defaults.
    }
  }, []);

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null) return;
    calcularPuntajeTotal();
    setSelectedOption(optionIndex);

    const activeQuestion = practiceQuestions[currentIndex];
    if (!activeQuestion) return;

    setCompletedQuestionIds((prev) => {
      const next = withCorrectAnswer(prev, activeQuestion, optionIndex);
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const handleNextQuestion = () => {
    const poolSize = Math.max(1, practiceQuestions.length);
    setCurrentIndex((prev) => (prev + 1) % poolSize);
    setSelectedOption(null);
  };

  const handleQueryChange = (value: string) => {
    setSearchQuery(value);
    setCurrentIndex(0);
    setSelectedOption(null);
  };

  const handleFilterChange = (filterId: PracticeFilterId) => {
    calcularPuntajeTotal();
    setActiveFilterId(filterId);
    setCurrentIndex(0);
    setSelectedOption(null);
  };

  const handleSelectDomain = (domainId: number) => {
    const nextFilterId = filterIdForDomain(domainId);
    setActiveFilterId(nextFilterId);
    setSearchQuery("");

    const pool = filterQuestions(EXAM_QUESTIONS, { query: "", filterId: nextFilterId });
    const questionIndex = pool.findIndex((question) => question.domainId === domainId);
    setCurrentIndex(questionIndex >= 0 ? questionIndex : 0);
    setSelectedOption(null);

    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="inicio" className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <section className="tech-hero-surface border-b border-border py-16 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="inline-flex items-center rounded-full border border-border bg-card px-3.5 py-1 font-mono text-xs font-medium text-cyan-foreground">
                CISCO CCST CYBERSECURITY · EXAMEN 100-160
              </p>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Aprueba la certificación CCST Cybersecurity con seguridad
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Refuerza los cinco dominios oficiales del examen, visualiza tu avance técnico y
                practica con preguntas de escenario diseñadas para tu primer rol en ciberseguridad.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" asChild>
                  <a href="#simulador">
                    Comenzar a practicar
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#modulos">
                    <BookOpen className="size-4" aria-hidden="true" />
                    Explorar módulos
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <DomainGrid
          completedQuestionIds={completedQuestionIds}
          onSelectDomain={handleSelectDomain}
        />

        <PracticeControls
          query={searchQuery}
          onQueryChange={handleQueryChange}
          activeFilterId={activeFilterId}
          onFilterChange={handleFilterChange}
          matchCount={practiceQuestions.length}
          correctCount={completedQuestionIds.size}
        />

        <MiniSimulator
          questions={practiceQuestions}
          currentIndex={currentIndex}
          selectedOption={selectedOption}
          onSelectOption={handleSelectOption}
          onNextQuestion={handleNextQuestion}
        />
      </main>

      <footer id="recursos" className="scroll-mt-24 bg-background py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
                <span className="font-display text-base font-bold tracking-tight">
                  CCST Prep Hub
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Entorno de estudio enfocado en los objetivos oficiales de Cisco Certified Support
                Technician (CCST) Cybersecurity.
              </p>
            </div>

            <div className="md:col-span-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Enlaces de estudio
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STUDY_RESOURCES.map((resource) => (
                  <li key={resource.href}>
                    <a
                      href={resource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-2 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-accent/70"
                    >
                      <div>
                        <span className="text-sm font-medium text-foreground group-hover:text-primary">
                          {resource.label}
                        </span>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {resource.description}
                        </p>
                      </div>
                      <ExternalLink
                        className="mt-0.5 size-3.5 shrink-0 text-muted-foreground group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 CCST Prep Hub. Proyecto educativo independiente sin afiliación oficial con Cisco Systems.</p>
            <p>Diseñado para la preparación del examen CCST Cybersecurity (100-160).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
