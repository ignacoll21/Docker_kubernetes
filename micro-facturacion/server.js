const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());
app.use(express.static('public')); // Para servir la interfaz web

app.post('/vender', async (req, res) => {
    const { cliente, producto, precio } = req.body; 
    
    const ventaData = {
        id_venta: Date.now(),
        cliente: cliente || "Ignacio Hernandez",
        monto: parseFloat(precio) || 0,
        item: producto || "Servicio Cloud"
    };

    try {
        // Se comunica con el segundo microservicio (Procesador)
        const response = await axios.post('http://procesador-service:3000/validar', ventaData);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ 
            error: "El procesador no está disponible", 
            detalle: error.message 
        });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Facturacion encendida en puerto ${PORT}`);
});