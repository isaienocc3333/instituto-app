module.exports = (err, req, res, next) => {
    console.error('❌ Error:', err);
    
    if (err.code === '23505') { // Unique violation
        return res.status(409).json({ 
            error: 'Ya existe un registro con ese identificador',
            detail: err.detail 
        });
    }
    
    if (err.code === '23503') { // Foreign key violation
        return res.status(400).json({ 
            error: 'Referencia inválida',
            detail: err.detail 
        });
    }
    
    res.status(err.status || 500).json({ 
        error: err.message || 'Error interno del servidor'
    });
};