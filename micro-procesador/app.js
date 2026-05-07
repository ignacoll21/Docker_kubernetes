const express = require('express');
const app = express();
app.use(express.json());

app.post('/validar', (req, res) => {
    const { id_venta, cliente, monto, item } = req.body;

    if (!monto || monto <= 0) {
        return res.status(400).json({ status: "RECHAZADO", motivo: "Monto inválido" });
    }

    // Lógica: Si es mayor a 10k es Premium
    const tipo = monto > 10000 ? "PREMIUM" : "ESTANDAR";
    const ticket = `TKT-${tipo}-${id_venta}-${cliente.substring(0,3).toUpperCase()}`;

    res.json({
        status: "VALIDADO",
        item_procesado: item,
        ticket_autenticacion: ticket,
        iva_calculado: (monto * 0.16).toFixed(2),
        total_pagar: (monto * 1.16).toFixed(2),
        timestamp: new Date().toISOString()
    });
});

app.listen(3000, () => console.log('Procesador listo en puerto 3000'));