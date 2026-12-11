
import { useState } from "react";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Inicio from "./pages/Inicio.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import MisionVision from "./pages/MisionVision.jsx";
import ServiciosProductos from "./pages/ServiciosProductos.jsx";
import ClientesAliados from "./pages/ClientesAliados.jsx";
import Galeria from "./pages/Galeria.jsx";
import Testimonios from "./pages/Testimonios.jsx";
import Contacto from "./pages/Contacto.jsx";
import RedesSociales from "./pages/RedesSociales.jsx";
import AvisoPrivacidad from "./pages/Privacidad.jsx";
import Fabricantes from "./pages/Fabricantes.jsx";
import Articulos from "./pages/Articulos.jsx";

function App() {
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  const cambiarSeccion = (seccion) => {
    setSeccionActiva(seccion);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="app">
      <Header
        cambiarSeccion={cambiarSeccion}
        seccionActiva={seccionActiva}
      />

      <main>
        {seccionActiva === "inicio" && (
          <Inicio cambiarSeccion={cambiarSeccion} />
        )}

        {seccionActiva === "nosotros" && <Nosotros />}

        {seccionActiva === "mision-vision" && <MisionVision />}

        {seccionActiva === "servicios-productos" && <ServiciosProductos />}

        {seccionActiva === "clientes-aliados" && <ClientesAliados />}

        {seccionActiva === "galeria" && <Galeria />}

        {seccionActiva === "testimonios" && <Testimonios />}

        {seccionActiva === "contacto" && <Contacto />}

        {seccionActiva === "redes-sociales" && <RedesSociales />}

        {seccionActiva === "privacidad" && <AvisoPrivacidad />}

        {seccionActiva === "fabricantes" && <Fabricantes />}

        {seccionActiva === "articulos" && <Articulos />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
