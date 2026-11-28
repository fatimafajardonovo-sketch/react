interface PrimeraProps {
  name: string;
  age: number;
}
function Primera({ name, age }: PrimeraProps) {
  return (
    <>
      <div className="font-bold text-red-500">Hola! Este es el primer componente en React</div>
      <p>Me llamo {name} y tengo {age} años</p>
    </>
  )
}

export default Primera;
