
import React, { useState } from "react";

export default function Contacto() {
  const [datos, setDatos] = useState({
    nombre: "",
    correo: "",
    asunto: "",
    mensaje: ""
  });

  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const cambiarDatos = (e) => {
    setDatos({
      ...datos,
      [e.target.name]: e.target.value
    });

    setEnviado(false);
    setError("");
  };

  const enviarFormulario = async (e) => {
    e.preventDefault();
    setCargando(true);
    setEnviado(false);
    setError("");

    try {
      const respuesta = await fetch("https://formspree.io/f/xnpdngqw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(datos)
      });

      if (respuesta.ok) {
        setEnviado(true);

        // Limpiar todos los campos después del envío exitoso
        setDatos({
          nombre: "",
          correo: "",
          asunto: "",
          mensaje: ""
        });
      } else {
        setError("No se pudo enviar el mensaje. Inténtalo nuevamente.");
      }
    } catch (error) {
      setError("Ocurrió un problema de conexión. Inténtalo nuevamente.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <section
      id="contacto"
      style={{
        padding: "70px 20px",
        background: "#fcf8ff"
      }}
    >
      <div
        style={{
          maxWidth: "750px",
          margin: "auto",
          background: "white",
          padding: "35px",
          borderRadius: "22px",
          boxShadow: "0 8px 30px #b994d933"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#9670b8",
            fontFamily: "Georgia, serif",
            fontSize: "38px"
          }}
        >
          ¡Hablemos! ♡
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#987fa8",
            marginBottom: "30px"
          }}
        >
          Nos encanta escucharte. Envíanos tus dudas, quejas o comentarios.
        </p>

        <form onSubmit={enviarFormulario}>
          {[
            {
              nombre: "nombre",
              etiqueta: "Nombre completo",
              tipo: "text",
              ejemplo: "Escribe tu nombre"
            },
            {
              nombre: "correo",
              etiqueta: "Correo electrónico",
              tipo: "email",
              ejemplo: "ejemplo@gmail.com"
            },
            {
              nombre: "asunto",
              etiqueta: "Asunto",
              tipo: "text",
              ejemplo: "Motivo de tu mensaje o queja"
            }
          ].map((campo) => (
            <div key={campo.nombre} style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  color: "#806394",
                  marginBottom: "8px"
                }}
              >
                {campo.etiqueta}
              </label>

              <input
                type={campo.tipo}
                name={campo.nombre}
                placeholder={campo.ejemplo}
                value={datos[campo.nombre]}
                onChange={cambiarDatos}
                required
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "14px",
                  border: "1px solid #e5d5f2",
                  borderRadius: "10px",
                  outlineColor: "#ae86d1",
                  background: "#fdfaff"
                }}
              />
            </div>
          ))}

          <div style={{ marginBottom: "22px" }}>
            <label
              style={{
                display: "block",
                color: "#806394",
                marginBottom: "8px"
              }}
            >
              Tu mensaje o queja
            </label>

            <textarea
              name="mensaje"
              placeholder="Escribe tu mensaje aquí..."
              value={datos.mensaje}
              onChange={cambiarDatos}
              required
              rows="5"
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "14px",
                border: "1px solid #e5d5f2",
                borderRadius: "10px",
                resize: "vertical",
                background: "#fdfaff",
                fontFamily: "inherit"
              }}
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "30px",
              background: "linear-gradient(135deg, #c5a2e2, #9470b9)",
              color: "white",
              fontSize: "16px",
              cursor: cargando ? "wait" : "pointer"
            }}
          >
            {cargando ? "Enviando..." : "Enviar mensaje ✧"}
          </button>

          {enviado && (
            <p
              style={{
                textAlign: "center",
                color: "#9670b8",
                marginTop: "18px"
              }}
            >
              ¡Gracias por contactarnos! Tu mensaje fue enviado correctamente. ♡
            </p>
          )}

          {error && (
            <p
              style={{
                textAlign: "center",
                color: "#d9534f",
                marginTop: "18px"
              }}
            >
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
