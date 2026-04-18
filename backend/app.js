import express from "express";
import session from "express-session";

import path from "path";
import { fileURLToPath } from "url";

// Helpers para rutas (necesarios en ES Modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4000;

// Middleware para entender JSON
app.use(express.json());

// 1. Servir el Frontend (Asegurate que la carpeta 'frontend' existe fuera de 'backend')
app.use(express.static(path.join(__dirname, "../frontend")));

// 2. Ruta de prueba para el navegador


app.get("/index", (req, res) => {
    res.sendFile(path.join(__dirname, "..index.html"));
});

app.get("/producto", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/page/productos.html"));
});
app.get("/carrito", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/page/carrito.html"));
});



// Arrancar directamente
app.listen(PORT, () => {
    console.log(`\n======================================`);
    console.log(`🚀 SERVIDOR ARRANCADO CON ÉXITO`);
    console.log(`🔗 Link: http://localhost:${PORT}`);
    console.log(`======================================\n`);
});