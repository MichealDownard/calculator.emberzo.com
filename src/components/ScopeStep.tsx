import type { ProjectType } from "../config/pricing";

interface ScopeStepProps {
  projectType: ProjectType | null;
  selectedScopeId: string | null;
  onSelect: (scopeId: string) => void;
}

export function ScopeStep({
  projectType,
  selectedScopeId,
  onSelect,
}: ScopeStepProps) {
  if (!projectType) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-stone-800">2. Scope</h2>
      <p className="text-sm text-stone-600">
        Choose the size that best matches the work.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {projectType.scopeTiers.map((tier) => (
          <button
            key={tier.id}
            type="button"
            onClick={() => onSelect(tier.id)}
            className={`rounded-xl border-2 px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
              selectedScopeId === tier.id
                ? "border-amber-500 bg-amber-50 text-stone-900"
                : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
            }`}
          >
            <span className="font-medium">{tier.label}</span>
            <p className="mt-1 text-sm font-medium text-amber-700">
              ~{tier.estimatedHours.min}–{tier.estimatedHours.max} hrs
              {projectType.unit === "month" ? "/month" : ""}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
