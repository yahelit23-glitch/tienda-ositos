
import { useState } from "react";

function LogoOsito() {
  return (
    <svg
      className="logo-osito"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo de osito"
    >
      <circle cx="60" cy="60" r="57" fill="#f1e9fa" />
      <circle cx="32" cy="30" r="15" fill="#d8c2ed" />
      <circle cx="88" cy="30" r="15" fill="#d8c2ed" />
      <circle cx="32" cy="30" r="8" fill="#f8eefa" />
      <circle cx="88" cy="30" r="8" fill="#f8eefa" />

      <ellipse cx="60" cy="78" rx="32" ry="29" fill="#c49b78" />
      <ellipse cx="60" cy="48" rx="31" ry="29" fill="#d9b493" />

      <ellipse cx="49" cy="48" rx="3" ry="4" fill="#49352e" />
      <ellipse cx="71" cy="48" rx="3" ry="4" fill="#49352e" />

      <ellipse cx="60" cy="59" rx="12" ry="9" fill="#f5dfcb" />
      <ellipse cx="60" cy="56" rx="4" ry="3" fill="#65443a" />

      <path
        d="M56 61 Q60 66 64 61"
        fill="none"
        stroke="#65443a"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <ellipse cx="39" cy="57" rx="6" ry="3" fill="#eaa9a9" opacity=".7" />
      <ellipse cx="81" cy="57" rx="6" ry="3" fill="#eaa9a9" opacity=".7" />

      <path
        d="M43 88 Q60 99 77 88"
        fill="none"
        stroke="#a77c62"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M60 83 C48 73 39 84 60 98 C81 84 72 73 60 83Z"
        fill="#b89bd8"
      />
    </svg>
  );
}

function Header({ cambiarSeccion, seccionActiva }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const enlaces = [
    ["inicio", "Inicio"],
    ["nosotros", "Nosotros"],
    ["mision-vision", "Misión y Visión"],
    ["servicios-productos", "Productos"],
    ["clientes-aliados", "Clientes y aliados"],
    ["galeria", "Galería"],
    ["testimonios", "Testimonios"],
    ["contacto", "Contacto"],
    ["redes-sociales", "Redes sociales"],
    ["privacidad", "Privacidad"]
  ];

  const seleccionarSeccion = (seccion) => {
    cambiarSeccion(seccion);
    setMenuAbierto(false);
  };

  return (
    <header className="encabezado-tienda">
      <div className="marca-tienda">
        <LogoOsito />
        <div>
          <h1>Ositos de Amor</h1>
          <p>Pequeños detalles, grandes sonrisas</p>
        </div>
      </div>

      <nav className="navegacion-tienda">
        {enlaces.map(([seccion, texto]) => (
          <button
            key={seccion}
            type="button"
            className={seccionActiva === seccion ? "activo" : ""}
            onClick={() => seleccionarSeccion(seccion)}
          >
            {texto}
          </button>
        ))}

        <div
          className={`menu-administracion ${
            menuAbierto ? "abierto" : ""
          }`}
        >
          <button
            type="button"
            className={
              ["fabricantes", "articulos"].includes(seccionActiva)
                ? "activo"
                : ""
            }
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto((anterior) => !anterior)}
          >
            Administración {menuAbierto ? "▴" : "▾"}
          </button>

          <div className="submenu-administracion">
            <button
              type="button"
              className={seccionActiva === "fabricantes" ? "activo" : ""}
              onClick={() => seleccionarSeccion("fabricantes")}
            >
              Fabricantes
            </button>

            <button
              type="button"
              className={seccionActiva === "articulos" ? "activo" : ""}
              onClick={() => seleccionarSeccion("articulos")}
            >
              Artículos
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
