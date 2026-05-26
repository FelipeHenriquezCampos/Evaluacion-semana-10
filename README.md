# Actividad 2.6 - Backend con Cheerio

# Objetivo

Desarrollar un backend con Node.js, Express y Cheerio capaz de procesar un archivo HTML y extraer información estructurada en formato JSON.

# Tecnologías utilizadas

Node.js
Express
Cheerio

# Instalación

Ejecutar en terminal:

npm install

# Ejecución del proyecto

Ejecutar:

node server.js

# Endpoint disponible

GET /scrape

# URL de prueba

http://localhost:3000/scrape

# Ejemplo de respuesta JSON

```json
[
  {
    "nombre": "Notebook Lenovo",
    "precio": "$750000",
    "stock": "20 unidades"
  },
  {
    "nombre": "Mouse Gamer",
    "precio": "$35000",
    "stock": "70 unidades"
  }
 {
    "nombre": "Teclado Mecánico",
    "precio": "$55000",
    "stock": "15 unidades"
  }

]
```

# Selectores CSS utilizados

 producto
 .nombre
 .precio
 .stock

# Datos extraídos

Nombre del producto
Precio
Stock disponible

# Manejo de errores

La actividad considera:

Archivo HTML inexistente
HTML vacío
Productos no encontrados
Error interno del servidor

Utilizando códigos HTTP:

200
400
404
500