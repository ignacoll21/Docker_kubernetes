const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.post('/facturar', async (req, res) => {
    const { cliente, ventas, total } = req.body;
    
    try {
        // 'procesador-service' es el nombre DNS interno de Kubernetes
        const response = await axios.post('http://procesador-service:5000/validar', {
            cliente, total, ventas
        });
        
        res.json({
            status: "Factura Generada",
            ticket: response.data.ticket
        });
    } catch (error) {
        res.status(500).json({ error: "No se pudo contactar al procesador" });
    }
});

app.listen(80, () => console.log("Facturación lista en puerto 80"));