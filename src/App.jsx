import Teoria from "./components/Teoria";

function App() {
  //aqui va la logica del componente
  const comision = 22
  const curso = "fullstack"
  return (
    //aqui puedo agregar un poco de logica

    <main className="container my-3">
      {/* aqui va el maquetado del componente */}
      <h1>Practica de React</h1>
      <Teoria comisionProps={comision} cursoProps={curso} proPerty={"prueba"}/>
    </main>
  );
}

export default App;
