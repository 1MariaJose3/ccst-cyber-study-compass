import { CheckCircle2, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PRACTICE_FILTERS, type PracticeFilterId } from "@/data/ccst-content";

interface PracticeControlsProps {
  query: string;
  onQueryChange: (value: string) => void;
  activeFilterId: PracticeFilterId;
  onFilterChange: (filterId: PracticeFilterId) => void;
  matchCount: number;
  correctCount: number;
}

export function PracticeControls({
  query,
  onQueryChange,
  activeFilterId,
  onFilterChange,
  matchCount,
  correctCount,
}: PracticeControlsProps) {
  const isFiltered = query.trim().length > 0 || activeFilterId !== "todos";

  return (
    <section
      id="filtros"
      aria-label="Búsqueda y filtros de práctica"
      className="scroll-mt-24 border-t border-border bg-surface-subtle pt-14 sm:pt-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-card p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Buscar preguntas: ransomware, VLAN, cifrado…"
                aria-label="Buscar preguntas de práctica"
                className="h-10 rounded-lg bg-background pl-9 pr-9"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => onQueryChange("")}
                  aria-label="Borrar la búsqueda"
                  className="absolute right-2.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-lg border border-success/40 bg-success-surface px-3 py-2 text-sm font-medium">
                <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                <span className="font-mono">{correctCount}</span>
                <span className="text-muted-foreground">respuestas correctas</span>
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {matchCount} {matchCount === 1 ? "pregunta" : "preguntas"}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="sr-only">Filtrar preguntas por dominio</span>
            {PRACTICE_FILTERS.map((filter) => {
              const isActive = filter.id === activeFilterId;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(filter.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-accent/70 hover:text-foreground"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}

            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  onQueryChange("");
                  onFilterChange("todos");
                }}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-3" aria-hidden="true" />
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
