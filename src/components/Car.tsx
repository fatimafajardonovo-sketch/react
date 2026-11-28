interface CarProps {
  name: string;
  brand: string;
  color: string;
  year: number;
  fuel: string;
  price: number;
}


function Car ({name, brand, color, year, fuel, price}: CarProps) {
  return (
    <article className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className=" bg-gradient-to-r from-blue-500 to-cyan-400"></div>

      <div className="p-6">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-7 w-7"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 16v2m14-2v2M3 12l2-5h14l2 5v4H3v-4Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 14h.01M17 14h.01M5 7l1.5-2h11L19 7" />
            </svg>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Vehículo · {brand}</p>
            <h2 className="text-xl font-bold text-slate-900">{name}</h2>
          </div>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-medium text-slate-500">Año</p>
            <p className="mt-1 font-semibold text-slate-800">{year}</p>
          </div>

          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-medium text-slate-500">Color</p>
            <p className="mt-1 font-semibold text-slate-800">{color}</p>
          </div>

          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-medium text-slate-500">Combustible</p>
            <p className="mt-1 font-semibold text-slate-800">{fuel}</p>
          </div>
        </div>
        <p className="mt-4 text-right text-xl font-bold text-blue-700">
          {price.toLocaleString("es-ES", { style: "currency", currency: "EUR" })}
        </p>
      </div>
    </article>
  );
}

export default Car;