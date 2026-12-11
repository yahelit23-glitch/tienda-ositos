
import { useEffect, useState } from "react";

function Fabricantes() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState("Activo");
  const [idEditar, setIdEditar] = useState(null);
  const [cargando, setCargando] = useState(true);

  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");

  // API publicada en Render
  const API = "https://tienda-ositos.onrender.com/api/categorias";

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar las categorías");
      }

      const datos = await respuesta.json();
      setCategorias(datos);
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudieron cargar las categorías");
    } finally {
      setCargando(false);
    }
  };

  const limpiarFormulario = () => {
    setNombre("");
    setDescripcion("");
    setFecha("");
    setEstado("Activo");
    setIdEditar(null);
  };

  const guardarCategoria = async (e) => {
    e.preventDefault();

    if (!nombre.trim()) {
      alert("Escribe el nombre de la categoría");
      return;
    }

    const datos = {
      nombre_categoria: nombre,
      descripcion,
      fecha_registro: fecha || null,
      estado
    };

    try {
      const respuesta = await fetch(
        idEditar ? `${API}/${idEditar}` : API,
        {
          method: idEditar ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(datos)
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || "Error al guardar");
      }

      alert(
        idEditar
          ? "Categoría actualizada correctamente"
          : "Categoría registrada correctamente"
      );

      limpiarFormulario();
      await cargarCategorias();
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    }
  };

  const editarCategoria = (categoria) => {
    setIdEditar(categoria.id_categoria);
    setNombre(categoria.nombre_categoria || "");
    setDescripcion(categoria.descripcion || "");

    setFecha(
      categoria.fecha_registro
        ? String(categoria.fecha_registro).slice(0, 10)
        : ""
    );

    setEstado(categoria.estado || "Activo");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const eliminarCategoria = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta categoría?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || "No se pudo eliminar");
      }

      alert("Categoría eliminada correctamente");

      await cargarCategorias();

      if (String(idEditar) === String(id)) {
        limpiarFormulario();
      }
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    }
  };

  const buscarCategoria = (e) => {
    e.preventDefault();
    setBusquedaAplicada(busqueda.trim());
  };

  const limpiarBusqueda = () => {
    setBusqueda("");
    setBusquedaAplicada("");
  };

  const categoriasFiltradas = categorias.filter((categoria) =>
    String(categoria.id_categoria).includes(busquedaAplicada)
  );

  return (
    <section className="seccion-fabricantes">

      <div className="encabezado-seccion-fabricantes">
        <span className="etiqueta-administracion">
          PANEL DE ADMINISTRACIÓN
        </span>

        <h1>Gestión de categorías</h1>

        <p>
          Organiza y administra las categorías de los ositos de peluche.
        </p>
      </div>

      <div className="fabricantes-panel">

        {/* FORMULARIO */}
        <div className="formulario-fabricante">

          <div className="titulo-panel-fabricante">
            <div className="icono-panel">🧸</div>

            <div>
              <h2>
                {idEditar ? "Editar categoría" : "Registrar categoría"}
              </h2>

              <p>Completa los datos del formulario</p>
            </div>
          </div>

          <form onSubmit={guardarCategoria}>

            <div className="campos-fabricante">

              <div className="campo-fabricante">
                <label>Nombre de la categoría</label>

                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Ositos clásicos"
                  required
                />
              </div>

              <div className="campo-fabricante">
                <label>Descripción</label>

                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Describe esta categoría..."
                  rows="3"
                />
              </div>

              <div className="campo-fabricante">
                <label>Fecha de registro</label>

                <input
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                />
              </div>

              <div className="campo-fabricante">
                <label>Estado de la categoría</label>

                <select
                  value={estado}
                  onChange={(e) => setEstado(e.target.value)}
                >
                  <option value="Activo">Activo</option>
                  <option value="Inactivo">Inactivo</option>
                </select>
              </div>

            </div>

            <div className="botones-fabricante">

              <button type="submit" className="btn-guardar-fabricante">
                {idEditar ? "✓ Actualizar" : "＋ Guardar categoría"}
              </button>

              <button
                type="button"
                className="btn-limpiar-fabricante"
                onClick={limpiarFormulario}
              >
                ↺ Limpiar
              </button>

            </div>

          </form>
        </div>

        {/* LISTADO */}
        <div className="lista-fabricantes">

          <div className="titulo-lista-fabricantes">
            <div>
              <h2>Listado de categorías</h2>
              <p>Consulta y administra tus registros.</p>
            </div>

            <span className="contador-categorias">
              {categorias.length} registros
            </span>
          </div>

          {/* BUSCADOR */}
          <form
            className="buscador-fabricantes"
            onSubmit={buscarCategoria}
          >
            <div className="input-busqueda-fabricante">
              <span>⌕</span>

              <input
                type="number"
                min="1"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar categoría por ID..."
              />
            </div>

            <button type="submit" className="btn-buscar-fabricante">
              🔍 Buscar
            </button>

            <button
              type="button"
              className="btn-reset-fabricante"
              onClick={limpiarBusqueda}
            >
              ↺ Limpiar
            </button>
          </form>

          <div className="resumen-fabricantes">
            <span>
              Categorías encontradas:
              <strong> {categoriasFiltradas.length}</strong>
            </span>

            {busquedaAplicada && (
              <span className="filtro-activo">
                Filtro ID: {busquedaAplicada}
              </span>
            )}
          </div>

          {/* TABLA */}
          {cargando ? (
            <p className="mensaje-fabricantes">
              Cargando categorías...
            </p>
          ) : categoriasFiltradas.length === 0 ? (
            <div className="sin-categorias">
              <span>🧸</span>
              <h3>No se encontraron categorías</h3>
              <p>Registra una categoría o modifica tu búsqueda.</p>
            </div>
          ) : (
            <div className="tabla-fabricantes">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {categoriasFiltradas.map((categoria) => (
                    <tr key={categoria.id_categoria}>
                      <td>
                        <span className="id-categoria">
                          #{categoria.id_categoria}
                        </span>
                      </td>

                      <td className="nombre-categoria">
                        {categoria.nombre_categoria}
                      </td>

                      <td>
                        {categoria.descripcion || "Sin descripción"}
                      </td>

                      <td>
                        {categoria.fecha_registro
                          ? String(categoria.fecha_registro).slice(0, 10)
                          : "Sin fecha"}
                      </td>

                      <td>
                        <span
                          className={
                            categoria.estado === "Activo"
                              ? "estado-categoria activo"
                              : "estado-categoria inactivo"
                          }
                        >
                          {categoria.estado}
                        </span>
                      </td>

                      <td>
                        <div className="acciones-fabricante">

                          <button
                            type="button"
                            className="btn-editar-fabricante"
                            onClick={() => editarCategoria(categoria)}
                            title="Editar categoría"
                          >
                            ✏️ Editar
                          </button>

                          <button
                            type="button"
                            className="btn-eliminar-fabricante"
                            onClick={() =>
                              eliminarCategoria(categoria.id_categoria)
                            }
                            title="Eliminar categoría"
                          >
                            🗑️ Eliminar
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default Fabricantes;
