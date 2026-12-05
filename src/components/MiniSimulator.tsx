import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXAM_QUESTIONS } from "@/data/ccst-content";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

interface MiniSimulatorProps {
  currentIndex: number;
  selectedOption: number | null;
  onSelectOption: (optionIndex: number) => void;
  onNextQuestion: () => void;
}

export function MiniSimulator({
  currentIndex,
  selectedOption,
  onSelectOption,
  onNextQuestion,
}: MiniSimulatorProps) {
  const question = EXAM_QUESTIONS[currentIndex] ?? EXAM_QUESTIONS[0];
  if (!question) return null;

  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  return (
    <section id="simulador" className="scroll-mt-24 border-y border-border bg-surface-subtle py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Mini Simulador Interactivo
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Pon a prueba tus conocimientos con preguntas estilo examen y retroalimentación inmediata.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-muted-foreground">
            Pregunta {currentIndex + 1} de {EXAM_QUESTIONS.length}
          </span>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="rounded-md bg-cyan-surface px-2.5 py-1 font-mono text-xs font-medium text-cyan-foreground">
              {question.domainTitle}
            </span>
          </div>

          <h3 className="text-lg font-semibold leading-relaxed text-card-foreground sm:text-xl">
            {question.prompt}
          </h3>

          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
            {question.options.map((optionText, index) => {
              const letter = OPTION_LETTERS[index] ?? String(index + 1);
              const isSelected = selectedOption === index;
              const isCorrectOption = index === question.correctIndex;

              let optionClasses =
                "border-border bg-background hover:border-accent/80 hover:bg-surface-subtle text-foreground";
              if (hasAnswered) {
                if (isCorrectOption) {
                  optionClasses = "border-success bg-success-surface text-foreground";
                } else if (isSelected) {
                  optionClasses = "border-destructive bg-destructive-surface text-foreground";
                } else {
                  optionClasses = "border-border/70 bg-background/60 text-muted-foreground";
                }
              }

              return (
                <button
                  key={optionText}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={hasAnswered}
                  onClick={() => onSelectOption(index)}
                  className={`flex w-full items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default sm:text-base ${optionClasses}`}
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-card font-mono text-xs font-medium text-foreground">
                    {letter}
                  </span>
                  <span className="flex-1 leading-snug">{optionText}</span>
                  {hasAnswered && isCorrectOption && (
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                  )}
                  {hasAnswered && isSelected && !isCorrectOption && (
                    <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-6 rounded-lg border p-4 ${
                isCorrect
                  ? "border-success/50 bg-success-surface"
                  : "border-destructive/50 bg-destructive-surface"
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                    <span className="text-success">Respuesta correcta</span>
                  </>
                ) : (
                  <>
                    <XCircle className="size-4 text-destructive" aria-hidden="true" />
                    <span className="text-destructive">Respuesta incorrecta</span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                {question.explanation}
              </p>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
            <p className="text-xs text-muted-foreground">
              {hasAnswered
                ? "Revisa la explicación y avanza al siguiente escenario."
                : "Selecciona una de las cuatro opciones para validar tu respuesta."}
            </p>
            <Button type="button" onClick={onNextQuestion} className="shrink-0">
              Siguiente pregunta
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}