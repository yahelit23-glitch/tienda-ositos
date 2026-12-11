
import { useEffect, useState } from "react";

function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [tamano, setTamano] = useState("");
  const [color, setColor] = useState("");
  const [stock, setStock] = useState("");
  const [idCategoria, setIdCategoria] = useState("");

  const [idEditar, setIdEditar] = useState(null);
  const [imagen, setImagen] = useState("");
  const [tipoImagen, setTipoImagen] = useState("");
  const [vistaPrevia, setVistaPrevia] = useState("");

  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");

  // API publicada en Render
  const API = "https://tienda-ositos.onrender.com/api";

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setCargando(true);

      const [respuestaCategorias, respuestaArticulos] = await Promise.all([
        fetch(`${API}/categorias`),
        fetch(`${API}/peluches`)
      ]);

      if (!respuestaCategorias.ok || !respuestaArticulos.ok) {
        throw new Error("No se pudieron cargar los datos");
      }

      const datosCategorias = await respuestaCategorias.json();
      const datosArticulos = await respuestaArticulos.json();

      setCategorias(datosCategorias);
      setArticulos(datosArticulos);

    } catch (error) {
      console.error("Error:", error);
      alert("No se pudieron cargar las categorías y los artículos");
    } finally {
      setCargando(false);
    }
  };

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setTamano("");
    setColor("");
    setStock("");
    setIdCategoria("");
    setIdEditar(null);
    setImagen("");
    setTipoImagen("");
    setVistaPrevia("");
  };

  const seleccionarImagen = (e) => {
    const archivo = e.target.files[0];

    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {
      alert("Selecciona un archivo de imagen válido");
      e.target.value = "";
      return;
    }

    if (archivo.size > 5 * 1024 * 1024) {
      alert("La imagen no debe superar los 5 MB");
      e.target.value = "";
      return;
    }

    const lector = new FileReader();

    lector.onloadend = () => {
      setImagen(lector.result);
      setTipoImagen(archivo.type);
      setVistaPrevia(lector.result);
    };

    lector.readAsDataURL(archivo);
  };

  const guardarArticulo = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !precio || !idCategoria) {
      alert("Completa los campos obligatorios");
      return;
    }

    const datos = {
      nombre: nombre.trim(),
      precio,
      tamano,
      color,
      stock: stock || 0,
      id_categoria: idCategoria,
      imagen: imagen ? imagen.split(",")[1] : null,
      tipo_imagen: imagen ? tipoImagen : null
    };

    try {
      const respuesta = await fetch(
        idEditar
          ? `${API}/peluches/${idEditar}`
          : `${API}/peluches`,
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
        throw new Error(resultado.mensaje || "Error al guardar el artículo");
      }

      alert(
        idEditar
          ? "Artículo actualizado correctamente"
          : "Artículo registrado correctamente"
      );

      limpiarFormulario();
      await cargarDatos();

    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    }
  };

  const editarArticulo = (articulo) => {
    setIdEditar(articulo.id_peluche);
    setNombre(articulo.nombre || "");
    setPrecio(articulo.precio || "");
    setTamano(articulo.tamano || "");
    setColor(articulo.color || "");
    setStock(articulo.stock ?? "");
    setIdCategoria(String(articulo.id_categoria || ""));

    if (articulo.imagen_base64) {
      const tipo = articulo.tipo_imagen || "image/jpeg";
      const foto = `data:${tipo};base64,${articulo.imagen_base64}`;

      setVistaPrevia(foto);
      setImagen("");
      setTipoImagen("");
    } else {
      setVistaPrevia("");
      setImagen("");
      setTipoImagen("");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const eliminarArticulo = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este artículo?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/peluches/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || "No se pudo eliminar");
      }

      if (idEditar === id) {
        limpiarFormulario();
      }

      alert("Artículo eliminado correctamente");
      await cargarDatos();

    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    }
  };

  const buscarArticulo = (e) => {
    e.preventDefault();
    setBusquedaAplicada(busqueda.trim());
  };

  const limpiarBusqueda = () => {
    setBusqueda("");
    setBusquedaAplicada("");
  };

  const articulosFiltrados = articulos.filter((articulo) =>
    String(articulo.id_peluche).includes(busquedaAplicada)
  );

  return (
    <section className="seccion-articulos">

      <div className="encabezado-seccion-articulos">
        <span className="etiqueta-articulos">ADMINISTRACIÓN</span>
        <h1>Administración de artículos</h1>
        <p>Registra, consulta y administra los productos de tu tienda.</p>
      </div>

      <div className="articulos-panel">

        {/* FORMULARIO */}
        <form className="formulario-articulo" onSubmit={guardarArticulo}>

          <div className="titulo-panel-articulo">
            <div className="icono-panel-articulo">
              {idEditar ? "✏️" : "🧸"}
            </div>

            <div>
              <h2>
                {idEditar ? "Editar artículo" : "Registrar artículo"}
              </h2>

              <p>
                {idEditar
                  ? "Modifica la información del artículo seleccionado."
                  : "Completa los datos para agregar un nuevo artículo."}
              </p>
            </div>
          </div>

          <div className="campos-articulo">

            <div className="campo-articulo">
              <label>Nombre del artículo *</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Osito de peluche"
                required
              />
            </div>

            <div className="campo-articulo">
              <label>Precio *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                placeholder="Ej. 250.00"
                required
              />
            </div>

            <div className="campo-articulo">
              <label>Tamaño</label>
              <input
                type="text"
                value={tamano}
                onChange={(e) => setTamano(e.target.value)}
                placeholder="Ej. Grande"
              />
            </div>

            <div className="campo-articulo">
              <label>Color</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Ej. Café"
              />
            </div>

            <div className="campo-articulo">
              <label>Stock disponible</label>
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="Cantidad disponible"
              />
            </div>

            <div className="campo-articulo">
              <label>Categoría *</label>
              <select
                value={idCategoria}
                onChange={(e) => setIdCategoria(e.target.value)}
                required
              >
                <option value="">Selecciona una categoría</option>

                {categorias.map((categoria) => (
                  <option
                    key={categoria.id_categoria}
                    value={categoria.id_categoria}
                  >
                    {categoria.nombre_categoria}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="campo-articulo campo-imagen-articulo">
            <label>Fotografía del artículo</label>

            <input
              type="file"
              accept="image/*"
              onChange={seleccionarImagen}
            />

            <small>
              Formatos de imagen permitidos. Tamaño máximo: 5 MB.
            </small>
          </div>

          {vistaPrevia && (
            <div className="vista-previa-articulo">
              <p>Vista previa de la fotografía</p>

              <img
                src={vistaPrevia}
                alt="Vista previa del artículo"
              />
            </div>
          )}

          <div className="botones-articulo">

            <button type="submit" className="btn-guardar-articulo">
              {idEditar ? "✓ Actualizar artículo" : "＋ Guardar artículo"}
            </button>

            <button
              type="button"
              className="btn-limpiar-articulo"
              onClick={limpiarFormulario}
            >
              {idEditar ? "Cancelar edición" : "Limpiar"}
            </button>

          </div>

        </form>

        {/* LISTADO */}
        <div className="lista-articulos">

          <div className="titulo-lista-articulos">
            <div>
              <h2>Artículos registrados</h2>
              <p>Consulta y administra los artículos de tu tienda.</p>
            </div>

            <span className="contador-articulos">
              {articulosFiltrados.length} artículos
            </span>
          </div>

          {/* BUSCADOR */}
          <form className="buscador-articulos" onSubmit={buscarArticulo}>

            <input
              type="number"
              min="1"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar artículo por ID..."
            />

            <button type="submit" className="btn-buscar-articulo">
              🔍 Buscar
            </button>

            <button
              type="button"
              className="btn-reset-articulo"
              onClick={limpiarBusqueda}
            >
              Limpiar
            </button>

          </form>

          <div className="resumen-articulos">
            <span>
              Total de artículos:
              <strong> {articulosFiltrados.length}</strong>
            </span>

            {busquedaAplicada && (
              <span className="filtro-articulo">
                Filtro aplicado: ID {busquedaAplicada}
              </span>
            )}
          </div>

          {/* TABLA */}
          {cargando ? (
            <div className="mensaje-articulos">
              Cargando artículos...
            </div>
          ) : articulosFiltrados.length === 0 ? (
            <div className="sin-articulos">
              <span>🧸</span>
              <h3>No se encontraron artículos</h3>
              <p>Registra un artículo o intenta con otro ID.</p>
            </div>
          ) : (
            <div className="tabla-articulos">

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Fotografía</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Tamaño</th>
                    <th>Color</th>
                    <th>Stock</th>
                    <th>Categoría</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {articulosFiltrados.map((articulo) => (
                    <tr key={articulo.id_peluche}>

                      <td>
                        <span className="id-articulo">
                          #{articulo.id_peluche}
                        </span>
                      </td>

                      <td>
                        {articulo.imagen_base64 ? (
                          <img
                            className="foto-tabla-articulo"
                            src={`data:${articulo.tipo_imagen || "image/jpeg"};base64,${articulo.imagen_base64}`}
                            alt={articulo.nombre}
                          />
                        ) : (
                          <span className="sin-foto-articulo">
                            Sin imagen
                          </span>
                        )}
                      </td>

                      <td className="nombre-tabla-articulo">
                        {articulo.nombre}
                      </td>

                      <td className="precio-tabla-articulo">
                        ${Number(articulo.precio).toFixed(2)}
                      </td>

                      <td>{articulo.tamano || "—"}</td>
                      <td>{articulo.color || "—"}</td>
                      <td>{articulo.stock ?? 0}</td>

                      <td>
                        <span className="categoria-articulo">
                          {articulo.categoria ||
                            articulo.nombre_categoria ||
                            articulo.id_categoria}
                        </span>
                      </td>

                      <td>
                        <div className="acciones-articulo">

                          <button
                            type="button"
                            className="btn-editar-articulo"
                            onClick={() => editarArticulo(articulo)}
                          >
                            ✏️ Editar
                          </button>

                          <button
                            type="button"
                            className="btn-eliminar-articulo"
                            onClick={() =>
                              eliminarArticulo(articulo.id_peluche)
                            }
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

export default Articulos;
