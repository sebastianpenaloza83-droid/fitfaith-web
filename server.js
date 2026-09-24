// server.js - Servidor Backend FitFaith
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middlewares con límite ampliado a 50mb para permitir las fotos en Base64
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Servir los archivos web de la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// ENDPOINTS DE LA API REST
// ==========================================

// 1. Obtener lista de afiliados (Para Recepción)
app.get('/api/afiliados', (req, res) => {
    const query = 'SELECT * FROM afiliados ORDER BY fecha_registro DESC';
    db.query(query, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al consultar afiliados en la base de datos' });
        }
        res.json(results);
    });
});

// 2. Registrar nuevo afiliado desde la Web
app.post('/api/afiliados', (req, res) => {
    const { 
        documento, tipo_doc, nombre, email, sexo, 
        telefono, fecha_nacimiento, departamento, 
        ciudad, direccion, plan 
    } = req.body;

    if (!documento || !nombre || !email || !telefono || !plan) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const query = `
        INSERT INTO afiliados 
        (documento, tipo_doc, nombre, email, sexo, telefono, fecha_nacimiento, departamento, ciudad, direccion, plan, estado_pago) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Al día')
    `;

    db.query(query, [documento, tipo_doc, nombre, email, sexo, telefono, fecha_nacimiento, departamento, ciudad, direccion, plan], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'El número de documento ya está registrado o falló la inserción.' });
        }
        res.status(201).json({ message: '¡Matrícula guardada exitosamente!', id: result.insertId });
    });
});

// 3. Modificar estado de pago (Acción de Recepción)
app.put('/api/afiliados/:id/estado', (req, res) => {
    const { id } = req.params;
    const { estado_pago } = req.body;

    const query = 'UPDATE afiliados SET estado_pago = ? WHERE id = ?';
    db.query(query, [estado_pago, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error al actualizar el estado de pago' });
        }
        res.json({ message: 'Estado de pago actualizado correctamente' });
    });
});

// 4. Guardar la fotografía del afiliado en la base de datos
app.post('/api/afiliados/:id/foto', (req, res) => {
    const { id } = req.params;
    const { foto } = req.body;

    if (!foto) {
        return res.status(400).json({ error: 'No se proporcionó ninguna fotografía.' });
    }

    const query = 'UPDATE afiliados SET foto = ? WHERE id = ?';
    db.query(query, [foto, id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'No se pudo guardar la foto en la base de datos.' });
        }
        res.json({ success: true, message: '¡Fotografía guardada correctamente!' });
    });
});

// Iniciar servidor en el puerto 3000
app.listen(PORT, () => {
    console.log(`🚀 Servidor Fit Faith corriendo en http://localhost:${PORT}`);
});