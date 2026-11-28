interface AlumnoProps {
  name: string;
  lastName: string;
  aboutMe: string;
  job: string;
  ageOfExperience: number;
}

function Alumno({
  name,
  lastName,
  aboutMe,
  job,
  ageOfExperience,
}: AlumnoProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        {name} {lastName}
      </h2>

      <p className="text-gray-600 leading-relaxed mb-4">
        Me llamo <span className="font-semibold text-blue-600">{name} {lastName}</span>.
        Soy {aboutMe}. Actualmente estoy trabajando en{" "}
        <span className="font-semibold text-gray-800">{job}</span>.
      </p>

      <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
        <span className="font-semibold">{ageOfExperience}</span>
        <span className="text-sm">años de experiencia</span>
      </div>
    </div>
  );
}

export default Alumno;