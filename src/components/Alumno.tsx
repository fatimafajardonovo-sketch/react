interface AlumnoProps {
  name: string;
  lastName: string;
  aboutMe: string;
  job: string;
  ageOfExperience: number;
}

function Alumno({ name,lastName,aboutMe,job,ageOfExperience}: AlumnoProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-3">Soy {name} {lastName} </h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        Me llamo {name} {lastName} Soy {aboutMe}. Actualmente estoy trabajando en {job} . Tengo {ageOfExperience} años de experiencia
      </p>
    </div>
  );
}

export default Alumno;