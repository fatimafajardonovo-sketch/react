interface AlumnoProps {
  name: string;
  lastName: string;
  aboutMe: string;
  job: string;
  ageOfExperience: number;
}
function Alumno ({ name, lastName, aboutMe, job, ageOfExperience }: AlumnoProps) {
  return (
    <>
      <p>Me llamo {name} {lastName}. Soy {aboutMe} . Actualmente estoy trabajando en {job} tengo {ageOfExperience} años de experiencia</p>
    </>
  )
}

export default Alumno;
