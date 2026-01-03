import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Servicios from "./pages/Servicios"
import Promociones from "./pages/Promociones"
import Acerca from "./pages/Acerca"
import Contacto from "./pages/Contacto"
import Formulario from "./pages/Formulario"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/promociones" element={<Promociones />} />
        <Route path="/acerca" element={<Acerca />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reserva" element={<Formulario />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App

