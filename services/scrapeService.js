const fs = require("fs");

const cheerio = require("cheerio");

const extraerProductos = () => {

    const ruta = "./data/pagina.html";

    if (!fs.existsSync(ruta)) {
        throw new Error("Archivo HTML no encontrado");
    }

    const html = fs.readFileSync(ruta, "utf-8");

    if (!html.trim()) {
        throw new Error("HTML vacío");
    }

    const $ = cheerio.load(html);

    const productos = [];

    $(".producto").each((index, element) => {

        const nombre = $(element).find(".nombre").text();

        const precio = $(element).find(".precio").text();

        const stock = $(element).find(".stock").text();

        productos.push({
            nombre,
            precio,
            stock
        });

    });

    if (productos.length === 0) {
        throw new Error("No se encontraron productos");
    }

    return productos;
};

module.exports = {
    extraerProductos
};