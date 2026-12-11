
import { useEffect, useState } from "react";

function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/api/articulos")
      .then(res => {
        if (!res.ok) {
          throw new Error("Error al cargar los productos");
        }
        return res.json();
      })
      .then(data => {
        setProductos(Array.isArray(data) ? data : []);
      })
      .catch(error => {
        console.error("Error:", error);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  const precio = (cantidad) =>
    Number(cantidad).toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <section className="seccion productos" id="productos">

      <span className="etiqueta">🧸 NUESTRA COLECCIÓN</span>

      <h2>
        Nuestros <span>adorables ositos</span>
      </h2>

      <p>
        Encuentra peluches suaves, tiernos y llenos de amor.
        ¡Tenemos el osito perfecto para ti!
      </p>

      <div className="rejilla-productos">

        {cargando ? (
          <p>Cargando nuestros ositos... 💗</p>
        ) : productos.length === 0 ? (
          <div className="producto">
            <div className="producto-icono">🧸</div>
            <h3>Próximamente</h3>
            <p>Estamos preparando nuestra colección de ositos.</p>
          </div>
        ) : (
          productos.map(producto => (
            <article className="producto" key={producto.idarticulo}>

              {producto.imagen_base64 && producto.tipo_imagen ? (
                <img
                  src={`data:${producto.tipo_imagen};base64,${producto.imagen_base64}`}
                  alt={producto.nombre}
                  className="imagen-producto"
                />
              ) : (
                <div className="producto-icono">🧸</div>
              )}

              <h3>{producto.nombre}</h3>

              <p>
                {producto.fabricante || "Osito de peluche"}
              </p>

              <strong>
                ${precio(producto.precio)} MXN
              </strong>

            </article>
          ))
        )}

      </div>

      <p>
        💕 Cada osito está listo para convertirse en tu nuevo
        compañero de aventuras.
      </p>

    </section>
  );
}

export default Productos;
