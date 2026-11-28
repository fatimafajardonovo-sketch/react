// Contrato de los props: el titulo y el total de trabajadores
interface HeaderProps {
    title: string;
    totalWorkers: number;

}

// Recibimos los props mediante desestructuración y construimos el header
function Header ({title, totalWorkers}: HeaderProps) {
  return (

    <header className="bg-slate-900 text-white py-6 px-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">{title}</h1>
            <span>{totalWorkers}</span>
        </div>
    </header>
  );
}

export default Header;