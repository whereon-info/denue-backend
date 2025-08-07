
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/api/denue', (req, res) => {
    const { lat, lon, mts, condicion } = req.query;
    // Simulación de respuesta
    res.json([
        {
            nombre: "Negocio A",
            direccion: "Calle Falsa 123",
            latitud: parseFloat(lat) + 0.001,
            longitud: parseFloat(lon) - 0.001
        },
        {
            nombre: "Negocio B",
            direccion: "Av. Siempreviva 742",
            latitud: parseFloat(lat) - 0.001,
            longitud: parseFloat(lon) + 0.001
        }
    ]);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
