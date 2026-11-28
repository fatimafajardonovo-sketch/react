import './App.css'
import Primera from "./components/Primera";
import Alumno from "./components/Alumno";

function App() {

  return (
    <>
    <Primera name="Primera clase de React" age= {24} />
    <Alumno  name ="Fátima" lastName="Fajardo" aboutMe = "Trabajadora" job = "SEO"  ageOfExperience ={3} />

                         
    </>
  );
}

export default App
