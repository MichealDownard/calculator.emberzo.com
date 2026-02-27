interface HourlyRateInputProps {
  value: number;
  onChange: (v: number) => void;
}

export function HourlyRateInput({ value, onChange }: HourlyRateInputProps) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-sm font-medium text-stone-700">My hourly rate</span>
      <span className="text-stone-500">£</span>
      <input
        type="number"
        min={10}
        max={500}
        step={5}
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (!Number.isNaN(n)) onChange(Math.max(0, Math.round(n)));
        }}
        className="w-20 rounded-lg border border-stone-300 px-2 py-1.5 text-right text-sm font-medium tabular-nums focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
      />
      <span className="text-sm text-stone-500">/hr</span>
    </label>
  );
}
