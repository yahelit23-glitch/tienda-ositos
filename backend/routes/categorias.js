
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR CATEGORÍAS
router.get("/", (req, res) => {
    conexion.query(
        "SELECT * FROM categorias ORDER BY id_categoria DESC",
        (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al consultar categorías",
                    error: error.message
                });
            }

            res.json(resultados);
        }
    );
});

// REGISTRAR CATEGORÍA
router.post("/", (req, res) => {
    const {
        nombre_categoria,
        descripcion,
        fecha_registro,
        estado
    } = req.body;

    if (!nombre_categoria) {
        return res.status(400).json({
            mensaje: "El nombre de la categoría es obligatorio"
        });
    }

    const sql = `
        INSERT INTO categorias
        (nombre_categoria, descripcion, fecha_registro, estado)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombre_categoria,
            descripcion || null,
            fecha_registro || null,
            estado || "Activo"
        ],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar categoría",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Categoría registrada correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR CATEGORÍA
router.put("/:id", (req, res) => {
    const { nombre_categoria, descripcion, fecha_registro, estado } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE categorias
        SET nombre_categoria = ?,
            descripcion = ?,
            fecha_registro = ?,
            estado = ?
        WHERE id_categoria = ?
    `;

    conexion.query(
        sql,
        [
            nombre_categoria,
            descripcion || null,
            fecha_registro || null,
            estado || "Activo",
            id
        ],
        (error) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar categoría",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Categoría actualizada correctamente"
            });
        }
    );
});

// ELIMINAR CATEGORÍA
router.delete("/:id", (req, res) => {
    conexion.query(
        "DELETE FROM categorias WHERE id_categoria = ?",
        [req.params.id],
        (error) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "No se pudo eliminar. Comprueba si tiene peluches relacionados.",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Categoría eliminada correctamente"
            });
        }
    );
});

module.exports = router;
