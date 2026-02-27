import type { ProjectType, ScopeTier, AddOn } from '../config/pricing';
import { ADD_ONS } from '../config/pricing';
import { formatGBP, roundToQuote } from '../lib/format';

export type QuoteChoice = 'min' | 'mid' | 'max';

interface ResultCardProps {
  hourlyRate: number;
  projectType: ProjectType | null;
  scopeTier: ScopeTier | null;
  addOnIds: Set<string>;
  chargeMin: number;
  chargeMax: number;
  hoursMin: number;
  hoursMax: number;
  quoteChoice: QuoteChoice;
  onQuoteChoice: (choice: QuoteChoice) => void;
}

export function ResultCard({
  hourlyRate,
  projectType,
  scopeTier,
  addOnIds,
  chargeMin,
  chargeMax,
  hoursMin,
  hoursMax,
  quoteChoice,
  onQuoteChoice,
}: ResultCardProps) {
  const hasSelection = projectType && scopeTier;
  const selectedAddOns = Array.from(addOnIds)
    .map((id) => ADD_ONS.find((a) => a.id === id))
    .filter(Boolean) as AddOn[];

  const unitLabel = projectType?.unit === 'month' ? 'per month' : 'per project';
  const hoursLabel = projectType?.unit === 'month' ? 'hours/month' : 'hours';

  const quotePrice = (() => {
    if (chargeMin === 0 && chargeMax === 0) return 0;
    const raw = quoteChoice === 'min' ? chargeMin : quoteChoice === 'max' ? chargeMax : (chargeMin + chargeMax) / 2;
    return roundToQuote(raw);
  })();

  return (
    <aside className="rounded-2xl border-2 border-stone-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
        Your quote
      </h3>
      {hasSelection ? (
        <>
          <p className="mt-3 text-3xl font-bold tabular-nums text-stone-900 sm:text-4xl">
            {formatGBP(quotePrice)}
          </p>
          <p className="mt-1 text-sm text-stone-600">{unitLabel}</p>

          <div className="mt-3 flex rounded-lg border border-stone-200 p-0.5">
            {(
              [
                { value: 'min' as const, label: 'Min' },
                { value: 'mid' as const, label: 'Mid' },
                { value: 'max' as const, label: 'Max' },
              ] as const
            ).map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => onQuoteChoice(value)}
                className={`flex-1 rounded-md py-1.5 text-sm font-medium transition ${
                  quoteChoice === value
                    ? 'bg-amber-100 text-amber-900'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-stone-500">
            Range: {formatGBP(chargeMin)} – {formatGBP(chargeMax)}
          </p>

          <p className="mt-3 text-sm text-stone-500">
            Based on ~{Math.round(hoursMin)}–{Math.round(hoursMax)} {hoursLabel} at{' '}
            {formatGBP(hourlyRate)}/hr
          </p>
          {(selectedAddOns.length > 0 || scopeTier) && (
            <ul className="mt-4 space-y-1 border-t border-stone-200 pt-4 text-sm text-stone-600">
              {scopeTier && (
                <li>
                  Base ({scopeTier.label}): ~{scopeTier.estimatedHours.min}–
                  {scopeTier.estimatedHours.max} hrs × {formatGBP(hourlyRate)}/hr
                </li>
              )}
              {selectedAddOns.map((addon) => (
                <li key={addon.id}>
                  {addon.label}: +{formatGBP(addon.minModifier)} – {formatGBP(addon.maxModifier)}
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p className="mt-2 text-stone-500">
          Select a project type and scope to see your quote price.
        </p>
      )}
    </aside>
  );
}
