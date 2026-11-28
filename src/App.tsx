import './App.css';
import Alumno from "./components/Alumno";
import Primera from "./components/Primera";
import Car from "./components/Car";

function App() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6 p-6">

      <h1 className="text-3xl font-bold text-gray-800">
        Mis primeros componentes React
      </h1>

      <div className="w-full max-w-md">
        <Primera
          name="Carlos"
          age={25}
        />
      </div>

      <div className="w-full max-w-md">
        <Alumno
          name="Juan"
          lastName="García"
          aboutMe="desarrollador frontend"
          job="una empresa tecnológica"
          ageOfExperience={5}
        />
      </div>
            <div className="w-full max-w-md">
        <Alumno
          name="María"
          lastName="Rodriguez"
          aboutMe="estudiante"
          job="camarera"
          ageOfExperience={3}
        />
      </div>
      <section className="w-full max-w-5xl">
        <h2 className="mb-4 text-2xl font-bold text-gray-800">Coches destacados</h2>
        <div className="grid grid-cols-1 gap-5">
          <Car
            name="Opel Corsa"
            brand="Opel"
            color="Gris"
            year={2021}
            fuel="Gasolina"
            price={14500}
          />
          <Car
            name="Ibiza"
            brand="SEAT"
            color="Blanco"
            year={2020}
            fuel="Diésel"
            price={13200}
          />
          <Car
            name="Corolla"
            brand="Toyota"
            color="Azul"
            year={2022}
            fuel="Híbrido"
            price={22900}
          />
          <Car
            name="2008"
            brand="Peugeot"
            color="Rojo"
            year={2021}
            fuel="Gasolina"
            price={19750}
          />
        </div>
      </section>
    </main>
  );
}

export default App;