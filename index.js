// profe acá cargo las variables del archivo .env antes de cualquier otra cosa
require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

// profe acá le digo a Express que sepa leer el JSON que le manda el frontend
app.use(express.json());

// profe acá le digo que sirva los archivos estáticos desde la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// profe acá le conecto las rutas del login que están en routes/auth.js
const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);

// profe acá le digo al servidor en qué puerto debe escuchar
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
