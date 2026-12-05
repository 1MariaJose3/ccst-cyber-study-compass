import { Laptop, Network, ScanSearch, ShieldCheck, Siren, type LucideIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  STUDY_DOMAINS,
  calculateDomainProgress,
  type DomainLevel,
  type StudyDomain,
} from "@/data/ccst-content";

const DOMAIN_ICONS: Record<number, LucideIcon> = {
  1: ShieldCheck,
  2: Network,
  3: Laptop,
  4: ScanSearch,
  5: Siren,
};

function levelBadgeClass(level: DomainLevel): string {
  switch (level) {
    case "Fundamentos":
      return "bg-cyan-surface text-cyan-foreground";
    case "Intermedio":
      return "bg-secondary text-secondary-foreground";
    case "Avanzado":
      return "bg-primary/10 text-primary";
  }
}

interface DomainGridProps {
  completedQuestionIds: ReadonlySet<string>;
  onSelectDomain: (domainId: number) => void;
}

export function DomainGrid({ completedQuestionIds, onSelectDomain }: DomainGridProps) {
  return (
    <section id="modulos" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Dominios de Estudio Oficiales
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Recorre los cinco bloques del temario CCST Cybersecurity. Selecciona cualquier módulo
            para practicar una pregunta directa en el simulador.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STUDY_DOMAINS.map((domain: StudyDomain) => {
            const Icon = DOMAIN_ICONS[domain.id] ?? ShieldCheck;
            const progress = calculateDomainProgress(domain, completedQuestionIds);

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => onSelectDomain(domain.id)}
                className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-accent/70 hover:shadow-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-cyan-surface text-cyan-foreground">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        DOMINIO {domain.code}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${levelBadgeClass(domain.level)}`}
                    >
                      {domain.level}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary">
                    {domain.id}. {domain.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {domain.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-border/70 pt-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-muted-foreground">Progreso de dominio</span>
                    <span className="font-mono font-medium text-foreground">{progress}%</span>
                  </div>
                  <Progress
                    value={progress}
                    aria-label={`Progreso de ${domain.title}: ${progress}%`}
                    className="h-2 bg-muted [&>div]:bg-accent"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}