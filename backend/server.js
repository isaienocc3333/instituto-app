require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sectionsRoutes = require('./routes/sections');
const studentsRoutes = require('./routes/students');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ CORS configurado correctamente - ACEPTA TODOS LOS ORÍGENES
app.use(cors({
    origin: '*',  // Permite cualquier origen
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para JSON
app.use(express.json());

// Rutas
app.use('/api/sections', sectionsRoutes);
app.use('/api/students', studentsRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Manejo de errores
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`✅ CORS habilitado para todos los orígenes`);
});