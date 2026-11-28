interface PrimeraProps {
  name: string;
  age: number;
}

function Primera({ name, age }: PrimeraProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">

      <h2 className="text-xl font-bold text-red-500 mb-4">
        ¡Hola! Este es el primer componente en React
      </h2>

      <p className="text-gray-600 text-base leading-relaxed">
        Me llamo{" "}
        <span className="font-semibold text-blue-600">{name}</span> 
        y tengo{" "}
        <span className="font-semibold text-gray-800">{age}</span> años.
      </p>

    </div>
  );
}

export default Primera;