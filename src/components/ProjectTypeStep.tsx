import { PROJECT_TYPES } from '../config/pricing';

interface ProjectTypeStepProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ProjectTypeStep({ selectedId, onSelect }: ProjectTypeStepProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-stone-800">1. Project type</h2>
      <p className="text-sm text-stone-600">
        What kind of work are you pricing?
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {PROJECT_TYPES.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelect(project.id)}
            className={`rounded-xl border-2 px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
              selectedId === project.id
                ? 'border-amber-500 bg-amber-50 text-stone-900'
                : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
            }`}
          >
            <span className="font-medium">{project.label}</span>
            {project.description && (
              <p className="mt-1 text-sm text-stone-500">{project.description}</p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
