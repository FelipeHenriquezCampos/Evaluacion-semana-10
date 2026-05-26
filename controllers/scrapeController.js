const {
    extraerProductos
} = require("../services/scrapeService");

const obtenerProductos = (req, res) => {

    try {

        const productos = extraerProductos();

        res.status(200).json(productos);

    } catch (error) {

        if (error.message === "Archivo HTML no encontrado") {

            return res.status(404).json({
                error: error.message
            });

        }

        if (error.message === "HTML vacío") {

            return res.status(400).json({
                error: error.message
            });

        }

        if (error.message === "No se encontraron productos") {

            return res.status(404).json({
                error: error.message
            });

        }

        res.status(500).json({
            error: "Error interno del servidor"
        });

    }

};

module.exports = {
    obtenerProductos
};