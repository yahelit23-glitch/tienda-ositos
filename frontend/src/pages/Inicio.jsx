
function Inicio({ cambiarSeccion }) {
  return (
    <section className="inicio-hero">

      <div className="inicio-contenido">

        <span className="inicio-etiqueta">
          🧸 BIENVENIDO A OSITOS DE AMOR
        </span>

        <h1>
          Un abrazo
          <br />
          lleno de <span>ternura</span>
        </h1>

        <div className="inicio-linea"></div>

        <p>
          En OSITOS DE AMOR encontrarás los osos de peluche
          más tiernos y especiales. Tenemos el compañero perfecto
          para regalar, sorprender y llenar de alegría cada momento.
        </p>

        <button
          className="inicio-boton"
          type="button"
          onClick={() => cambiarSeccion("servicios-productos")}
        >
          DESCUBRIR OSITOS
          <span> → </span>
        </button>

        <div className="inicio-beneficios">

          <div>
            <strong>01</strong>
            <span>Mucho cariño</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Gran variedad</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Regalos especiales</span>
          </div>

        </div>
      </div>

      <div className="inicio-visual">

        <div className="inicio-circulo">

          <div className="inicio-circulo-interior">
            <span className="inicio-icono">🧸</span>

            <span className="inicio-texto-visual">
              OSITOS DE AMOR
            </span>

            <span className="inicio-subtexto-visual">
              REGALOS LLENOS DE TERNURA
            </span>
          </div>

        </div>

        <div className="inicio-etiqueta-flotante inicio-etiqueta-uno">
          <span>♡</span> HECHOS PARA ABRAZAR
        </div>

        <div className="inicio-etiqueta-flotante inicio-etiqueta-dos">
          <span>🎁</span> REGALA FELICIDAD
        </div>

      </div>
    </section>
  );
}

export default Inicio;
