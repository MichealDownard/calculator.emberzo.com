import { useState, useMemo } from "react";
import { PROJECT_TYPES, ADD_ONS } from "./config/pricing";
import { ProjectTypeStep } from "./components/ProjectTypeStep";
import { ScopeStep } from "./components/ScopeStep";
import { AddOnsStep } from "./components/AddOnsStep";
import { ResultCard } from "./components/ResultCard";
import { HourlyRateInput } from "./components/HourlyRateInput";

const DEFAULT_RATE = 45;

function App() {
  const [hourlyRate, setHourlyRate] = useState(DEFAULT_RATE);
  const [projectTypeId, setProjectTypeId] = useState<string | null>(null);
  const [scopeId, setScopeId] = useState<string | null>(null);
  const [addOnIds, setAddOnIds] = useState<Set<string>>(new Set());
  const [quoteChoice, setQuoteChoice] = useState<"min" | "mid" | "max">("mid");

  const projectType = projectTypeId
    ? (PROJECT_TYPES.find((p) => p.id === projectTypeId) ?? null)
    : null;
  const scopeTier =
    projectType && scopeId
      ? (projectType.scopeTiers.find((t) => t.id === scopeId) ?? null)
      : null;

  const { chargeMin, chargeMax, hoursMin, hoursMax } = useMemo(() => {
    if (!scopeTier)
      return { chargeMin: 0, chargeMax: 0, hoursMin: 0, hoursMax: 0 };
    const { min: hMin, max: hMax } = scopeTier.estimatedHours;
    let addOnMin = 0,
      addOnMax = 0;
    addOnIds.forEach((id) => {
      const a = ADD_ONS.find((x) => x.id === id);
      if (a) {
        addOnMin += a.minModifier;
        addOnMax += a.maxModifier;
      }
    });
    return {
      chargeMin: Math.round(hMin * hourlyRate + addOnMin),
      chargeMax: Math.round(hMax * hourlyRate + addOnMax),
      hoursMin: hMin,
      hoursMax: hMax,
    };
  }, [scopeTier, addOnIds, hourlyRate]);

  const onProjectSelect = (id: string) => {
    setProjectTypeId(id);
    setScopeId(null);
    setAddOnIds(new Set());
  };

  const onScopeSelect = (id: string) => setScopeId(id);

  const onAddOnToggle = (id: string) => {
    setAddOnIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-stone-900">
                Freelance rate calculator
              </h1>
              <p className="mt-1 text-sm text-stone-600">
                What you should charge, based on your hourly rate and scope.
              </p>
            </div>
            <HourlyRateInput value={hourlyRate} onChange={setHourlyRate} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr,320px]">
          <div className="space-y-10">
            <ProjectTypeStep
              selectedId={projectTypeId}
              onSelect={onProjectSelect}
            />
            <ScopeStep
              projectType={projectType}
              selectedScopeId={scopeId}
              onSelect={onScopeSelect}
            />
            <AddOnsStep
              projectTypeId={projectTypeId}
              selectedIds={addOnIds}
              onToggle={onAddOnToggle}
            />
          </div>
          <div className="lg:sticky lg:top-6 lg:self-start">
            <ResultCard
              hourlyRate={hourlyRate}
              projectType={projectType}
              scopeTier={scopeTier}
              addOnIds={addOnIds}
              chargeMin={chargeMin}
              chargeMax={chargeMax}
              hoursMin={hoursMin}
              hoursMax={hoursMax}
              quoteChoice={quoteChoice}
              onQuoteChoice={setQuoteChoice}
            />
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-stone-500">
          Ranges reflect UK freelancer-to-small-agency pricing. Your rate may
          vary by location and complexity. Built by{" "}
          <a
            href="https://emberzo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:underline"
          >
            Emberzo
          </a>
          .
        </p>
      </main>
    </div>
  );
}

export default App;
