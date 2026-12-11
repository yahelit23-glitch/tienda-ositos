
import { useEffect, useState } from "react";

function ServiciosProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await fetch(
          "https://tienda-ositos.onrender.com/api/peluches"
        );

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los productos");
        }

        const datos = await respuesta.json();
        setProductos(Array.isArray(datos) ? datos : []);
      } catch (error) {
        console.error(error);
        setError("No fue posible cargar los ositos. Intenta más tarde.");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const precio = (cantidad) =>
    Number(cantidad).toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  const servicios = [
    {
      numero: "01",
      icono: "🧸",
      titulo: "Ositos para regalar",
      descripcion:
        "Encuentra el osito perfecto para sorprender a esa persona especial en cumpleaños, aniversarios y ocasiones especiales."
    },
    {
      numero: "02",
      icono: "🎀",
      titulo: "Detalles personalizados",
      descripcion:
        "Te ayudamos a elegir peluches y detalles llenos de cariño para hacer tus regalos todavía más especiales."
    },
    {
      numero: "03",
      icono: "💗",
      titulo: "Atención especial",
      descripcion:
        "Te ofrecemos una atención amable para ayudarte a encontrar el peluche ideal según tus gustos y presupuesto."
    }
  ];

  return (
    <section className="seccion servicios-productos">
      <header className="sp-encabezado">
        <span className="sp-etiqueta">TIENDA DE OSITOS / CATÁLOGO</span>

        <h1>
          Nuestros servicios y <span>productos</span>
        </h1>

        <p>
          Ositos llenos de ternura, suavidad y amor.
          Encuentra el compañero perfecto para cada momento especial.
        </p>
      </header>

      <div className="sp-bloque">
        <div className="sp-titulo-bloque">
          <div>
            <span className="sp-numero-seccion">01 / SERVICIOS</span>
            <h2>¿Qué tenemos para ti?</h2>
          </div>

          <p>Regalos que llegan al corazón.</p>
        </div>

        <div className="sp-servicios">
          {servicios.map((servicio) => (
            <article
              className="sp-tarjeta-servicio"
              key={servicio.numero}
            >
              <span className="sp-numero">{servicio.numero}</span>
              <div className="sp-icono">{servicio.icono}</div>
              <h3>{servicio.titulo}</h3>
              <p>{servicio.descripcion}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="sp-bloque">
        <div className="sp-titulo-bloque">
          <div>
            <span className="sp-numero-seccion">02 / CATÁLOGO</span>
            <h2>Nuestros adorables ositos</h2>
          </div>

          <p>¡Elige a tu nuevo compañero!</p>
        </div>

        {cargando ? (
          <p className="sp-mensaje">Cargando nuestros ositos... 🧸</p>
        ) : error ? (
          <p className="sp-mensaje sp-error">{error}</p>
        ) : productos.length === 0 ? (
          <div className="sp-vacio">
            <span>🧸</span>
            <h3>¡Próximamente tendremos más ositos!</h3>
            <p>Estamos preparando nuestro catálogo para ti.</p>
          </div>
        ) : (
          <div className="sp-productos">
            {productos.map((producto) => (
              <article
                className="sp-tarjeta-producto"
                key={producto.id_peluche}
              >
                <div className="sp-imagen-contenedor">
                  {producto.imagen_base64 && producto.tipo_imagen ? (
                    <img
                      src={`data:${producto.tipo_imagen};base64,${producto.imagen_base64}`}
                      alt={producto.nombre}
                      className="sp-imagen"
                    />
                  ) : (
                    <div className="sp-sin-imagen">
                      <span>🧸</span>
                      <small>Imagen no disponible</small>
                    </div>
                  )}

                  <span className="sp-etiqueta-producto">
                    OSITOS
                  </span>
                </div>

                <div className="sp-info-producto">
                  <span className="sp-categoria">
                    {producto.nombre_categoria || "PELUCHE Y TERNURA"}
                  </span>

                  <h3>{producto.nombre}</h3>

                  <div className="sp-fabricante">
                    <span>Tamaño</span>
                    <strong>{producto.tamano || "No especificado"}</strong>
                  </div>

                  <div className="sp-fabricante">
                    <span>Color</span>
                    <strong>{producto.color || "No especificado"}</strong>
                  </div>

                  <div className="sp-precio">
                    <span>PRECIO</span>
                    <strong>${precio(producto.precio)} MXN</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ServiciosProductos;
