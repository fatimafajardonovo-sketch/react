import type {Worker} from "../types/workers";

interface WorkerCardProps {
    work: Worker;

}
function WorkerCard({work}: WorkerCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-blue-600">
            {work.role}
          </p>
          <h3 className="text-xl font-bold text-slate-900">{work.name}</h3>
          <a
            className="mt-1 block break-all text-sm text-slate-500 hover:text-blue-700"
            href={`mailto:${work.email}`}
          >
            {work.email}
          </a>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            work.available
              ? "bg-emerald-100 text-emerald-800"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {work.available ? "Disponible" : "Ocupado"}
        </span>
      </header>

      <p className="mb-5 text-sm leading-relaxed text-slate-600">
        {work.description}
      </p>

      <div className="mb-5">
        <h4 className="mb-2 text-sm font-semibold text-slate-800">Habilidades</h4>
        <div className="flex flex-wrap gap-2">
          {work.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-auto border-t border-slate-100 pt-3 text-sm text-slate-500">
        {work.projects.length} {work.projects.length === 1 ? "proyecto" : "proyectos"}
      </p>
    </article>
  );
}
export default WorkerCard;