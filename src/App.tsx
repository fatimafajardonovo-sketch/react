import './App.css';
import Alumno from "./components/Alumno";
import Primera from "./components/Primera";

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

    </main>
  );
}

export default App;