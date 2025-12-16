import Contacto from "./components/contacto"
import Habilidades from "./components/habilidades"
import Navbar from "./components/navbar"
import Principal from "./components/principal"
import Proyectos from "./components/proyectos"
import { ScrollProvider } from "./context/scrollContext"

function App() {
  return (
    <>
      <div className="scroll-progress"></div>
      <ScrollProvider>
        <Navbar />
        <Principal />
        <Habilidades />
        <Proyectos />
        <Contacto />
      </ScrollProvider>

    </>
  )
}

export default App
