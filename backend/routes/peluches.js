
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// Convertir la imagen Base64 a formato Buffer para MySQL
function convertirImagen(imagen) {
    if (!imagen) return null;

    // Si llega como data URL, quitar la parte inicial
    const base64 = imagen.includes(",")
        ? imagen.split(",")[1]
        : imagen;

    return Buffer.from(base64, "base64");
}

// ========================================
// OBTENER TODOS LOS PELUCHES
// ========================================
router.get("/", (req, res) => {
    const sql = `
        SELECT
            peluches.id_peluche,
            peluches.nombre,
            peluches.precio,
            peluches.tamano,
            peluches.color,
            peluches.stock,
            peluches.id_categoria,
            categorias.nombre_categoria,
            TO_BASE64(peluches.imagen) AS imagen_base64,
            peluches.tipo_imagen
        FROM peluches
        INNER JOIN categorias
            ON peluches.id_categoria = categorias.id_categoria
        ORDER BY peluches.id_peluche DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error("Error al consultar peluches:", error);
            return res.status(500).json({
                mensaje: "Error al consultar los peluches",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// ========================================
// REGISTRAR UN PELUCHE
// ========================================
router.post("/", (req, res) => {
    const {
        nombre,
        precio,
        tamano,
        color,
        stock,
        id_categoria,
        imagen,
        tipo_imagen
    } = req.body;

    if (
        !nombre ||
        precio === undefined ||
        !tamano ||
        !color ||
        stock === undefined ||
        !id_categoria
    ) {
        return res.status(400).json({
            mensaje: "Completa todos los campos obligatorios"
        });
    }

    const imagenBuffer = convertirImagen(imagen);

    const sql = `
        INSERT INTO peluches
        (nombre, precio, tamano, color, stock, id_categoria, imagen, tipo_imagen)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombre,
            precio,
            tamano,
            color,
            stock,
            id_categoria,
            imagenBuffer,
            tipo_imagen || null
        ],
        (error, resultado) => {
            if (error) {
                console.error("Error al registrar peluche:", error);
                return res.status(500).json({
                    mensaje: "Error al registrar el peluche",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Peluche registrado correctamente",
                id_peluche: resultado.insertId
            });
        }
    );
});

// ========================================
// ACTUALIZAR UN PELUCHE
// ========================================
router.put("/:id", (req, res) => {
    const { id } = req.params;

    const {
        nombre,
        precio,
        tamano,
        color,
        stock,
        id_categoria,
        imagen,
        tipo_imagen
    } = req.body;

    if (
        !nombre ||
        precio === undefined ||
        !tamano ||
        !color ||
        stock === undefined ||
        !id_categoria
    ) {
        return res.status(400).json({
            mensaje: "Completa todos los campos obligatorios"
        });
    }

    const imagenBuffer = convertirImagen(imagen);

    const sql = `
        UPDATE peluches SET
            nombre = ?,
            precio = ?,
            tamano = ?,
            color = ?,
            stock = ?,
            id_categoria = ?,
            imagen = COALESCE(?, imagen),
            tipo_imagen = COALESCE(?, tipo_imagen)
        WHERE id_peluche = ?
    `;

    conexion.query(
        sql,
        [
            nombre,
            precio,
            tamano,
            color,
            stock,
            id_categoria,
            imagenBuffer,
            tipo_imagen || null,
            id
        ],
        (error, resultado) => {
            if (error) {
                console.error("Error al actualizar peluche:", error);
                return res.status(500).json({
                    mensaje: "Error al actualizar el peluche",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No se encontró el peluche"
                });
            }

            res.json({
                mensaje: "Peluche actualizado correctamente"
            });
        }
    );
});

// ========================================
// ELIMINAR UN PELUCHE
// ========================================
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM peluches WHERE id_peluche = ?";

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error("Error al eliminar peluche:", error);
            return res.status(500).json({
                mensaje: "Error al eliminar el peluche",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "No se encontró el peluche"
            });
        }

        res.json({
            mensaje: "Peluche eliminado correctamente"
        });
    });
});

module.exports = router;
