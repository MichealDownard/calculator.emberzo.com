import { getAddOnsForProject } from "../config/pricing";
import { formatGBP } from "../lib/format";

interface AddOnsStepProps {
  projectTypeId: string | null;
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
}

export function AddOnsStep({
  projectTypeId,
  selectedIds,
  onToggle,
}: AddOnsStepProps) {
  const addOns = getAddOnsForProject(projectTypeId);
  if (addOns.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-stone-800">3. Add-ons</h2>
      <p className="text-sm text-stone-600">
        Optional extras that add to the base price.
      </p>
      <div className="flex flex-wrap gap-3">
        {addOns.map((addon) => {
          const isSelected = selectedIds.has(addon.id);
          return (
            <label
              key={addon.id}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 px-3 py-2 transition focus-within:ring-2 focus-within:ring-amber-500 focus-within:ring-offset-2 ${
                isSelected
                  ? "border-amber-500 bg-amber-50"
                  : "border-stone-200 bg-white hover:border-stone-300"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggle(addon.id)}
                className="h-4 w-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-stone-800">
                {addon.label}
              </span>
              <span className="text-xs text-stone-500">
                +{formatGBP(addon.minModifier)} – {formatGBP(addon.maxModifier)}
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
