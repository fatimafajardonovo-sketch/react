import type {Worker} from "../types/workers";

interface WorkerCardProps {
    work: Worker;

}
function WorkerCard({work}: WorkerCardProps) {
  return (
    <article className="bg-white border border-slate-200 rounded-b-lg p-3 hover:shadow-2xs transition-shadow">
        {/* Cabecera en la tarjeta: nombre, rol y estado de disponibilidad*/}
        <div className="flex justify-between items-start mb-3">
            <h2 className="font-semibold text-3xl text-slate-700">{work.name}</h2>
            <p className="text-sm">{work.email}</p>
            {/* Operador ternario para seleccionar colores y el texto segun disponibilidad; Si esta disponible una propiedad y si no otras, usamos ? y : */}
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${work.avaiable ? "bg-emerald-100 text-amber-300": "bg-slate-300 text-slate-600" }`}> 
                {work.avaiable ? "Disponible" : "Ocupado" }
            </span>
        </div>
        {/* Recorremos las habilidades y mostramos una etiqueta por cada uno */
        /*La habilidad se usa como key, por lo que debe de ser unica dentro de la lista */
        }
        <div className="flex flex-wrap">
            {work.skills.map((skill) => (
                <span key={skill} className="bg-slate-300 text-slate-700 px-2.5 py-2.5 rounded-b-md">
                    {skill}
                </span>
            ))}

        </div>

    </article>

  );
}
export default WorkerCard;