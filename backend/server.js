
// CARGAR VARIABLES DE ENTORNO
require("dotenv").config();

// IMPORTAR DEPENDENCIAS
const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");

// IMPORTAR RUTAS
const categoriasRoutes = require("./routes/categorias");
const peluchesRoutes = require("./routes/peluches");

// INICIAR APLICACIÓN
const app = express();

// CONFIGURACIONES
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// RUTAS DE LA TIENDA
app.use("/api/categorias", categoriasRoutes);
app.use("/api/peluches", peluchesRoutes);

// PÁGINA PRINCIPAL
app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a la tienda de ositos"
    });
});

// PROBAR CONEXIÓN MYSQL
app.get("/api/prueba", (req, res) => {
    conexion.query("SELECT 1 AS conexion", (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al conectar con MySQL",
                error: error.message
            });
        }

        res.json({
            mensaje: "Tienda de ositos conectada correctamente con MySQL",
            resultados
        });
    });
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor de la tienda funcionando en puerto ${PORT}`);
});
