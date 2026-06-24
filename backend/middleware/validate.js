exports.validateSection = (req, res, next) => {
    const { id, nombre, grado, tipo, jornada } = req.body;
    if (!id || !nombre || !grado || !tipo || !jornada) {
        return res.status(400).json({ 
            error: 'Todos los campos son requeridos: id, nombre, grado, tipo, jornada' 
        });
    }
    next();
};

exports.validateStudent = (req, res, next) => {
    const { nie, nombre, seccion_id } = req.body;
    if (!nie || !nombre || !seccion_id) {
        return res.status(400).json({ 
            error: 'Campos requeridos: nie, nombre, seccion_id' 
        });
    }
    next();
};