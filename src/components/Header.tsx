// Contrato de los props: el titulo y el total de trabajadores
interface HeaderProps {
    title: string;
    totalWorkers: number;

}

// Recibimos los props mediante desestructuración y construimos el header
function Header ({title, totalWorkers}: HeaderProps) {
  return (
    <header className="w-full max-w-5xl rounded-2xl bg-slate-900 px-6 py-5 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xl font-bold">{title}</p>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium">
          {totalWorkers} {totalWorkers === 1 ? "profesional" : "profesionales"}
        </span>
      </div>
    </header>
  );
}

export default Header;