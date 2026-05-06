const express = require('express');
const app = express();
app.use(express.json());

app.post('/validar', (req, res) => {
    const { cliente, total } = req.body;
    const fecha = new Date().toLocaleString();
    
    // Genera la cadena de respuesta solicitada
    const ticketStr = `TICKET#${Math.floor(Math.random()*1000)} | ${fecha} | CLIENTE: ${cliente} | TOTAL: $${total} | COMPRA VALIDADA`;
    
    console.log("Procesando ticket para:", cliente);
    res.json({ ticket: ticketStr });
});

app.listen(5000, () => console.log("Procesador listo en puerto 5000"));